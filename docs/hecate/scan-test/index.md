# Check your scanner: the test codes

<link rel="stylesheet" href="../../assets/scan-test.css">

This page shows the six test codes Hecate uses to check a scanner. Open it on a screen and scan the codes with your device: in the app, choose **Check scanner** in the settings. The app tells you for each code whether it arrived exactly as written here.

The order is the app's. Number and name are the same as there.

!!! tip scan-printhint "Printing"

    To print, open your browser's print preview and set the scale to **100 %** (not "fit to page"), paper A4. The printout contains only the codes.

<div class="scan-section" markdown>

## 1 · Does anything arrive?

<div class="scan-card" markdown>

![Test code 1: Does anything arrive?](codes/wake.png){ width="633" height="150" .off-glb }

</div>

<div class="scan-values" markdown>

- **Content:** `HECATE-SCAN-OK`
- **Expected:** `HECATE-SCAN-OK`

</div>

</div>

<div class="scan-section" markdown>

## 2 · Keyboard layout

<div class="scan-card" markdown>

![Test code 2: Keyboard layout](codes/layout.png){ width="396" height="396" .off-glb }

</div>

<div class="scan-values" markdown>

- **Content:** `{"hecate":["ok"]}`
- **Expected:** `{"hecate":["ok"]}`

</div>

</div>

<div class="scan-section" markdown>

## 3 · EAN-13 barcode

<div class="scan-card" markdown>

![Test code 3: EAN-13 barcode](codes/ean13.png){ width="606" height="316" .off-glb }

</div>

<div class="scan-values" markdown>

- **Content:** `4007817527139`
- **Expected:** `4007817527139`

</div>

</div>

<div class="scan-section" markdown>

## 4 · QR code

<div class="scan-card" markdown>

![Test code 4: QR code](codes/qr.png){ width="348" height="348" .off-glb }

</div>

<div class="scan-values" markdown>

- **Content:** `HECATE-TEST-QR-0001`
- **Expected:** `HECATE-TEST-QR-0001`

</div>

</div>

<div class="scan-section" markdown>

## 5 · DataMatrix code

<div class="scan-card" markdown>

![Test code 5: DataMatrix code](codes/datamatrix.png){ width="300" height="300" .off-glb }

</div>

<div class="scan-values" markdown>

- **Content:** `HECATE-DM-0001`
- **Expected:** `HECATE-DM-0001`

</div>

</div>

<div class="scan-section" markdown>

## 6 · GS1-128

<div class="scan-card" markdown>

![Test code 6: GS1-128](codes/gs1.png){ width="1029" height="150" .off-glb }

</div>

<div class="scan-values" markdown>

- **Content:** `(01)04007817527139(10)ABC123(21)XYZ789`
- **Expected:** `010400781752713910ABC123␝21XYZ789`

</div>

</div>

␝ stands for the invisible control character 0x1D (here 0x1D, group separator). A correctly connected scanner delivers it.

## Compare several checks

Do you have reports from several checks? The [comparison view](vergleich/index.md) puts them side by side. It works in your browser only; nothing is sent.

*This page sets no cookies, loads no third-party scripts and accepts no reports.*
