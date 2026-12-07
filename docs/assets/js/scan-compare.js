/* Scanner check: comparison view (spec scanner-pruefung.md SP7).
 *
 * Everything happens in the browser. Nothing is sent anywhere: no fetch, no
 * XHR, no beacon. The code order, the expected bytes, the accepted
 * codesVersion and all visible texts come from a JSON block that the page
 * generator writes from scan-codes.json (id "scan-contract"), so they cannot
 * drift from the contract.
 *
 * The first half is pure functions (also run under Node by
 * tools/tests/scan_compare.test.mjs). The second half is the DOM glue and is
 * only started in a browser, on a page that carries the contract block.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.ScanCompare = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var VERDICTS = ["exact", "gs_missing", "layout_shifted", "mismatch", "wrong_symbology", "not_scanned"];
  var HEX = /^([0-9a-f]{2})*$/;

  /* ---------- pure logic ---------- */

  function fail(code, params) { return { ok: false, code: code, params: params || {} }; }

  /* Text -> list of candidate objects. A JSON array holds several reports. */
  function parseReportText(text) {
    var value;
    try { value = JSON.parse(String(text).replace(/^﻿/, "")); }
    catch (e) { return fail("not_json"); }
    return { ok: true, items: Array.isArray(value) ? value : [value] };
  }

  /* Checks one parsed object against the contract. Compact QR form allowed
   * (SP5-3): no received_text, received_hex only on deviation, so an `exact`
   * result without received_hex received exactly the expected bytes. */
  function validateReport(obj, contract) {
    if (!obj || typeof obj !== "object" || Array.isArray(obj) || obj.type !== "hecate.scanreport") {
      return fail("not_report");
    }
    if (obj.schemaVersion !== 1) return fail("schema_version", { found: String(obj.schemaVersion) });
    if (obj.codesVersion !== contract.schemaVersion) {
      return fail("codes_version", { found: String(obj.codesVersion), expected: String(contract.schemaVersion) });
    }
    if (!obj.device || typeof obj.device !== "object" || !obj.app || typeof obj.app !== "object" ||
        typeof obj.transport !== "string" || !Array.isArray(obj.results)) {
      return fail("structure", { detail: "device/app/transport/results" });
    }
    if (obj.results.length !== contract.codes.length) {
      return fail("structure", { detail: "results" });
    }
    var out = [];
    for (var i = 0; i < contract.codes.length; i++) {
      var code = contract.codes[i];
      var r = obj.results[i];
      if (!r || typeof r !== "object" || r.id !== code.id) {
        return fail("structure", { detail: "results[" + i + "].id" });
      }
      if (VERDICTS.indexOf(r.verdict) < 0) return fail("structure", { detail: code.id + ": verdict" });
      if (r.expected_hex !== code.expected_hex) return fail("expected_mismatch", { id: code.id });
      var received = null;
      if (r.verdict !== "not_scanned") {
        if (typeof r.received_hex === "string") received = r.received_hex;
        else if (r.verdict === "exact") received = code.expected_hex;
        if (received !== null && !HEX.test(received)) return fail("structure", { detail: code.id + ": received_hex" });
      }
      out.push({
        id: code.id,
        verdict: r.verdict,
        expectedHex: code.expected_hex,
        receivedHex: received,           /* null: nothing arrived, or compact form without bytes */
        symbologySeen: r.symbology_seen === undefined ? null : r.symbology_seen,
        layoutMap: r.layout_map || null
      });
    }
    return {
      ok: true,
      column: {
        reportId: typeof obj.reportId === "string" ? obj.reportId : null,
        at: typeof obj.at === "string" ? obj.at : null,
        completed: obj.completed !== false,
        platform: String(obj.device.platform || ""),
        model: String(obj.device.model || ""),
        os: String(obj.device.os || ""),
        appId: String(obj.app.id || ""),
        appVersion: String(obj.app.version || ""),
        transport: obj.transport,
        scanner: obj.scanner && typeof obj.scanner === "object"
          ? [obj.scanner.vendor, obj.scanner.model].filter(Boolean).join(" ") || [obj.scanner.vid, obj.scanner.pid].filter(Boolean).join(":")
          : "",
        results: out
      }
    };
  }

  /* One row per code, in contract order. `same`:
   *   same     every column that delivered bytes delivered the same bytes (two or more)
   *   differs  at least two different byte sequences
   *   single   only one column delivered bytes, nothing to compare
   *   none     no column delivered bytes */
  function buildRows(columns, contract) {
    return contract.codes.map(function (code, index) {
      var cells = columns.map(function (col) { return col.results[index]; });
      var delivered = cells.filter(function (c) { return c.receivedHex !== null; });
      var distinct = [];
      delivered.forEach(function (c) { if (distinct.indexOf(c.receivedHex) < 0) distinct.push(c.receivedHex); });
      var same = delivered.length === 0 ? "none"
        : distinct.length > 1 ? "differs"
        : delivered.length === 1 ? "single" : "same";
      return { code: code, same: same, delivered: delivered.length, total: cells.length, cells: cells };
    });
  }

  /* Byte-wise comparison for the detail view. Index aligned; the longer side
   * has empty slots on the other. */
  function hexDiff(expectedHex, receivedHex) {
    var e = bytesOf(expectedHex), r = bytesOf(receivedHex), n = Math.max(e.length, r.length), out = [];
    for (var i = 0; i < n; i++) {
      var a = i < e.length ? e[i] : null, b = i < r.length ? r[i] : null;
      out.push({ expected: a, received: b, differs: a !== b });
    }
    return out;
  }
  function bytesOf(hex) {
    var out = [];
    for (var i = 0; hex && i + 1 < hex.length; i += 2) out.push(hex.substr(i, 2));
    return out;
  }

  /* Hex -> readable text, control characters visible (0x1D as U+241D). */
  function visibleText(hex) {
    var text = "";
    var bytes = bytesOf(hex).map(function (h) { return parseInt(h, 16); });
    var decoded;
    try { decoded = new TextDecoder("utf-8", { fatal: false }).decode(Uint8Array.from(bytes)); }
    catch (e) { decoded = String.fromCharCode.apply(null, bytes); }
    return showControls(decoded);
  }
  function showControls(s) {
    var out = "";
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      out += c < 0x20 ? String.fromCharCode(0x2400 + c) : c === 0x7f ? "␡" : s.charAt(i);
    }
    return out;
  }

  /* Adds reports to the list; returns {columns, messages}. A duplicate reportId is skipped. */
  function addReports(state, candidates, contract, sourceName) {
    var messages = [];
    candidates.forEach(function (obj, n) {
      var label = sourceName + (candidates.length > 1 ? " #" + (n + 1) : "");
      var v = validateReport(obj, contract);
      if (!v.ok) { messages.push({ source: label, code: v.code, params: v.params }); return; }
      var id = v.column.reportId;
      if (id && state.columns.some(function (c) { return c.reportId === id; })) {
        messages.push({ source: label, code: "duplicate", params: {} });
        return;
      }
      v.column.source = label;
      state.columns.push(v.column);
    });
    return messages;
  }

  function format(template, params) {
    return String(template).replace(/\{(\w+)\}/g, function (m, k) { return params && k in params ? params[k] : m; });
  }

  var api = {
    VERDICTS: VERDICTS,
    parseReportText: parseReportText,
    validateReport: validateReport,
    buildRows: buildRows,
    hexDiff: hexDiff,
    visibleText: visibleText,
    addReports: addReports,
    format: format
  };

  /* ---------- DOM glue (browser only) ---------- */

  var SHAPE = { exact: "✓", gs_missing: "△", layout_shifted: "◇", mismatch: "✕", wrong_symbology: "■", not_scanned: "○" };
  var TONE = { exact: "ok", gs_missing: "warn", layout_shifted: "warn", mismatch: "bad", wrong_symbology: "bad", not_scanned: "none" };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function init(doc) {
    var block = doc.getElementById("scan-contract");
    var host = doc.getElementById("scan-compare");
    if (!block || !host) return;
    var contract = JSON.parse(block.textContent);
    var ui = contract.ui;
    var state = { columns: [] };
    var messages = host.querySelector("[data-role=messages]");
    var table = host.querySelector("[data-role=table]");
    var detail = host.querySelector("[data-role=detail]");
    var file = host.querySelector("[data-role=file]");
    var paste = host.querySelector("[data-role=paste]");
    var qr = host.querySelector("[data-role=qr]");

    function say(list) {
      list.forEach(function (m) {
        var text = format(ui.reasons[m.code] || m.code, m.params);
        var li = el("li", "scan-msg-bad", m.source + ": " + text);
        messages.appendChild(li);
      });
    }
    function note(text, cls) { messages.appendChild(el("li", cls || "scan-msg-info", text)); }

    function ingestText(text, name) {
      var parsed = parseReportText(text);
      if (!parsed.ok) { say([{ source: name, code: parsed.code, params: {} }]); return; }
      say(addReports(state, parsed.items, contract, name));
      render();
    }

    file.addEventListener("change", function () {
      Array.prototype.forEach.call(file.files, function (f) {
        f.text().then(function (t) { ingestText(t, f.name); }, function () {
          say([{ source: f.name, code: "unreadable", params: {} }]);
        });
      });
      file.value = "";
    });

    host.querySelector("[data-role=paste-add]").addEventListener("click", function () {
      var text = paste.value.trim();
      if (!text) return;
      ingestText(text, ui.pasted);
      paste.value = "";
    });

    host.querySelector("[data-role=clear]").addEventListener("click", function () {
      state.columns = [];
      messages.textContent = "";
      detail.textContent = "";
      render();
    });

    if (typeof BarcodeDetector === "function") {
      qr.addEventListener("change", function () {
        var files = Array.prototype.slice.call(qr.files);
        qr.value = "";
        var detector = new BarcodeDetector({ formats: ["qr_code"] });
        files.forEach(function (f) {
          createImageBitmap(f).then(function (bmp) { return detector.detect(bmp); }).then(function (found) {
            if (!found.length) { say([{ source: f.name, code: "qr_none", params: {} }]); return; }
            found.forEach(function (c) { ingestText(c.rawValue, f.name); });
          }).catch(function () { say([{ source: f.name, code: "qr_failed", params: {} }]); });
        });
      });
    } else {
      qr.disabled = true;
      host.querySelector("[data-role=qr-unsupported]").hidden = false;
    }

    function render() {
      table.textContent = "";
      detail.textContent = "";
      if (!state.columns.length) { table.appendChild(el("p", "scan-empty", ui.empty)); return; }
      var rows = buildRows(state.columns, contract);
      var t = el("table", "scan-table");
      var head = el("tr");
      head.appendChild(el("th", "", ui.colCode));
      state.columns.forEach(function (c) {
        var th = el("th");
        th.scope = "col";
        th.appendChild(el("div", "scan-col-main", (c.platform ? c.platform + " · " : "") + c.model));
        th.appendChild(el("div", "scan-col-sub", ui.transports[c.transport] || c.transport));
        if (c.scanner) th.appendChild(el("div", "scan-col-sub", c.scanner));
        th.appendChild(el("div", "scan-col-sub", c.appId + " " + c.appVersion));
        if (!c.completed) th.appendChild(el("div", "scan-aborted", ui.aborted));
        head.appendChild(th);
      });
      t.appendChild(el("thead")).appendChild(head);
      rows.forEach(function (row) {
        var body = el("tbody");
        var cap = el("tr", "scan-same scan-same-" + row.same);
        var th = el("th", "", row.code.number + " · " + row.code.name);
        th.colSpan = state.columns.length + 1;
        th.scope = "colgroup";
        var tail = ui.same[row.same];
        if (row.delivered < row.total && row.same !== "none") tail += " · " + format(ui.notDelivered, { n: row.total - row.delivered });
        th.appendChild(el("span", "scan-same-text", " — " + tail));
        cap.appendChild(th);
        body.appendChild(cap);
        var tr = el("tr");
        tr.appendChild(el("th", "scan-sym", row.code.symbology));
        tr.lastChild.scope = "row";
        row.cells.forEach(function (cell, ci) {
          var td = el("td");
          var b = el("button", "scan-cell scan-tone-" + TONE[cell.verdict]);
          b.type = "button";
          b.setAttribute("aria-expanded", "false");
          b.appendChild(el("span", "scan-shape", SHAPE[cell.verdict])).setAttribute("aria-hidden", "true");
          b.appendChild(el("span", "scan-word", ui.verdicts[cell.verdict]));
          b.addEventListener("click", function () {
            Array.prototype.forEach.call(table.querySelectorAll("button[aria-expanded=true]"), function (o) { o.setAttribute("aria-expanded", "false"); });
            b.setAttribute("aria-expanded", "true");
            showDetail(row, cell, state.columns[ci]);
          });
          td.appendChild(b);
          tr.appendChild(td);
        });
        body.appendChild(tr);
        t.appendChild(body);
      });
      table.appendChild(t);
    }

    function showDetail(row, cell, col) {
      detail.textContent = "";
      var box = el("div", "scan-detail");
      box.appendChild(el("h3", "", row.code.number + " · " + row.code.name + " — " + col.model + " (" + (ui.transports[col.transport] || col.transport) + ")"));
      var p = el("p");
      p.appendChild(el("strong", "", ui.verdicts[cell.verdict]));
      if (cell.layoutMap) p.appendChild(document.createTextNode(" · " + ui.layoutMap + ": " + cell.layoutMap));
      if (cell.symbologySeen) p.appendChild(document.createTextNode(" · " + ui.seen + ": " + cell.symbologySeen));
      box.appendChild(p);
      if (cell.receivedHex === null) {
        box.appendChild(el("p", "", cell.verdict === "not_scanned" ? ui.nothingArrived : ui.noBytes));
        detail.appendChild(box);
        return;
      }
      var diff = hexDiff(cell.expectedHex, cell.receivedHex);
      [["expected", ui.expected], ["received", ui.received]].forEach(function (pair) {
        var line = el("div", "scan-hexrow");
        line.appendChild(el("span", "scan-hexlabel", pair[1]));
        var bytes = el("span", "scan-hexbytes");
        diff.forEach(function (d) {
          var v = d[pair[0]];
          var s = el("span", "scan-byte" + (d.differs ? " scan-diff" : ""), v === null ? "··" : v);
          bytes.appendChild(s);
          bytes.appendChild(document.createTextNode(" "));
        });
        line.appendChild(bytes);
        box.appendChild(line);
      });
      [["expected", cell.expectedHex], ["received", cell.receivedHex]].forEach(function (pair) {
        var line = el("div", "scan-hexrow");
        line.appendChild(el("span", "scan-hexlabel", ui[pair[0]] + " (" + ui.text + ")"));
        line.appendChild(el("code", "scan-text", visibleText(pair[1])));
        box.appendChild(line);
      });
      box.appendChild(el("p", "scan-legend", ui.diffLegend));
      detail.appendChild(box);
    }

    render();
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { init(document); });
    else init(document);
  }
  return api;
});
