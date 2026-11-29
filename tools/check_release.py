#!/usr/bin/env python3
"""check_release.py — nothing is published without the owner's consent.

Owner rule (2026-11-29): no correspondence and no written work (documents,
drafts, offers, reports) is published on this site unless the owner has
agreed to that specific file. Consent is recorded in RELEASED.txt (repo root):
one line per published document, with the date of consent.

The check fails when
  1. a document file (PDF, ZIP, mail, office or text document) anywhere in
     the site sources is not listed in RELEASED.txt, or a listed file
     has changed since it was approved (its SHA-256 no longer matches), or
  2. any file name in the site sources looks like correspondence or an
     internal draft (mail, reply, draft, offer, contract, review …),
     listed or not.

It runs before every build and deploy (make build) and in the pre-push hook.

    python3 tools/check_release.py            check
    python3 tools/check_release.py --approve docs/assets/press/x.pdf
                                              record consent for one file
                                              (the owner runs this)
"""
from __future__ import annotations

import argparse
import datetime
import hashlib
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LISTE = ROOT / "RELEASED.txt"   # repo root: not published itself
QUELLEN = [ROOT / "docs", ROOT / "apps", ROOT / "overrides"]

DOKUMENTE = {".pdf", ".zip", ".eml", ".msg", ".mbox", ".doc", ".docx", ".odt", ".rtf",
             ".pages", ".key", ".numbers", ".ppt", ".pptx", ".xls", ".xlsx", ".csv",
             ".tex", ".txt", ".tar", ".gz", ".7z"}
NIE_AUSNAHME = {"RELEASED.txt", "CNAME", "robots.txt"}

# Names that point to correspondence or unfinished work. Checked against every
# file name, not only documents: a screenshot of a mail counts too.
VERDACHT = re.compile(
    r"korrespondenz|correspondence|antwort|reply|entwurf|draft|anschreiben|"
    r"\bmail\b|e-?mail|\.eml$|angebot|offer|vertrag|contract|rechnung|invoice|"
    r"review-|nda\b|intern\b|internal|vertraulich|confidential|summary-corrected",
    re.I)


def sha(p: Path) -> str:
    return hashlib.sha256(p.read_bytes()).hexdigest()


def liste_lesen() -> dict[str, str]:
    eintraege: dict[str, str] = {}
    if not LISTE.exists():
        return eintraege
    for z in LISTE.read_text(encoding="utf-8").splitlines():
        z = z.strip()
        if not z or z.startswith("#"):
            continue
        teile = z.split()
        eintraege[teile[0]] = teile[1] if len(teile) > 1 else ""
    return eintraege


def dateien() -> list[Path]:
    out: list[Path] = []
    for q in QUELLEN:
        if q.exists():
            out += [p for p in q.rglob("*") if p.is_file() and "__pycache__" not in p.parts]
    return sorted(out)


def pruefen() -> int:
    freigabe = liste_lesen()
    fehler: list[str] = []
    for p in dateien():
        rel = p.relative_to(ROOT).as_posix()
        if p.name in NIE_AUSNAHME:
            continue
        if VERDACHT.search(p.name):
            fehler.append(f"looks like correspondence or a draft, never published: {rel}")
            continue
        if p.suffix.lower() not in DOKUMENTE:
            continue
        if rel not in freigabe:
            fehler.append(f"not released by the owner: {rel}")
        elif freigabe[rel] and freigabe[rel] != sha(p):
            fehler.append(f"changed since release, needs a new approval: {rel}")
    for rel in freigabe:
        if not (ROOT / rel).exists():
            fehler.append(f"listed in RELEASED.txt but missing: {rel}")
    if fehler:
        print("check_release: publication blocked (owner rule 2026-11-29):", file=sys.stderr)
        for f in fehler:
            print(f"  - {f}", file=sys.stderr)
        print("Approve a file only with the owner's consent: "
              "python3 tools/check_release.py --approve <path>", file=sys.stderr)
        return 1
    print(f"check_release: {len(freigabe)} released documents, nothing unreleased.")
    return 0


def freigeben(pfade: list[str], vermerk: str) -> int:
    freigabe = liste_lesen()
    for rel in pfade:
        p = (ROOT / rel).resolve()
        rel = p.relative_to(ROOT).as_posix()
        if VERDACHT.search(p.name):
            print(f"refused: {rel} looks like correspondence or a draft", file=sys.stderr)
            return 1
        freigabe[rel] = sha(p)
    kopf = [
        "# RELEASED.txt — documents the owner has agreed to publish on this site.",
        "# One line per file: path and SHA-256 at the time of consent.",
        "# Owner rule 2026-11-29: no correspondence or written work is published",
        "# without consent. tools/check_release.py enforces this list.",
        f"# Last change: {datetime.date.today().isoformat()} — {vermerk}",
        "",
    ]
    LISTE.write_text("\n".join(kopf + [f"{k} {v}" for k, v in sorted(freigabe.items())]) + "\n",
                     encoding="utf-8")
    for rel in pfade:
        print(f"released: {rel}")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--approve", nargs="+", metavar="PATH")
    ap.add_argument("--note", default="approved by the owner")
    a = ap.parse_args()
    if a.approve:
        return freigeben(a.approve, a.note)
    return pruefen()


if __name__ == "__main__":
    sys.exit(main())
