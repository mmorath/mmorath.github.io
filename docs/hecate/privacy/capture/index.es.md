---
description: "Política de privacidad de Hecate Capture: qué datos de objetos, ubicación GPS e identidad del dispositivo trata la app y por qué no hay backend."
---

# Política de privacidad — Hecate Capture

**Fecha de entrada en vigor:** 2026-12-29
**Desarrollador:** Matthias Morath

Hecate es una herramienta de campo para georreferenciar objetos físicos.
Recopila únicamente lo necesario para identificar y localizar los activos que
usted registra. No existe **ningún backend alojado operado por el
desarrollador**, ni **analítica o rastreo de terceros** de ningún tipo. Lo que
envía Google ML Kit en la app de Android se describe en [Android](#android).

## Qué recopilamos

Lo que la aplicación captura está **definido por completo por el perfil** que
configura el administrador de su organización — un perfil es un formulario
personalizable que describe los campos y los escaneos de un caso de uso.
**Nosotros, como desarrollador, ni creamos esos perfiles ni vemos jamás los
perfiles o los datos que usted captura con ellos.** Lo que recopila una
instalación concreta lo decide, por tanto, *su* administrador, no nosotros.

Para un perfil típico, la aplicación maneja:

- **Datos del activo** que usted introduce o escanea (p. ej., número de serie,
  número de pedido, tipo).
- **Ubicación precisa (GPS)** en el momento de la captura — *solo si usted
  concede el permiso de ubicación*. Puede rechazarlo o revocarlo en cualquier
  momento en los Ajustes de iOS; la aplicación sigue funcionando sin él.

## Adónde van los datos

Los datos de los activos se publican **únicamente en el broker MQTT que usted
configura**. Usted elige y controla ese broker. El desarrollador no opera ningún
servidor, no recibe ninguno de sus datos y nunca ve los perfiles que usted
utiliza ni los activos que captura con ellos. No hay publicidad, ni elaboración
de perfiles, ni rastreo entre aplicaciones o sitios web. «Probar conexión» envía
al broker un pequeño mensaje de prueba sin sus datos, que el broker no conserva.

### Qué recibe Apple (iPhone, iPad, Mac)

- **Para el mapa.** Cuando el detalle de un activo muestra una ubicación, el
  mapa carga sus teselas desde Apple. Cada petición comunica a Apple la parte
  del mapa en pantalla, y con ello aproximadamente dónde está el activo, y, como
  toda petición en internet, su dirección IP.
- **Una dirección buscada.** Si define en un Mac la posición del puesto de escaneo
  con la búsqueda de direcciones, el texto buscado se envía a Apple.
- **Para la compra.** La suscripción funciona a través del App Store. Apple trata
  el pago y el comprobante; nosotros no vemos datos de pago.

## Almacenamiento y seguridad

- Los activos se almacenan **en su dispositivo** hasta que usted los elimina.
- La **contraseña del broker se guarda en el llavero de iOS (Keychain)** —
  nunca en texto plano y nunca se escribe en los registros.
- Las conexiones con el broker pueden usar **TLS** (`mqtts`), de modo que los
  datos en tránsito van cifrados.
- El **registro de eventos** permanece en el dispositivo. No contiene contraseñas
  ni valores de campos de activos, pero puede citar el nombre, la dirección y los
  topics de un broker e identificadores de activos.

## Compartición de datos

**No** vendemos, alquilamos ni compartimos sus datos con terceros. La aplicación
solo transmite datos de activos a **su propio** broker MQTT, en su nombre y por
indicación suya. Lo que reciben Apple y, en Android, OpenFreeMap y Google
mientras se usa la aplicación se describe en esta página.

## Sus opciones

- **Ubicación:** conceda, rechace o revoque el permiso en cualquier momento en
  Ajustes de iOS → Privacidad.
- **Fotos:** ninguna. Hecate Capture **no puede** tomar fotos — la capacidad
  fue eliminada, no desactivada, porque una foto no puede viajar a un broker
  MQTT y Hecate no opera ningún backend de imágenes. Leer un código QR *desde*
  una foto que usted elige es algo distinto: la imagen se decodifica en el
  dispositivo y nunca se almacena ni se envía.
- **Eliminación:** elimine cualquier activo en el dispositivo en cualquier
  momento. Los datos ya publicados en su broker se rigen por la retención de
  *su* broker.

## Informe de soporte

Hay una única excepción a todo lo anterior, y la decisión es suya cada vez:

Cuando elige «Notificar el error» o «Enviar a Hecate» en la app, esta crea un
informe sobre el problema. Contiene la app y su versión, el tipo de dispositivo
y la versión del sistema, el idioma, la región y la zona horaria, su plan, los
eventos de la última hora y, si usa una licencia flotante de su empresa, un
identificador de soporte aleatorio del pool de licencias. Se añaden sus
respuestas a dos preguntas opcionales y, si desea una respuesta, su dirección de
respuesta. Las contraseñas, credenciales, direcciones de broker, topics,
identificadores de activos y de dispositivos, nombres de perfiles, fotos,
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

Incluso un informe con datos ocultos no es anónimo: su dirección de correo, su
dirección de respuesta y el identificador de soporte son datos personales o
pueden vincularse a una persona. El identificador de soporte no es ni una clave
ni una contraseña. No concede licencia, acceso ni información; solo lo usamos
para asignar provisionalmente su consulta al pool de licencias de su empresa, y
una persona lo confirma. El correo viaja cifrado, pero no de extremo a extremo.

La base jurídica es el art. 6, apdo. 1, letra b) del RGPD cuando consulta como
cliente con contrato; en otro caso la letra f) (nuestro interés legítimo en
responder a su consulta). Sus derechos de acceso, rectificación y supresión no
cambian; escriba a info@hecateapps.com.

Cómo es el informe, paso a paso: [Cómo funciona el informe de la app](https://hecateapps.tertius.agenterp.com/es/hecate/support/report/).

## Android

Hecate Capture para Android está disponible en **Google Play** (teléfonos) y,
distribuido por su departamento de TI, para terminales como el Honeywell CT47.
Todo lo anterior se aplica también allí, con estas diferencias:

- **Ubicación (opcional):** solo si usted lo permite, al guardar una captura y
  solo en primer plano, nunca en segundo plano. Puede revocar el permiso en los
  ajustes de Android en cualquier momento; sin él, la captura se guarda sin
  ubicación.
- **Cámara (opcional):** solo para escanear códigos. Las imágenes se decodifican
  en el dispositivo y nunca se guardan ni se envían.
- **Google ML Kit:** lee los códigos en el dispositivo y no envía a Google ni
  imágenes ni el contenido de los códigos. [Según Google](https://developers.google.com/ml-kit/android-data-disclosure),
  sí le envía datos técnicos de uso y de diagnóstico: datos del dispositivo y de
  la app, un identificador de esta instalación, valores de rendimiento y códigos
  de error.
- **Mapa y ubicación:** Apple no recibe nada de la app de Android. El mapa viene
  de OpenFreeMap (abajo); la ubicación la determinan los servicios de Google
  Play del dispositivo.
- **Contraseña del broker:** cifrada con una clave no exportable en el
  **Android Keystore**, nunca en texto plano. La copia de seguridad automática
  de Android (Google Drive, transferencia entre dispositivos) está desactivada
  para la app.

### El mapa

El detalle de un asset muestra su ubicación sobre teselas vectoriales de **OpenFreeMap**, operado por Hyperknot
Software Kft. (Hungría, UE); Cloudflare puede servir de CDN. Cada solicitud de
tesela indica al servicio de mapas el área mostrada y, con ella, aproximadamente
dónde está el asset, además de, como toda solicitud en la red, su dirección IP. No se envían
datos de assets ni ningún identificador nuestro. Según OpenFreeMap, las
direcciones IP no se registran, salvo temporalmente, hasta 30 días, en
incidentes de seguridad. El mapa lo dibuja la biblioteca de código abierto
MapLibre Native, sin telemetría. Las teselas solo se cargan mientras está abierto el detalle de un asset con ubicación; un asset sin ubicación no carga ningún mapa.

### Suscripción a través de Google Play

La suscripción de la versión de Google Play funciona con **Google Play
Billing**. El pago, su cuenta de Google y el comprobante de compra los trata
Google según su propia política de privacidad; nosotros no vemos datos de pago.
La app solo pregunta a Google Play si hay una suscripción activa. Nada sobre sus
perfiles, capturas o broker se envía a Google.

### Servidor de licencias de su empresa (opcional)

Además de la suscripción a través de Google Play, la app puede ocupar una plaza
del **servidor de licencias de su empresa**. Para ello introduce la dirección
del servidor y un token de unión que le da su departamento de TI (como código QR,
imagen, archivo o a mano). La app se comunica entonces con ese servidor por una
conexión cifrada con TLS y solo le indica: la app y su versión, un identificador
aleatorio de esta instalación, el token de unión y el nombre de dispositivo que
usted confirma al unirse (rellenado con el modelo del dispositivo, modificable).
Ni capturas, ni perfiles, ni ubicación, ni credenciales del broker. **El
servidor de licencias lo opera el departamento de TI de su empresa, no
nosotros; estos datos nunca nos llegan.** El token de unión se guarda
cifrado (Android Keystore) en el dispositivo. Sin servidor de licencias
no se produce ninguna de estas conexiones.

<!-- desktop-privacy:start — generated by tools/desktop_privacy.py from hecate-meta docs/specs/legal/es.md; edit there, not here -->

## Aplicación de escritorio (Windows, macOS, Linux)

Esta es la política de privacidad de las aplicaciones de escritorio de Hecate,
Capture y Admin para Windows, macOS y Linux. No hay un backend alojado propio:
sus datos van al broker MQTT que usted introduce, y quien opera ese broker es
responsable de ellos.

### Qué recopilamos

Los datos de activos que usted introduce o escanea y — si la introduce — la
posición de la estación, que fija una vez a mano; se adjunta a cada captura. La
aplicación no lee la ubicación del dispositivo, no toma fotos y no recopila
identificadores de análisis ni de publicidad.

### Permisos

Las aplicaciones de escritorio no piden permisos: ni cámara, ni ubicación, ni
Bluetooth, ni acceso a sus fotos. Un escáner se presenta al sistema operativo
como teclado o como puerto serie; la aplicación solo lee lo que este le envía.

### Adónde van los datos

Las capturas y los perfiles van únicamente al broker MQTT que usted introduce —
cifrados con TLS, salvo que usted mismo desactive TLS para un broker sin
cifrado. En cada conexión, la aplicación deja allí un mensaje de estado: en
línea o desconectada, la aplicación, sus versiones, el sistema operativo y un
identificador aleatorio. El broker conserva este mensaje. «Probar conexión» le
envía un pequeño mensaje de prueba sin sus datos, que el broker no conserva. No
hay backend de Hecate ni servicios de terceros de análisis, publicidad o
rastreo. Un archivo de licencia se comprueba sin red. Si su empresa opera un
servidor de licencias, la aplicación le pide un puesto a través de una conexión
cifrada con TLS y solo le comunica la aplicación, un identificador aleatorio de
esta instalación y la clave de acceso de la configuración — ni capturas, ni
perfiles, ni nombre de usuario o de ordenador. El servidor de licencias lo opera
su empresa, no Hecate. Lo que ocurra con los datos una vez en su broker lo
decide su operador, no Hecate. Un informe de soporte solo llega a Hecate si
usted mismo lo envía desde su programa de correo a support@hecateapps.com,
después de haberlo visto completo. En nuestro sistema se almacena como ticket
(véase «Informe de soporte» y «Conservación y supresión»).

### Informe de soporte

Cuando elige «Notificar el error» o «Enviar a Hecate» en la app, esta crea un
informe sobre el problema. Contiene la app y su versión, el tipo de dispositivo
y la versión del sistema, el idioma, la región y la zona horaria, su plan, los
eventos de la última hora y, si usa una licencia flotante de su empresa, un
identificador de soporte aleatorio del pool de licencias. Se añaden sus
respuestas a dos preguntas opcionales y, si desea una respuesta, su dirección de
respuesta. Las contraseñas, credenciales, direcciones de broker, topics,
identificadores de activos y de dispositivos, nombres de perfiles, fotos,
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

Incluso un informe con datos ocultos no es anónimo: su dirección de correo, su
dirección de respuesta y el identificador de soporte son datos personales o
pueden vincularse a una persona. El identificador de soporte no es ni una clave
ni una contraseña. No concede licencia, acceso ni información; solo lo usamos
para asignar provisionalmente su consulta al pool de licencias de su empresa, y
una persona lo confirma. El correo viaja cifrado, pero no de extremo a extremo.

La base jurídica es el art. 6, apdo. 1, letra b) del RGPD cuando consulta como
cliente con contrato; en otro caso la letra f) (nuestro interés legítimo en
responder a su consulta). Sus derechos de acceso, rectificación y supresión no
cambian; escriba a info@hecateapps.com.

### El mapa

El detalle de un activo muestra su ubicación sobre teselas vectoriales de
OpenFreeMap, operado por Hyperknot Software Kft. (Hungría, UE); Cloudflare puede
servir como CDN. Capture pide a OpenFreeMap la versión actual del mapa y las
teselas, y solo mientras un detalle está abierto; la lista y la captura no piden
teselas. Cada petición de tesela comunica al servicio de mapas la parte del mapa
en pantalla, y con ello aproximadamente dónde está el activo, y, como toda
petición en internet, su dirección IP. OpenFreeMap declara no registrar
direcciones IP, salvo hasta 30 días durante incidentes de seguridad. La petición
no lleva ningún identificador de esta instalación, solo el nombre de la
aplicación y su versión. Si el activo no tiene ubicación, no se pide ninguna
tesela. Las teselas cargadas se guardan en la carpeta de caché del sistema
operativo, que puede vaciarla en cualquier momento. «Abrir en el navegador»
entrega la ubicación del activo a openstreetmap.org, y solo cuando usted lo
elige.

### Almacenamiento y seguridad

Los ajustes, los perfiles, sus capturas, la licencia o el último puesto obtenido
y el registro de eventos son archivos en su carpeta de usuario de este
ordenador. La contraseña del broker y el acceso al servidor de licencias se
guardan en el llavero del sistema operativo — el llavero de macOS, el
administrador de credenciales de Windows o el Secret Service en Linux —, nunca
en texto plano en un archivo ni en el registro. El registro de eventos permanece
en el ordenador hasta que usted mismo lo guarde y lo entregue; las contraseñas y
credenciales se sustituyen al hacerlo.

### Conservación y eliminación

Usted controla la conservación en el ordenador: si borra una captura o un
perfil, se elimina del almacenamiento local; borrar una captura también cancela
sus envíos pendientes. El registro de eventos guarda como máximo dos archivos de
aproximadamente un megabyte cada uno y sobrescribe el más antiguo. Lo que ya ha
llegado a su broker se conserva allí según su configuración; Hecate no puede
borrarlo allí por usted. Un informe de soporte que nos ha enviado se conserva
como ticket hasta 24 meses después de cerrar su consulta; un informe que no
puede procesarse permanece en cuarentena como máximo 30 días. Esto no elimina
nada en su dispositivo; de su carpeta de enviados solo puede borrarlo usted.

### Terceros

Capture está construido con bibliotecas Rust de código abierto, entre ellas
rumqttc para la conexión con el broker y walkers para el mapa del detalle de un
activo; la lista completa con sus licencias y la atribución de los datos del
mapa están en «Acerca de». No se incluyen bibliotecas de análisis, publicidad ni
rastreo. Los únicos destinos de red son el broker que usted introduce, el
servicio de mapas OpenFreeMap y — si su empresa opera uno — su servidor de
licencias.

### Sus derechos

Como sus datos están en su ordenador y en su broker, puede ejercer directamente
la mayoría de los derechos de privacidad — ver y editar las entradas en la
aplicación, borrarlas del ordenador y gestionar la conservación en su broker
(acceso, rectificación, supresión). Para todo lo demás, diríjase al responsable
indicado abajo. Según dónde resida, también tiene derecho a presentar una
reclamación ante una autoridad de protección de datos. Respecto de un informe de
soporte que nos ha enviado, puede solicitarnos acceso, rectificación y supresión
(info@hecateapps.com). Como la dirección del remitente de un correo no prueba
quién lo escribió, comprobamos antes que la solicitud procede de usted.

### Responsable y contacto

Hecate lo desarrolla MMM Software & Consulting. Cuando ejecuta Hecate contra su
propio broker, usted (o su organización) es responsable de los datos que
captura. Preguntas sobre esta política: por correo a info@hecateapps.com. Última
actualización: diciembre de 2026.

<!-- desktop-privacy:end -->

## Menores

Hecate es una utilidad profesional/de campo y no está dirigida a menores.

## Cambios en esta política

Si cambia el tratamiento de datos de la aplicación, esta página y la pantalla
**Ajustes → Privacidad** dentro de la aplicación se actualizarán conjuntamente.
