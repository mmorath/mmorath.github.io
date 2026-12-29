---
description: "Política de privacidad de Hecate Viewer para Android: solo lectura, mapa de OpenFreeMap, ubicación y cámara solo con su permiso, activos solo en memoria."
---

# Política de privacidad — Hecate Viewer (Android)

**Fecha de entrada en vigor:** 2026-12-29
**Desarrollador:** Matthias Morath

!!! info "¿Otro visor?"

    Hay políticas propias para [iPhone y iPad](../viewer-ios/index.md), para
    [Apple TV](../viewer-tvos/index.md) y para
    [Windows, macOS y Linux](../viewer-desktop/index.md).

Hecate Viewer para Android es gratuito en **Google Play**. Solo lee de su broker
y no publica nada allí. No hay suscripción, ni servidor de licencias, ni cuenta.

## Qué recopilamos

**Nada sobre usted.** El visor:

- no tiene **cuentas de usuario** y no pide información personal;
- no ejecuta **ninguna analítica, publicidad ni rastreo de terceros**; lo que envía
  Google ML Kit se describe más abajo.

No existe **ningún backend alojado operado por el desarrollador**. El
desarrollador no recibe ninguno de sus datos.

## Permisos, almacenamiento y transmisión

- **Su ubicación (opcional):** si lo permite, el mapa muestra su posición como
  un punto («usted está aquí»). La ubicación no va ni al broker ni a nosotros;
  lo que sabe el servicio de mapas está en «El mapa». Sin permiso, el Viewer
  funciona por completo.
- **Cámara (opcional):** solo para escanear un código QR (p. ej. configuración o
  un Apple TV). Las imágenes se decodifican en el dispositivo y nunca se guardan
  ni se envían.
- **Google ML Kit:** lee los códigos en el dispositivo y no envía a Google ni
  imágenes ni el contenido de los códigos. [Según Google](https://developers.google.com/ml-kit/android-data-disclosure),
  sí le envía datos técnicos de uso y de diagnóstico: datos del dispositivo y de
  la app, un identificador de esta instalación, valores de rendimiento y códigos
  de error.
- **Broker:** las conexiones pueden usar **TLS** (`mqtts`); entonces sus datos van
  cifrados en tránsito.
- **Enviar a un Apple TV (opcional):** si lo elige, la configuración del broker,
  contraseña incluida, se envía **una sola vez**, cifrada (ChaCha20-Poly1305),
  por su **red local** directamente al Apple TV cuyo código QR escaneó, ni por
  Internet ni a través de nosotros.
- **Almacenamiento:** el Viewer mantiene los assets recibidos solo en memoria.
  Borra un asset cuando vence su tiempo de visualización tras el último mensaje,
  24 horas por defecto; al cerrar la app desaparecen todos. Guarda en caché en
  el dispositivo los documentos de perfil de su broker; su contenido lo decide
  quien los publica. El registro de eventos permanece en el dispositivo. La
  contraseña del broker está cifrada con una clave no exportable en el **Android
  Keystore**; la copia de seguridad automática de Android está desactivada para
  la app.

## El mapa

El mapa en vivo muestra los assets con ubicación sobre teselas vectoriales de **OpenFreeMap**, operado por Hyperknot
Software Kft. (Hungría, UE); Cloudflare puede servir de CDN. Cada solicitud de
tesela indica al servicio de mapas el área mostrada y, con ella, aproximadamente
dónde están los assets mostrados y, si el mapa la muestra, su propia ubicación, además de, como toda solicitud en la red, su dirección IP. No se envían
datos de assets ni ningún identificador nuestro. Según OpenFreeMap, las
direcciones IP no se registran, salvo temporalmente, hasta 30 días, en
incidentes de seguridad. El mapa lo dibuja la biblioteca de código abierto
MapLibre Native, sin telemetría.

## Sus opciones

Puede conceder, rechazar o revocar la ubicación y la cámara en cualquier momento
en los ajustes de Android; una configuración de broker y su contraseña se eliminan
en los ajustes de la app. Los datos de activos mostrados se rigen por las reglas
de retención y de acceso de *su* broker.

## Informe de soporte

Hay una única excepción a todo lo anterior, y la decisión es suya cada vez:

Cuando elige «Notificar el error» o «Enviar a Hecate» en la app, esta crea un
informe sobre el problema. Contiene la app y su versión, el tipo de dispositivo
y la versión del sistema, el idioma, la región y la zona horaria, su plan y los
eventos de la última hora. Se añaden sus
respuestas a dos preguntas opcionales y, si desea una respuesta, su dirección de
respuesta. Las contraseñas, credenciales, direcciones de broker, topics,
identificadores de activos y de dispositivos, fotos,
ubicaciones y valores capturados no se incluyen o se ocultan antes. Los archivos
de licencia no se incluyen nunca.

Usted ve el informe completo antes de que salga de su dispositivo y lo envía
usted mismo desde su programa de correo a support@hecateapps.com. La app no
envía nada por sí sola. No hay telemetría ni datos de uso.

El correo llega al buzón de Hecate y se incorpora a nuestro sistema de tickets
(Odoo), que un proveedor de alojamiento opera para nosotros. Allí se crea un
ticket con los datos del informe para que podamos atender su consulta. Un
informe que no puede procesarse (dañado, demasiado grande, contradictorio) se
retiene como máximo 30 días y después se elimina. Eliminamos el informe del
ticket 24 meses después de cerrar su consulta.

Incluso un informe con datos ocultos no es anónimo: su dirección de correo y su
dirección de respuesta son datos personales o pueden vincularse a una persona. El correo viaja cifrado, pero no de extremo a extremo.

La base jurídica es el art. 6, apdo. 1, letra b) del RGPD cuando consulta como
cliente con contrato; en otro caso la letra f) (nuestro interés legítimo en
responder a su consulta). Sus derechos de acceso, rectificación y supresión no
cambian; escriba a info@hecateapps.com.

Cómo es el informe, paso a paso: [Cómo funciona el informe de la app](https://hecateapps.tertius.agenterp.com/es/hecate/support/report/).

## Menores

Hecate es una utilidad profesional/de campo y no está dirigida a menores.

## Cambios en esta política

Si cambia el tratamiento de datos de la aplicación, esta página se
actualizará.
