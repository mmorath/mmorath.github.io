# Comprobación del lector: comparar informes

<link rel="stylesheet" href="../../../../assets/scan-test.css">

Ponga uno al lado de otro los informes de varias comprobaciones: una fila por código, una columna por dispositivo y vía de entrada. Un clic en un veredicto muestra los bytes esperados y recibidos; las diferencias están marcadas.

**Todo ocurre en su navegador.** Los informes no se suben ni se guardan; al cerrar la página se pierden.

[Volver a los códigos de prueba](../index.md)

<div id="scan-compare">
<div class="scan-tools">
<label>Informes como archivos (JSON, varios posibles)<br><input type="file" data-role="file" multiple accept=".json,application/json,text/plain"></label>
<label>Pegar un informe<br><textarea data-role="paste" spellcheck="false"></textarea></label>
<div><button type="button" data-role="paste-add">Pegar y añadir</button> <button type="button" data-role="clear">Quitar todos</button></div>
<label>Leer un informe desde una imagen QR<br><input type="file" data-role="qr" accept="image/*"></label>
<p data-role="qr-unsupported" hidden>Este navegador no puede leer imágenes QR (sin compatibilidad con BarcodeDetector). Use un archivo o texto.</p>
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
   "name": "\u00bfLlega algo?",
   "number": 1,
   "symbology": "code128"
  },
  {
   "expected_hex": "7b22686563617465223a5b226f6b225d7d",
   "id": "layout",
   "name": "Distribuci\u00f3n del teclado",
   "number": 2,
   "symbology": "qr"
  },
  {
   "expected_hex": "34303037383137353237313339",
   "id": "ean13",
   "name": "C\u00f3digo de barras EAN-13",
   "number": 3,
   "symbology": "ean13"
  },
  {
   "expected_hex": "4845434154452d544553542d51522d30303031",
   "id": "qr",
   "name": "C\u00f3digo QR",
   "number": 4,
   "symbology": "qr"
  },
  {
   "expected_hex": "4845434154452d444d2d30303031",
   "id": "datamatrix",
   "name": "C\u00f3digo DataMatrix",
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
 "lang": "es",
 "schemaVersion": 2,
 "ui": {
  "aborted": "Interrumpido: no cuenta como comprobado",
  "colCode": "C\u00f3digo",
  "diffLegend": "Los bytes marcados difieren del valor esperado. \u00ab\u00b7\u00b7\u00bb significa que falta un byte en esa posici\u00f3n.",
  "empty": "A\u00fan no hay ning\u00fan informe cargado.",
  "expected": "Esperado",
  "layoutMap": "Correspondencia",
  "noBytes": "El informe no da bytes para este c\u00f3digo (forma compacta).",
  "notDelivered": "{n} sin bytes",
  "nothingArrived": "No lleg\u00f3 nada de este c\u00f3digo.",
  "pasted": "Texto pegado",
  "reasons": {
   "codes_version": "Rechazado: el informe pertenece a la versi\u00f3n {found} de los c\u00f3digos de prueba; esta p\u00e1gina conoce la {expected}.",
   "duplicate": "Este informe ya est\u00e1 cargado.",
   "expected_mismatch": "Rechazado: el valor esperado de \u00ab{id}\u00bb no coincide con los c\u00f3digos de prueba de esta p\u00e1gina.",
   "not_json": "Esto no es JSON.",
   "not_report": "Esto no es un informe de la comprobaci\u00f3n del lector (se espera el tipo hecate.scanreport).",
   "qr_failed": "No se pudo leer la imagen.",
   "qr_none": "No se encontr\u00f3 ning\u00fan c\u00f3digo QR en la imagen.",
   "schema_version": "Rechazado: el formato de informe {found} no es compatible (se espera 1).",
   "structure": "Rechazado: el informe est\u00e1 incompleto o no sigue el formato ({detail}).",
   "unreadable": "No se pudo leer el archivo."
  },
  "received": "Recibido",
  "same": {
   "differs": "Las columnas entregaron bytes distintos",
   "none": "Ninguna columna entreg\u00f3 bytes",
   "same": "Todas las columnas entregaron los mismos bytes",
   "single": "Solo una columna entreg\u00f3 bytes, nada que comparar"
  },
  "seen": "Tipo detectado",
  "text": "texto",
  "transports": {
   "camera": "C\u00e1mara",
   "hid-pos": "HID POS",
   "imager": "Imager",
   "photo": "Foto",
   "serial": "Serie",
   "wedge": "Modo teclado"
  },
  "verdicts": {
   "exact": "Recibido",
   "gs_missing": "Falta el separador",
   "layout_shifted": "Distribuci\u00f3n desplazada",
   "mismatch": "Lleg\u00f3 otra cosa",
   "not_scanned": "No escaneado",
   "wrong_symbology": "Tipo de c\u00f3digo incorrecto"
  }
 }
}</script>
<script src="../../../../assets/js/scan-compare.js"></script>
