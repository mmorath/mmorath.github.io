---
description: "Política de privacidad de Hecate Viewer para iPhone y iPad: cámara solo para escanear, ubicación solo con su permiso, activos solo en memoria."
---

# Política de privacidad — Hecate Viewer (iPhone)

**Fecha de entrada en vigor:** 2026-12-29
**Desarrollador:** Matthias Morath

Hecate Viewer es un **monitor de solo lectura**. Se conecta a un broker MQTT
que usted configura y **muestra** los activos publicados en él. Es un
suscriptor, no un sensor.

## Qué recopilamos

**Nada.** El visor:

- no ejecuta **ninguna analítica, publicidad ni rastreo de terceros** de
  ningún tipo;
- no tiene **cuentas de usuario** y no pide información personal;
- usa la **cámara únicamente** cuando usted decide escanear en los Ajustes un
  código QR de aprovisionamiento del broker o el código de emparejamiento de un
  Apple TV — no se almacena ni se transmite ninguna imagen;
- usa su **ubicación** para mostrar el punto «usted está aquí» en el mapa en
  vivo, *y solo si usted concede el permiso*. No se almacena ni va a su broker.
  Rechace o revoque el permiso en cualquier momento; el mapa simplemente pierde
  el punto azul.

No existe **ningún backend alojado operado por el desarrollador**. El
desarrollador no recibe ninguno de sus datos.

## Qué muestra

La aplicación se **suscribe** al broker que usted le indica y muestra los datos
de activos que recibe — los objetos, sus campos capturados y cualquier
información de ubicación o de perfil que el broker ya contiene. Esos datos se
crean en otro lugar (con la aplicación de captura) y se rigen por completo por
**su** broker y sus permisos. Los activos recibidos se mantienen **solo en
memoria**; al salir de la aplicación se descartan. Antes de eso, la aplicación
borra un activo de la memoria cuando vence su tiempo de visualización. Por
defecto son 24 horas tras el último mensaje; usted puede cambiar el tiempo o
quitar el límite.

## Adónde van los datos

El visor solo **lee** de su broker. Nunca publica, nunca escribe y nunca
transmite datos al desarrollador. Hay otras dos conexiones:

- **Apple, para el mapa.** El mapa en vivo y el mapa de un activo cargan sus
  teselas desde Apple. Cada petición comunica a Apple la parte del mapa en
  pantalla, y con ello aproximadamente dónde están los activos, y, como toda
  petición en internet, su dirección IP.
- **Su Apple TV, si usted lo elige.** «Enviar al Apple TV» envía una
  configuración de broker, contraseña incluida, y el nombre de su dispositivo una
  sola vez, cifrados, por su red local directamente al Apple TV cuyo código
  escaneó y confirmó; nunca por internet.

## Almacenamiento y seguridad

- La aplicación conserva únicamente los **ajustes de conexión al broker** que
  usted introduce, para poder reconectarse, además de una caché de los
  **documentos de perfil** del broker (descripciones de flujos de trabajo; su
  contenido lo decide quien los publica).
- Cualquier contraseña se guarda en el **llavero de iOS (Keychain)**, nunca en
  texto plano y nunca se escribe en los registros. El registro de eventos
  permanece en el dispositivo. No contiene contraseñas ni valores de campos de
  activos, pero puede citar el nombre, la dirección y los topics de un broker e
  identificadores de activos.
- Las conexiones con el broker pueden usar **TLS** (`mqtts`), de modo que los
  datos en tránsito van cifrados.

## Sus opciones

- La **ubicación y la cámara** pueden concederse, rechazarse o revocarse en
  cualquier momento en los Ajustes de iOS; ambas son opcionales.
- Elimine una configuración de broker (y su contraseña del llavero) en
  cualquier momento en los Ajustes de la aplicación. Los datos de activos
  mostrados se rigen por las reglas de retención y de acceso de *su* broker.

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
