# Vérification du scanner : comparer les rapports

<link rel="stylesheet" href="../../../../assets/scan-test.css">

Placez côte à côte les rapports de plusieurs vérifications : une ligne par code, une colonne par appareil et mode d’entrée. Un clic sur un verdict montre les octets attendus et reçus ; les écarts sont marqués.

**Tout se passe dans votre navigateur.** Les rapports ne sont ni envoyés ni conservés ; fermer la page les efface.

[Retour aux codes de test](../index.md)

<div id="scan-compare">
<div class="scan-tools">
<label>Rapports en fichiers (JSON, plusieurs possibles)<br><input type="file" data-role="file" multiple accept=".json,application/json,text/plain"></label>
<label>Coller un rapport<br><textarea data-role="paste" spellcheck="false"></textarea></label>
<div><button type="button" data-role="paste-add">Coller et ajouter</button> <button type="button" data-role="clear">Tout retirer</button></div>
<label>Lire un rapport depuis une image QR<br><input type="file" data-role="qr" accept="image/*"></label>
<p data-role="qr-unsupported" hidden>Ce navigateur ne sait pas lire les images QR (pas de prise en charge de BarcodeDetector). Utilisez un fichier ou du texte.</p>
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
   "name": "Quelque chose arrive-t-il ?",
   "number": 1,
   "symbology": "code128"
  },
  {
   "expected_hex": "7b22686563617465223a5b226f6b225d7d",
   "id": "layout",
   "name": "Disposition du clavier",
   "number": 2,
   "symbology": "qr"
  },
  {
   "expected_hex": "34303037383137353237313339",
   "id": "ean13",
   "name": "Code-barres EAN-13",
   "number": 3,
   "symbology": "ean13"
  },
  {
   "expected_hex": "4845434154452d544553542d51522d30303031",
   "id": "qr",
   "name": "Code QR",
   "number": 4,
   "symbology": "qr"
  },
  {
   "expected_hex": "4845434154452d444d2d30303031",
   "id": "datamatrix",
   "name": "Code DataMatrix",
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
 "lang": "fr",
 "schemaVersion": 2,
 "ui": {
  "aborted": "Interrompu : ne compte pas comme v\u00e9rifi\u00e9",
  "colCode": "Code",
  "diffLegend": "Les octets marqu\u00e9s diff\u00e8rent de la valeur attendue. \u00ab \u00b7\u00b7 \u00bb signifie qu\u2019un octet manque \u00e0 cet endroit.",
  "empty": "Aucun rapport charg\u00e9.",
  "expected": "Attendu",
  "layoutMap": "Correspondance",
  "noBytes": "Le rapport ne donne pas d\u2019octets pour ce code (forme compacte).",
  "notDelivered": "{n} sans octets",
  "nothingArrived": "Rien n\u2019est arriv\u00e9 pour ce code.",
  "pasted": "Texte coll\u00e9",
  "reasons": {
   "codes_version": "Refus\u00e9 : le rapport correspond \u00e0 la version {found} des codes de test ; cette page conna\u00eet la {expected}.",
   "duplicate": "Ce rapport est d\u00e9j\u00e0 charg\u00e9.",
   "expected_mismatch": "Refus\u00e9 : la valeur attendue de \u00ab {id} \u00bb ne correspond pas aux codes de test de cette page.",
   "not_json": "Ce n\u2019est pas du JSON.",
   "not_report": "Ce n\u2019est pas un rapport de v\u00e9rification du scanner (type hecate.scanreport attendu).",
   "qr_failed": "L\u2019image n\u2019a pas pu \u00eatre lue.",
   "qr_none": "Aucun code QR trouv\u00e9 dans l\u2019image.",
   "schema_version": "Refus\u00e9 : le format de rapport {found} n\u2019est pas pris en charge (1 attendu).",
   "structure": "Refus\u00e9 : le rapport est incomplet ou ne suit pas le format ({detail}).",
   "unreadable": "Le fichier n\u2019a pas pu \u00eatre lu."
  },
  "received": "Re\u00e7u",
  "same": {
   "differs": "Les colonnes ont fourni des octets diff\u00e9rents",
   "none": "Aucune colonne n\u2019a fourni d\u2019octets",
   "same": "Toutes les colonnes ont fourni les m\u00eames octets",
   "single": "Une seule colonne a fourni des octets, rien \u00e0 comparer"
  },
  "seen": "Type d\u00e9tect\u00e9",
  "text": "texte",
  "transports": {
   "camera": "Cam\u00e9ra",
   "hid-pos": "HID POS",
   "imager": "Imageur",
   "photo": "Photo",
   "serial": "S\u00e9rie",
   "wedge": "Mode clavier"
  },
  "verdicts": {
   "exact": "Re\u00e7u",
   "gs_missing": "S\u00e9parateur manquant",
   "layout_shifted": "Disposition d\u00e9cal\u00e9e",
   "mismatch": "Autre chose est arriv\u00e9",
   "not_scanned": "Non scann\u00e9",
   "wrong_symbology": "Mauvais type de code"
  }
 }
}</script>
<script src="../../../../assets/js/scan-compare.js"></script>
