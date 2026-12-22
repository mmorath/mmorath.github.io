# Política de privacidad — Hecate Admin

**Fecha de entrada en vigor:** 2026-06-18
**Desarrollador:** Matthias Morath

Hecate Admin es una **herramienta de redacción**. Se utiliza para crear y
publicar los **perfiles** que configuran la aplicación de captura y para
establecer la conexión con su broker MQTT. No es una aplicación de
recopilación de datos.

## Qué recopilamos

**Ni telemetría ni datos personales.** La aplicación de administración:

- no solicita **ubicación** y no tiene **cámara**;
- no ejecuta **ninguna analítica, publicidad ni rastreo de terceros**;
- no envía **nada** al desarrollador — no existe **ningún backend alojado**.

## Qué maneja

- **Los perfiles que usted redacta.** Un perfil describe los campos y los
  pasos de un flujo de captura. Los perfiles son **configuración, no datos
  personales**, y **no deben contener secretos** — son ampliamente legibles
  por los dispositivos que se suscriben a ellos.
- **Las credenciales del broker.** Para publicar perfiles, la aplicación se
  conecta a **su** broker MQTT con credenciales de administrador. La
  contraseña se guarda en el **llavero (Keychain)** de la plataforma — nunca
  en texto plano, nunca se escribe en un perfil, en un QR de aprovisionamiento
  ni en un registro, y nunca se transmite a ningún sitio salvo para
  autenticarse ante su broker.

## Adónde van los datos

El único destino de red es el **broker MQTT que usted configura**. La
aplicación de administración publica allí los perfiles (como mensajes
retenidos, *retained*) por indicación suya. No transmite nada al desarrollador
ni a terceros, y no hay publicidad, elaboración de perfiles ni rastreo entre
aplicaciones.

## Almacenamiento y seguridad

- Los perfiles y los ajustes de conexión se almacenan **en su dispositivo**.
- La **contraseña del broker se guarda en el llavero (Keychain)**.
- Las conexiones con el broker pueden usar **TLS** (`mqtts`), de modo que los
  datos en tránsito van cifrados.

## Sus opciones

- **Credenciales:** se almacenan solo en el dispositivo; elimínelas en
  cualquier momento.
- **Perfiles:** usted los redacta, los publica y los retira; retirar un perfil
  borra su mensaje retenido en su broker.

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

Hecate Admin para Android está disponible en **Google Play**. Todo lo anterior
se aplica también allí, con estas diferencias:

- **Cámara (opcional):** solo mientras el escáner está abierto, para leer un
  código QR de configuración o de perfil, o un código de ejemplo. Las imágenes
  se decodifican en el dispositivo y nunca se guardan ni se envían. Una imagen
  de la galería se elige con el selector de fotos del sistema, que no necesita
  permiso.
- **Sin ubicación:** la app no pide su ubicación.
- **Contraseña del broker:** cifrada con una clave no exportable en el
  **Android Keystore**, nunca en texto plano. La copia de seguridad automática
  de Android (Google Drive, transferencia entre dispositivos) está desactivada
  para la app.
- **Destinos de red:** su broker, Google Play para la suscripción y, si su
  empresa lo opera, su servidor de licencias. Admin no tiene mapa.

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

Los perfiles que usted redacta y las configuraciones de broker que crea. El
Admin no captura activos, no lee ninguna ubicación y no recopila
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

Hecate es una utilidad profesional y no está dirigida a menores.

## Cambios en esta política

Si cambia el tratamiento de datos de la aplicación, esta página y la pantalla
de privacidad dentro de la aplicación se actualizarán conjuntamente.
