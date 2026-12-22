# Política de privacidad — Hecate Viewer (Apple TV y Android)

**Fecha de entrada en vigor:** 2026-06-18
**Desarrollador:** Matthias Morath

*Esta página cubre Hecate Viewer en Apple TV y en Android. Las secciones hasta «Sus opciones» describen Apple TV; lo que cambia en Android está en [Android (Google Play)](#android-google-play).*

La aplicación de Hecate para Apple TV es un **visor de solo lectura**. Se
conecta a un broker MQTT que usted configura y **muestra** los activos
publicados en él. Es un suscriptor, no un sensor.

## Qué recopilamos

**Nada.** El visor:

- no tiene **cámara** y no captura imágenes;
- no solicita **ubicación** y no registra datos GPS;
- no tiene **cuentas de usuario** y no pide información personal;
- no ejecuta **ninguna analítica, publicidad ni rastreo de terceros** de
  ningún tipo.

No existe **ningún backend alojado operado por el desarrollador**. El
desarrollador no recibe ninguno de sus datos.

## Qué muestra

La aplicación se **suscribe** al broker que usted le indica y muestra los
datos de activos que recibe — los objetos, su estado y cualquier información
de ubicación o de perfil que el broker ya contiene. Esos datos se crean en
otro lugar (con la aplicación de captura) y se rigen por completo por **su**
broker y sus permisos. El visor ni los crea ni los almacena de forma
persistente; presenta el flujo en vivo mientras está en ejecución.

## Adónde van los datos

A ningún sitio nuevo. El visor solo **lee** de su broker. Nunca publica, nunca
escribe y nunca transmite datos al desarrollador ni a terceros.

## Almacenamiento y seguridad

- La aplicación conserva en el dispositivo únicamente los **ajustes de
  conexión al broker** que usted introduce, para poder reconectarse. Cualquier
  contraseña se guarda en el llavero (Keychain) de la plataforma, nunca en
  texto plano y nunca se escribe en los registros.
- Las conexiones con el broker pueden usar **TLS** (`mqtts`), de modo que los
  datos en tránsito van cifrados.

## Sus opciones

Como el visor no recopila nada, no hay nada de lo que desistir, que exportar o
que eliminar más allá de los ajustes de conexión al broker, que usted puede
cambiar o eliminar en el dispositivo en cualquier momento. Los datos de
activos mostrados se rigen por las reglas de retención y de acceso de *su*
broker.

## Android (Google Play)

Hecate Viewer para Android es gratuito en **Google Play**. Como arriba, solo lee
de su broker y no publica nada allí. No hay suscripción, ni servidor de
licencias, ni cuenta. A diferencia de Apple TV:

- **Su ubicación (opcional):** si lo permite, el mapa muestra su posición como
  un punto («usted está aquí»). La ubicación se queda en el dispositivo y no se
  envía a ningún sitio, ni al broker ni a nosotros. Sin permiso, el Viewer
  funciona por completo.
- **Cámara (opcional):** solo para escanear un código QR (p. ej. configuración o
  un Apple TV). Las imágenes se decodifican en el dispositivo y nunca se guardan
  ni se envían.
- **Enviar a un Apple TV (opcional):** si lo elige, la configuración del broker,
  contraseña incluida, se envía **una sola vez**, cifrada (ChaCha20-Poly1305),
  por su **red local** directamente al Apple TV cuyo código QR escaneó, ni por
  Internet ni a través de nosotros.
- **Almacenamiento:** el Viewer mantiene los assets recibidos solo en memoria.
  La contraseña del broker está cifrada con una clave no exportable en el
  **Android Keystore**; la copia de seguridad automática de Android está
  desactivada para la app.

### El mapa

El mapa en vivo muestra los assets con ubicación sobre teselas vectoriales de **OpenFreeMap**, operado por Hyperknot
Software Kft. (Hungría, UE); Cloudflare puede servir de CDN. Cada solicitud de
tesela indica al servicio de mapas el área mostrada y, con ella, aproximadamente
dónde están los assets mostrados y, si el mapa la muestra, su propia ubicación, además de, como toda solicitud en la red, su dirección IP. No se envían
datos de assets ni ningún identificador nuestro. Según OpenFreeMap, las
direcciones IP no se registran, salvo temporalmente, hasta 30 días, en
incidentes de seguridad. El mapa lo dibuja la biblioteca de código abierto
MapLibre Native, sin telemetría.

## Menores

Hecate es una utilidad profesional/de campo y no está dirigida a menores.

## Cambios en esta política

Si cambia el tratamiento de datos de la aplicación, esta página se
actualizará.
