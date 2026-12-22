# Política de privacidad — Hecate Capture

**Fecha de entrada en vigor:** 2026-06-11
**Desarrollador:** Matthias Morath

Hecate es una herramienta de campo para georreferenciar objetos físicos.
Recopila únicamente lo necesario para identificar y localizar los activos que
usted registra. No existe **ningún backend alojado operado por el
desarrollador**, ni **analítica o rastreo de terceros** de ningún tipo.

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
configura**. Usted elige y controla ese broker. El desarrollador no opera
ningún servidor, no recibe ninguno de sus datos y nunca ve los perfiles que
usted utiliza ni los activos que captura con ellos. No hay publicidad, ni
elaboración de perfiles, ni rastreo entre aplicaciones o sitios web.

## Almacenamiento y seguridad

- Los activos se almacenan **en su dispositivo** hasta que usted los elimina.
- La **contraseña del broker se guarda en el llavero de iOS (Keychain)** —
  nunca en texto plano y nunca se escribe en los registros.
- Las conexiones con el broker pueden usar **TLS** (`mqtts`), de modo que los
  datos en tránsito van cifrados.

## Compartición de datos

**No** vendemos, alquilamos ni compartimos sus datos con terceros. La única
transmisión es la publicación en **su propio** broker MQTT, realizada en su
nombre y por indicación suya.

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

## Informes de diagnóstico que usted nos envía

Hay una única excepción a todo lo anterior, y la decisión es suya cada vez: en
**Ajustes → Registro de eventos** puede **enviarnos** un informe si desea ayuda.
Nunca ocurre por sí solo.

- Usted ve el informe **completo** antes de que salga del dispositivo: nada se
  añade después de esa pantalla.
- Usted decide **en cada ocasión**.
- Lo envía desde **su propia aplicación de correo**. La app no envía nada en
  segundo plano; no existe ningún servidor nuestro al que pudiera enviarlo.
- Contiene: dispositivo y versión del sistema, versión de la app y del núcleo,
  su plan (free/pro) y líneas de registro. **Nunca** fotos, ubicaciones,
  contraseñas, tokens ni credenciales del broker: los patrones correspondientes
  se sustituyen antes del envío.
- Un **comentario** y una **dirección de respuesta** son opcionales. Usamos la
  dirección únicamente para responder a ese informe.

Si prefiere quedarse el informe o dárselo a su propio departamento de TI:
«Compartir …» en la misma pantalla se lo entrega como archivo de texto, sin que
nosotros veamos nada.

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
cifrado. No hay backend de Hecate ni servicios de terceros de análisis,
publicidad o rastreo. La licencia se comprueba sin red. Lo que ocurra con los
datos una vez en su broker lo decide su operador, no Hecate. Un registro de eventos solo llega a
Hecate si usted mismo lo envía desde su programa de correo, después de verlo
completo (véase «Condiciones y privacidad»).

### Almacenamiento y seguridad

Los ajustes, los perfiles, sus capturas, la licencia y el registro de eventos
son archivos en su carpeta de usuario de este ordenador. La contraseña del
broker se guarda en el llavero del sistema operativo — el llavero de macOS, el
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
borrarlo allí por usted.

### Terceros

Las aplicaciones están construidas con bibliotecas Rust de código abierto,
entre ellas rumqttc para la conexión con el broker; la lista completa con sus
licencias está en «Acerca de». No se incluyen bibliotecas de análisis,
publicidad ni rastreo. El único destino de red es el broker que usted
introduce.

### Sus derechos

Como sus datos están en su ordenador y en su broker, puede ejercer directamente
la mayoría de los derechos de privacidad — ver y editar las entradas en la
aplicación, borrarlas del ordenador y gestionar la conservación en su broker
(acceso, rectificación, supresión). Para todo lo demás, diríjase al responsable
indicado abajo. Según dónde resida, también tiene derecho a presentar una
reclamación ante una autoridad de protección de datos.

### Responsable y contacto

Hecate lo desarrolla MMM Software & Consulting. Cuando ejecuta Hecate contra su
propio broker, usted (o su organización) es responsable de los datos que
captura. Preguntas sobre esta política: por correo a info@hecateapps.com.
Última actualización: septiembre de 2026.

<!-- desktop-privacy:end -->

## Menores

Hecate es una utilidad profesional/de campo y no está dirigida a menores.

## Cambios en esta política

Si cambia el tratamiento de datos de la aplicación, esta página y la pantalla
**Ajustes → Privacidad** dentro de la aplicación se actualizarán conjuntamente.
