# Scanner check: compare reports

<link rel="stylesheet" href="../../../assets/scan-test.css">

Put reports from several checks side by side: one row per code, one column per device and input path. Click a verdict to see the expected and the received bytes; differences are marked.

**Everything happens in your browser.** Reports are not uploaded and not stored; closing the page discards them.

[Back to the test codes](../index.md)

<div id="scan-compare">
<div class="scan-tools">
<label>Reports as files (JSON, several allowed)<br><input type="file" data-role="file" multiple accept=".json,application/json,text/plain"></label>
<label>Paste a report<br><textarea data-role="paste" spellcheck="false"></textarea></label>
<div><button type="button" data-role="paste-add">Paste and add</button> <button type="button" data-role="clear">Remove all</button></div>
<label>Read a report from a QR image<br><input type="file" data-role="qr" accept="image/*"></label>
<p data-role="qr-unsupported" hidden>This browser cannot read QR images (no BarcodeDetector support). Please use a file or text.</p>
</div>
<ul class="scan-msgs" data-role="messages" aria-live="polite"></ul>
<div class="scan-table-wrap" data-role="table"></div>
<div data-role="detail" aria-live="polite"></div>
</div>
<script type="application/json" id="scan-contract">{
 "codes": [
  {
   "expected_hex": "4845434154452d5343414e2d4f4b",
   "id": "wake",
   "name": "Does anything arrive?",
   "number": 1,
   "symbology": "code128"
  },
  {
   "expected_hex": "7b22686563617465223a5b226f6b225d7d",
   "id": "layout",
   "name": "Keyboard layout",
   "number": 2,
   "symbology": "qr"
  },
  {
   "expected_hex": "34303037383137353237313339",
   "id": "ean13",
   "name": "EAN-13 barcode",
   "number": 3,
   "symbology": "ean13"
  },
  {
   "expected_hex": "4845434154452d544553542d51522d30303031",
   "id": "qr",
   "name": "QR code",
   "number": 4,
   "symbology": "qr"
  },
  {
   "expected_hex": "4845434154452d444d2d30303031",
   "id": "datamatrix",
   "name": "DataMatrix code",
   "number": 5,
   "symbology": "datamatrix"
  },
  {
   "expected_hex": "3031303430303738313735323731333931304142433132331d323158595a373839",
   "id": "gs1",
   "name": "GS1-128",
   "number": 6,
   "symbology": "gs1-128"
  }
 ],
 "lang": "en",
 "schemaVersion": 2,
 "ui": {
  "aborted": "Aborted: does not count as checked",
  "colCode": "Code",
  "diffLegend": "Marked bytes differ from the expected value. \"\u00b7\u00b7\" means a byte is missing at that position.",
  "empty": "No report loaded yet.",
  "expected": "Expected",
  "layoutMap": "Mapping",
  "noBytes": "The report gives no bytes for this code (compact form).",
  "notDelivered": "{n} without bytes",
  "nothingArrived": "Nothing arrived for this code.",
  "pasted": "Pasted text",
  "reasons": {
   "codes_version": "Rejected: the report belongs to test code version {found}; this page knows {expected}.",
   "duplicate": "This report is already loaded.",
   "expected_mismatch": "Rejected: the expected value of \"{id}\" does not match this page's test codes.",
   "not_json": "This is not JSON.",
   "not_report": "This is not a scanner check report (type hecate.scanreport expected).",
   "qr_failed": "The image could not be read.",
   "qr_none": "No QR code found in the image.",
   "schema_version": "Rejected: report format {found} is not supported (expected 1).",
   "structure": "Rejected: the report is incomplete or does not follow the format ({detail}).",
   "unreadable": "The file could not be read."
  },
  "received": "Received",
  "same": {
   "differs": "The columns delivered different bytes",
   "none": "No column delivered bytes",
   "same": "All columns delivered the same bytes",
   "single": "Only one column delivered bytes, nothing to compare"
  },
  "seen": "Detected type",
  "text": "text",
  "transports": {
   "camera": "Camera",
   "hid-pos": "HID POS",
   "imager": "Imager",
   "photo": "Photo",
   "serial": "Serial",
   "wedge": "Keyboard mode"
  },
  "verdicts": {
   "exact": "Arrived",
   "gs_missing": "Separator missing",
   "layout_shifted": "Layout shifted",
   "mismatch": "Something else arrived",
   "not_scanned": "Not scanned",
   "wrong_symbology": "Wrong code type"
  }
 }
}</script>
<script src="../../../assets/js/scan-compare.js"></script>
