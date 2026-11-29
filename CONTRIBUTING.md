
## Publishing needs the owner's consent (binding — 2026-11-29)

Nothing from correspondence and no written work is published on this site
without the owner's consent for that specific file. That covers mails,
replies and drafts, and documents such as offers, reports and summaries.

- Every document the site serves (PDF, ZIP, mail, office or text file) is
  listed in [`RELEASED.txt`](RELEASED.txt) with the SHA-256 it had
  when the owner agreed. A changed file needs a new approval.
- File names that look like correspondence or internal drafts are refused
  outright, listed or not.
- `tools/check_release.py` enforces this before every `make build` and
  `make deploy` and in the pre-push hook. Only the owner approves:
  `python3 tools/check_release.py --approve <file>`.

## No tool names on this site (owner rule, 2026-11-29)

This repository is public. The names of writing or coding tools appear
nowhere in it — not on the pages, not in this file, not in the tooling.
`tools/check_release.py` refuses any tracked text file that names one; it
runs before every build, deploy and push.

## Authorship (binding, family-wide — 2026-09-03)

Every commit in this repository is authored and committed by its human
maintainer. AI assistants are tools, not contributors — for
legal reasons (authorship and rights attribution must rest with a natural
person):

- **no** AI name as commit author or committer,
- **no** `Co-Authored-By` trailers naming an AI,
- this applies to sub-agents, automation and CI alike.

The `commit-msg` hook (where `core.hooksPath = .githooks` is active)
rejects such commits; the rule holds with or without the hook.
