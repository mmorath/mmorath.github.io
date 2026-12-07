# Vérifier le scanner : les codes de test

<link rel="stylesheet" href="../../../assets/scan-test.css">

Cette page montre les six codes de test avec lesquels Hecate vérifie un scanner. Ouvrez-la sur un écran et scannez les codes avec votre appareil : dans l’app, choisissez **Vérifier le scanner** dans les réglages. L’app indique pour chaque code s’il est arrivé exactement comme écrit ici.

L’ordre est celui de l’app. Le numéro et le nom sont les mêmes.

!!! tip scan-printhint "Impression"

    Pour imprimer, ouvrez l’aperçu avant impression du navigateur et réglez l’échelle sur **100 %** (pas « ajuster à la page »), papier A4. L’impression ne contient que les codes.

<div class="scan-section" markdown>

## 1 · Quelque chose arrive-t-il ?

<div class="scan-card" markdown>

![Code de test 1 : Quelque chose arrive-t-il ?](codes/wake.png){ width="633" height="150" .off-glb }

</div>

<div class="scan-values" markdown>

- **Contenu:** `HECATE-SCAN-OK`
- **Attendu:** `HECATE-SCAN-OK`

</div>

</div>

<div class="scan-section" markdown>

## 2 · Disposition du clavier

<div class="scan-card" markdown>

![Code de test 2 : Disposition du clavier](codes/layout.png){ width="396" height="396" .off-glb }

</div>

<div class="scan-values" markdown>

- **Contenu:** `{"hecate":["ok"]}`
- **Attendu:** `{"hecate":["ok"]}`

</div>

</div>

<div class="scan-section" markdown>

## 3 · Code-barres EAN-13

<div class="scan-card" markdown>

![Code de test 3 : Code-barres EAN-13](codes/ean13.png){ width="606" height="316" .off-glb }

</div>

<div class="scan-values" markdown>

- **Contenu:** `4007817527139`
- **Attendu:** `4007817527139`

</div>

</div>

<div class="scan-section" markdown>

## 4 · Code QR

<div class="scan-card" markdown>

![Code de test 4 : Code QR](codes/qr.png){ width="348" height="348" .off-glb }

</div>

<div class="scan-values" markdown>

- **Contenu:** `HECATE-TEST-QR-0001`
- **Attendu:** `HECATE-TEST-QR-0001`

</div>

</div>

<div class="scan-section" markdown>

## 5 · Code DataMatrix

<div class="scan-card" markdown>

![Code de test 5 : Code DataMatrix](codes/datamatrix.png){ width="300" height="300" .off-glb }

</div>

<div class="scan-values" markdown>

- **Contenu:** `HECATE-DM-0001`
- **Attendu:** `HECATE-DM-0001`

</div>

</div>

<div class="scan-section" markdown>

## 6 · GS1-128

<div class="scan-card" markdown>

![Code de test 6 : GS1-128](codes/gs1.png){ width="1029" height="150" .off-glb }

</div>

<div class="scan-values" markdown>

- **Contenu:** `(01)04007817527139(10)ABC123(21)XYZ789`
- **Attendu:** `010400781752713910ABC123␝21XYZ789`

</div>

</div>

␝ représente le caractère de commande invisible 0x1D (ici 0x1D, séparateur de groupe). Un scanner correctement raccordé le transmet.

## Comparer plusieurs vérifications

Vous avez des rapports de plusieurs vérifications ? La [vue comparative](vergleich/index.md) les met côte à côte. Elle fonctionne uniquement dans votre navigateur ; rien n’est envoyé.

*Cette page ne dépose aucun cookie, ne charge aucun script tiers et n’accepte aucun rapport.*
