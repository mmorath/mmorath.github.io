---
hide:
  - toc
description: "Resumen de privacidad de las apps Hecate: cada app tiene su propia política y ninguna usa backend del desarrollador, analítica de terceros ni rastreo."
---

# Privacidad

Cada aplicación de Hecate tiene su **propia** política de privacidad, porque
cada una trata los datos de forma distinta. Elija la aplicación que utiliza:

<div class="grid cards" markdown>

-   :material-cellphone: __Aplicación de captura__

    ---

    Registra activos, incluidos la **ubicación** y una identidad de
    dispositivo — datos personales en el sentido del RGPD.

    [:octicons-arrow-right-24: Privacidad de la captura](capture/index.md)

-   :material-map-marker-radius: __Hecate Viewer__ · iPhone & iPad

    ---

    Un suscriptor puro con mapa en vivo. La ubicación, solo para el punto «usted
    está aquí»; los activos quedan **solo en memoria**. El mapa carga teselas
    desde Apple.

    [:octicons-arrow-right-24: Privacidad del visor](viewer-ios/index.md)

-   :material-android: __Hecate Viewer__ · Android

    ---

    Un suscriptor puro con mapa en vivo. Los activos quedan **solo en memoria**.
    El mapa carga teselas de OpenFreeMap.

    [:octicons-arrow-right-24: Privacidad del Viewer para Android](viewer/index.md)

-   :material-television: __Visor para Apple TV__ · *previsto*

    ---

    Un suscriptor puro. Sin cámara, sin ubicación, sin cuentas. El mapa carga
    teselas desde Apple.

    [:octicons-arrow-right-24: Privacidad del visor](viewer-tvos/index.md)

-   :material-monitor: __Hecate Viewer__ · Windows, macOS, Linux

    ---

    Lee del broker, **no captura nada ni publica activos**. El mapa carga
    teselas de OpenFreeMap.

    [:octicons-arrow-right-24: Privacidad del Viewer de escritorio](viewer-desktop/index.md)

-   :material-tune-variant: __Aplicación Admin__

    ---

    Redacta perfiles y guarda las credenciales del broker. **Sin telemetría
    hacia nosotros.**

    [:octicons-arrow-right-24: Privacidad de Admin](admin/index.md)

</div>

En todas las aplicaciones de Hecate rige lo mismo: **ningún backend del
desarrollador**, **ninguna analítica de terceros** y **ningún rastreo**. Sus
datos van al broker MQTT que *usted* configura y controla. Las demás conexiones
de una aplicación, por ejemplo para el mapa o para leer códigos en Android, se
describen en su política.
