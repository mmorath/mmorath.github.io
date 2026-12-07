// Tests for the comparison view logic (docs/assets/js/scan-compare.js).
// Run: node --test tools/tests/        (no dependencies)
//
// The contract (order, expected bytes, codesVersion) is read from the generated
// page's own JSON block, so the test fails when page and script drift apart.
// The golden report is the one from hecate-meta (scan-report-golden.json ->
// report); set HECATE_META to its checkout, or place a copy in
// tools/tests/fixtures/.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..", "..");
const SC = createRequire(import.meta.url)(path.join(root, "docs/assets/js/scan-compare.js"));

function contractOf(lang) {
  const file = lang === "en" ? "index.md" : `index.${lang}.md`;
  const md = fs.readFileSync(path.join(root, "docs/hecate/scan-test/vergleich", file), "utf8");
  const m = md.match(/<script type="application\/json" id="scan-contract">([\s\S]*?)<\/script>/);
  assert.ok(m, `contract block present (${lang})`);
  return JSON.parse(m[1]);
}
const contract = contractOf("de");

function goldenReport() {
  const candidates = [
    process.env.HECATE_META && path.join(process.env.HECATE_META, "docs/specs/fixtures/scan-report-golden.json"),
    path.join(here, "fixtures/scan-report-golden.json"),
    path.resolve(root, "../hecate-meta-scan/docs/specs/fixtures/scan-report-golden.json"),
    path.resolve(root, "../hecate-meta/docs/specs/fixtures/scan-report-golden.json"),
  ].filter(Boolean);
  const file = candidates.find((p) => fs.existsSync(p));
  assert.ok(file, "golden report found (set HECATE_META)");
  return JSON.parse(fs.readFileSync(file, "utf8")).report;
}

const hex = (s) => Buffer.from(s, "utf8").toString("hex");
const EXPECTED = Object.fromEntries(contract.codes.map((c) => [c.id, c.expected_hex]));

function fake({ id, transport = "camera", model = "iPhone17,1", platform = "ios", compact = false, completed = true, over = {} }) {
  const results = contract.codes.map((c) => {
    const r = {
      id: c.id, verdict: "exact", symbology_expected: c.symbology, symbology_seen: c.symbology,
      expected_hex: c.expected_hex, received_hex: c.expected_hex, received_text: "x", at: "2026-12-07T10:00:00Z",
    };
    Object.assign(r, over[c.id] || {});
    if (r.verdict === "not_scanned") { delete r.received_hex; delete r.received_text; delete r.at; }
    if (compact) {
      delete r.received_text; delete r.at;
      if (r.verdict === "exact") delete r.received_hex;
    }
    return r;
  });
  return {
    type: "hecate.scanreport", schemaVersion: 1, codesVersion: contract.schemaVersion, completed,
    reportId: id, at: "2026-12-07T10:00:00Z",
    device: { platform, model, os: "x" }, app: { id: "hecate-capture", version: "1.0" }, transport, results,
  };
}

test("contract: six codes in contract order, gs1 expected carries 0x1D", () => {
  assert.deepEqual(contract.codes.map((c) => c.id), ["wake", "layout", "ean13", "qr", "datamatrix", "gs1"]);
  assert.equal(contract.schemaVersion, 2);
  assert.equal(EXPECTED.gs1, hex("010400781752713910ABC123\u001d21XYZ789"));
  assert.ok(EXPECTED.gs1.includes("1d"));
});

test("golden report is accepted and every verdict shape survives", () => {
  const v = SC.validateReport(goldenReport(), contract);
  assert.equal(v.ok, true, JSON.stringify(v));
  const byId = Object.fromEntries(v.column.results.map((r) => [r.id, r]));
  assert.equal(byId.wake.verdict, "exact");
  assert.equal(byId.layout.verdict, "layout_shifted");
  assert.equal(byId.layout.layoutMap, "de-altgr-lost");
  assert.equal(byId.ean13.verdict, "wrong_symbology");
  assert.equal(byId.qr.verdict, "mismatch");
  assert.equal(byId.datamatrix.verdict, "not_scanned");
  assert.equal(byId.datamatrix.receivedHex, null);
  assert.equal(byId.gs1.verdict, "gs_missing");
  assert.equal(v.column.completed, true);
  assert.equal(v.column.platform, "windows");
  assert.equal(v.column.scanner, "Honeywell 1990iXR");
});

test("camera run, all exact: received equals expected", () => {
  const v = SC.validateReport(fake({ id: "11111111-1111-4111-8111-111111111111" }), contract);
  assert.equal(v.ok, true);
  assert.ok(v.column.results.every((r) => r.verdict === "exact" && r.receivedHex === r.expectedHex));
});

test("compact QR form: no received_text, hex only on deviation", () => {
  const compact = fake({
    id: "22222222-2222-4222-8222-222222222222", transport: "hid-pos", compact: true,
    over: { gs1: { verdict: "gs_missing", received_hex: EXPECTED.gs1.replace("1d", "") }, datamatrix: { verdict: "not_scanned", symbology_seen: null } },
  });
  assert.ok(!("received_hex" in compact.results[0]) && !("received_text" in compact.results[0]));
  const v = SC.validateReport(compact, contract);
  assert.equal(v.ok, true, JSON.stringify(v));
  assert.equal(v.column.results[0].receivedHex, EXPECTED.wake);       // exact without hex = expected bytes
  assert.equal(v.column.results[5].receivedHex, EXPECTED.gs1.replace("1d", ""));
  assert.equal(v.column.results[4].receivedHex, null);
});

test("rows: same / differs / single / none, in contract order", () => {
  const a = SC.validateReport(fake({ id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa" }), contract).column;
  const b = SC.validateReport(fake({
    id: "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb", transport: "wedge", compact: true,
    over: { qr: { verdict: "mismatch", received_hex: hex("HECATE-TEST-QR-0002") }, datamatrix: { verdict: "not_scanned", symbology_seen: null } },
  }), contract).column;
  const rows = SC.buildRows([a, b], contract);
  assert.deepEqual(rows.map((r) => r.code.id), ["wake", "layout", "ean13", "qr", "datamatrix", "gs1"]);
  const same = Object.fromEntries(rows.map((r) => [r.code.id, r.same]));
  assert.equal(same.wake, "same");
  assert.equal(same.qr, "differs");
  assert.equal(same.datamatrix, "single");          // b did not scan it
  assert.equal(rows[4].delivered, 1);
  assert.equal(SC.buildRows([b], contract)[4].same, "none");
});

test("hexDiff marks differing and missing bytes; visibleText shows 0x1D", () => {
  const d = SC.hexDiff("0a1d0b", "0a0b");
  assert.deepEqual(d.map((x) => x.differs), [false, true, true]);
  assert.equal(d[2].received, null);
  assert.equal(SC.visibleText(EXPECTED.gs1), "010400781752713910ABC123␝21XYZ789");
});

test("completed:false is kept and marked", () => {
  const v = SC.validateReport(fake({ id: "cccccccc-cccc-4ccc-8ccc-cccccccccccc", completed: false }), contract);
  assert.equal(v.ok, true);
  assert.equal(v.column.completed, false);
});

test("rejections: schemaVersion 2, codesVersion 1, wrong type, wrong expected bytes, broken structure", () => {
  const base = fake({ id: "dddddddd-dddd-4ddd-8ddd-dddddddddddd" });
  let v = SC.validateReport({ ...base, schemaVersion: 2 }, contract);
  assert.deepEqual([v.ok, v.code, v.params.found], [false, "schema_version", "2"]);
  v = SC.validateReport({ ...base, codesVersion: 1 }, contract);
  assert.deepEqual([v.ok, v.code, v.params.found, v.params.expected], [false, "codes_version", "1", "2"]);
  v = SC.validateReport({ ...base, type: "hecate.something" }, contract);
  assert.deepEqual([v.ok, v.code], [false, "not_report"]);
  assert.equal(SC.validateReport(null, contract).code, "not_report");
  assert.equal(SC.validateReport([base], contract).code, "not_report");
  const wrong = structuredClone(base); wrong.results[1].expected_hex = "00";
  const w = SC.validateReport(wrong, contract);
  assert.deepEqual([w.code, w.params.id], ["expected_mismatch", "layout"]);
  const short = structuredClone(base); short.results.pop();
  assert.equal(SC.validateReport(short, contract).code, "structure");
  const swapped = structuredClone(base); swapped.results.reverse();
  assert.equal(SC.validateReport(swapped, contract).code, "structure");
  assert.equal(SC.parseReportText("not json").code, "not_json");
});

test("addReports: rejections come back with reasons, duplicates skipped, arrays accepted", () => {
  const state = { columns: [] };
  const ok = fake({ id: "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee" });
  const bad = { ...ok, reportId: "ffffffff-ffff-4fff-8fff-ffffffffffff", schemaVersion: 2 };
  const parsed = SC.parseReportText(JSON.stringify([ok, bad, ok]));
  const msgs = SC.addReports(state, parsed.items, contract, "x.json");
  assert.equal(state.columns.length, 1);
  assert.deepEqual(msgs.map((m) => m.code), ["schema_version", "duplicate"]);
  assert.equal(msgs[0].source, "x.json #2");
});

test("all four generated pages carry the same bytes and texts for every reason and verdict", () => {
  for (const lang of ["de", "en", "fr", "es"]) {
    const c = contractOf(lang);
    assert.equal(c.schemaVersion, contract.schemaVersion);
    for (const k of ["not_json", "not_report", "schema_version", "codes_version", "structure", "expected_mismatch", "duplicate"]) {
      assert.ok(c.ui.reasons[k], `${lang}: ${k}`);
    }
    for (const v of SC.VERDICTS) assert.ok(c.ui.verdicts[v], `${lang}: verdict ${v}`);
    assert.deepEqual(c.codes.map((x) => x.expected_hex), contract.codes.map((x) => x.expected_hex));
  }
});
