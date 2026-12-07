# Comprobar el lector: los códigos de prueba

<link rel="stylesheet" href="../../../assets/scan-test.css">

Esta página muestra los seis códigos de prueba con los que Hecate comprueba un lector. Ábrala en una pantalla y escanee los códigos con su dispositivo: en la app, elija **Comprobar el lector** en los ajustes. La app indica para cada código si llegó exactamente como está escrito aquí.

El orden es el de la app. El número y el nombre son los mismos.

!!! tip scan-printhint "Impresión"

    Para imprimir, abra la vista previa de impresión del navegador y ponga la escala al **100 %** (no «ajustar a la página»), papel A4. La impresión solo contiene los códigos.

<div class="scan-section" markdown>

## 1 · ¿Llega algo?

<div class="scan-card" markdown>

![Código de prueba 1: ¿Llega algo?](codes/wake.png){ width="633" height="150" .off-glb }

</div>

<div class="scan-values" markdown>

- **Contenido:** `HECATE-SCAN-OK`
- **Esperado:** `HECATE-SCAN-OK`

</div>

</div>

<div class="scan-section" markdown>

## 2 · Distribución del teclado

<div class="scan-card" markdown>

![Código de prueba 2: Distribución del teclado](codes/layout.png){ width="396" height="396" .off-glb }

</div>

<div class="scan-values" markdown>

- **Contenido:** `{"hecate":["ok"]}`
- **Esperado:** `{"hecate":["ok"]}`

</div>

</div>

<div class="scan-section" markdown>

## 3 · Código de barras EAN-13

<div class="scan-card" markdown>

![Código de prueba 3: Código de barras EAN-13](codes/ean13.png){ width="606" height="316" .off-glb }

</div>

<div class="scan-values" markdown>

- **Contenido:** `4007817527139`
- **Esperado:** `4007817527139`

</div>

</div>

<div class="scan-section" markdown>

## 4 · Código QR

<div class="scan-card" markdown>

![Código de prueba 4: Código QR](codes/qr.png){ width="348" height="348" .off-glb }

</div>

<div class="scan-values" markdown>

- **Contenido:** `HECATE-TEST-QR-0001`
- **Esperado:** `HECATE-TEST-QR-0001`

</div>

</div>

<div class="scan-section" markdown>

## 5 · Código DataMatrix

<div class="scan-card" markdown>

![Código de prueba 5: Código DataMatrix](codes/datamatrix.png){ width="300" height="300" .off-glb }

</div>

<div class="scan-values" markdown>

- **Contenido:** `HECATE-DM-0001`
- **Esperado:** `HECATE-DM-0001`

</div>

</div>

<div class="scan-section" markdown>

## 6 · GS1-128

<div class="scan-card" markdown>

![Código de prueba 6: GS1-128](codes/gs1.png){ width="1029" height="150" .off-glb }

</div>

<div class="scan-values" markdown>

- **Contenido:** `(01)04007817527139(10)ABC123(21)XYZ789`
- **Esperado:** `010400781752713910ABC123␝21XYZ789`

</div>

</div>

␝ representa el carácter de control invisible 0x1D (aquí 0x1D, separador de grupo). Un lector bien conectado lo entrega.

## Comparar varias comprobaciones

¿Tiene informes de varias comprobaciones? La [vista comparativa](vergleich/index.md) los pone uno al lado de otro. Funciona solo en su navegador; no se envía nada.

*Esta página no usa cookies, no carga scripts de terceros y no acepta informes.*
