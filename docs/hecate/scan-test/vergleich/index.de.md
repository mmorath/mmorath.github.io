# Scanner-Prüfung: Berichte vergleichen

<link rel="stylesheet" href="../../../../assets/scan-test.css">

Hier legen Sie Berichte aus mehreren Prüfungen nebeneinander: je Code eine Zeile, je Gerät und Eingabeweg eine Spalte. Ein Klick auf ein Urteil zeigt die erwarteten und die angekommenen Bytes, Abweichungen sind markiert.

**Alles passiert in Ihrem Browser.** Die Berichte werden nicht hochgeladen und nicht gespeichert; wer die Seite schließt, verliert sie.

[Zu den Testcodes](../index.md)

<div id="scan-compare">
<div class="scan-tools">
<label>Berichte als Datei (JSON, mehrere möglich)<br><input type="file" data-role="file" multiple accept=".json,application/json,text/plain"></label>
<label>Bericht einfügen<br><textarea data-role="paste" spellcheck="false"></textarea></label>
<div><button type="button" data-role="paste-add">Einfügen und hinzufügen</button> <button type="button" data-role="clear">Alle entfernen</button></div>
<label>Bericht aus einem QR-Bild lesen<br><input type="file" data-role="qr" accept="image/*"></label>
<p data-role="qr-unsupported" hidden>Dieser Browser kann QR-Bilder nicht lesen (keine BarcodeDetector-Unterstützung). Bitte Datei oder Text verwenden.</p>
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
   "name": "Kommt etwas an?",
   "number": 1,
   "symbology": "code128"
  },
  {
   "expected_hex": "7b22686563617465223a5b226f6b225d7d",
   "id": "layout",
   "name": "Tastaturbelegung",
   "number": 2,
   "symbology": "qr"
  },
  {
   "expected_hex": "34303037383137353237313339",
   "id": "ean13",
   "name": "EAN-13-Strichcode",
   "number": 3,
   "symbology": "ean13"
  },
  {
   "expected_hex": "4845434154452d544553542d51522d30303031",
   "id": "qr",
   "name": "QR-Code",
   "number": 4,
   "symbology": "qr"
  },
  {
   "expected_hex": "4845434154452d444d2d30303031",
   "id": "datamatrix",
   "name": "DataMatrix-Code",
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
 "lang": "de",
 "schemaVersion": 2,
 "ui": {
  "aborted": "Abgebrochen: z\u00e4hlt nicht als gepr\u00fcft",
  "colCode": "Code",
  "diffLegend": "Markierte Bytes weichen vom erwarteten Wert ab. \u201e\u00b7\u00b7\u201c hei\u00dft: an dieser Stelle fehlt ein Byte.",
  "empty": "Noch kein Bericht geladen.",
  "expected": "Erwartet",
  "layoutMap": "Abbildung",
  "noBytes": "Der Bericht nennt zu diesem Code keine Bytes (kompakte Form).",
  "notDelivered": "{n} ohne Bytes",
  "nothingArrived": "Von diesem Code kam nichts an.",
  "pasted": "Eingef\u00fcgter Text",
  "reasons": {
   "codes_version": "Abgelehnt: der Bericht geh\u00f6rt zu Testcode-Version {found}, diese Seite kennt {expected}.",
   "duplicate": "Dieser Bericht ist schon geladen.",
   "expected_mismatch": "Abgelehnt: der erwartete Wert von \u201e{id}\u201c stimmt nicht mit den Testcodes dieser Seite \u00fcberein.",
   "not_json": "Das ist kein JSON.",
   "not_report": "Das ist kein Bericht der Scanner-Pr\u00fcfung (Typ hecate.scanreport erwartet).",
   "qr_failed": "Das Bild lie\u00df sich nicht lesen.",
   "qr_none": "Im Bild wurde kein QR-Code gefunden.",
   "schema_version": "Abgelehnt: Berichtsformat {found} wird nicht unterst\u00fctzt (erwartet 1).",
   "structure": "Abgelehnt: der Bericht ist unvollst\u00e4ndig oder weicht vom Format ab ({detail}).",
   "unreadable": "Die Datei lie\u00df sich nicht lesen."
  },
  "received": "Angekommen",
  "same": {
   "differs": "Die Spalten lieferten unterschiedliche Bytes",
   "none": "Keine Spalte lieferte Bytes",
   "same": "Alle Spalten lieferten dieselben Bytes",
   "single": "Nur eine Spalte lieferte Bytes, nichts zu vergleichen"
  },
  "seen": "Erkannter Typ",
  "text": "Text",
  "transports": {
   "camera": "Kamera",
   "hid-pos": "HID POS",
   "imager": "Imager",
   "photo": "Foto",
   "serial": "Seriell",
   "wedge": "Tastatur-Modus"
  },
  "verdicts": {
   "exact": "Angekommen",
   "gs_missing": "Trennzeichen fehlt",
   "layout_shifted": "Belegung verschoben",
   "mismatch": "Etwas anderes kam an",
   "not_scanned": "Nicht gescannt",
   "wrong_symbology": "Falscher Code-Typ"
  }
 }
}</script>
<script src="../../../../assets/js/scan-compare.js"></script>
