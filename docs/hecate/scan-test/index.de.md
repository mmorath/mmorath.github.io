# Scanner prüfen: die Testcodes

<link rel="stylesheet" href="../../../assets/scan-test.css">

Diese Seite zeigt die sechs Testcodes, mit denen Hecate einen Scanner prüft. Öffnen Sie sie auf einem Bildschirm und scannen Sie die Codes mit dem Gerät: in der App unter Einstellungen den Eintrag **Scanner prüfen** wählen. Die App sagt zu jedem Code, ob er genau so ankam, wie er hier steht.

Die Reihenfolge ist die der App. Nummer und Name sind dieselben wie dort.

!!! tip scan-printhint "Drucken"

    Zum Ausdrucken die Druckvorschau Ihres Browsers öffnen und die Skalierung auf **100 %** stellen (nicht „An Seite anpassen“), Papier A4. Der Ausdruck enthält nur die Codes.

<div class="scan-section" markdown>

## 1 · Kommt etwas an?

<div class="scan-card" markdown>

![Testcode 1: Kommt etwas an?](codes/wake.png){ width="633" height="150" .off-glb }

</div>

<div class="scan-values" markdown>

- **Inhalt:** `HECATE-SCAN-OK`
- **Erwartet:** `HECATE-SCAN-OK`

</div>

</div>

<div class="scan-section" markdown>

## 2 · Tastaturbelegung

<div class="scan-card" markdown>

![Testcode 2: Tastaturbelegung](codes/layout.png){ width="396" height="396" .off-glb }

</div>

<div class="scan-values" markdown>

- **Inhalt:** `{"hecate":["ok"]}`
- **Erwartet:** `{"hecate":["ok"]}`

</div>

</div>

<div class="scan-section" markdown>

## 3 · EAN-13-Strichcode

<div class="scan-card" markdown>

![Testcode 3: EAN-13-Strichcode](codes/ean13.png){ width="606" height="316" .off-glb }

</div>

<div class="scan-values" markdown>

- **Inhalt:** `4007817527139`
- **Erwartet:** `4007817527139`

</div>

</div>

<div class="scan-section" markdown>

## 4 · QR-Code

<div class="scan-card" markdown>

![Testcode 4: QR-Code](codes/qr.png){ width="348" height="348" .off-glb }

</div>

<div class="scan-values" markdown>

- **Inhalt:** `HECATE-TEST-QR-0001`
- **Erwartet:** `HECATE-TEST-QR-0001`

</div>

</div>

<div class="scan-section" markdown>

## 5 · DataMatrix-Code

<div class="scan-card" markdown>

![Testcode 5: DataMatrix-Code](codes/datamatrix.png){ width="300" height="300" .off-glb }

</div>

<div class="scan-values" markdown>

- **Inhalt:** `HECATE-DM-0001`
- **Erwartet:** `HECATE-DM-0001`

</div>

</div>

<div class="scan-section" markdown>

## 6 · GS1-128

<div class="scan-card" markdown>

![Testcode 6: GS1-128](codes/gs1.png){ width="1029" height="150" .off-glb }

</div>

<div class="scan-values" markdown>

- **Inhalt:** `(01)04007817527139(10)ABC123(21)XYZ789`
- **Erwartet:** `010400781752713910ABC123␝21XYZ789`

</div>

</div>

␝ steht für das unsichtbare Steuerzeichen 0x1D (hier 0x1D, Gruppentrenner). Ein richtig angebundener Scanner liefert es mit.

## Mehrere Prüfungen vergleichen

Haben Sie Berichte aus mehreren Prüfungen? Die [Vergleichsansicht](vergleich/index.md) legt sie nebeneinander. Sie arbeitet nur in Ihrem Browser, es wird nichts gesendet.

*Diese Seite setzt keine Cookies, lädt keine fremden Skripte und nimmt keine Berichte entgegen.*
