# Soporte — HuntThatMeter

Ayuda para [HuntThatMeter](../index.md), la app para leer contadores en iPhone y iPad. La
app está en pruebas (TestFlight). ¿Has encontrado un fallo o tienes una pregunta? Así
puedes contactar.

## Contacto

!!! note "Dirección de contacto"
    **Correo:** `kubisch-gemacht3p@icloud.com` (asunto que empiece por «HuntThatMeter»)

Al informar de un problema, lo más rápido es **adjuntar el registro** (ver
[Compartir el registro](#compartir-el-registro)) y añadir una línea sobre lo que hiciste y
lo que esperabas.

## Comentarios desde TestFlight

- En TestFlight, abre HuntThatMeter y toca **Enviar comentarios beta**. Puedes adjuntar una
  captura y escribir unas palabras.
- O haz una captura de pantalla en la app y elige **Compartir comentarios beta** en la vista
  previa.
- Una captura de la pantalla con una línea sobre lo que falla es más exacta que una
  descripción de memoria.

## Compartir el registro

1. Abre **Ajustes** (engranaje) › **Logs**.
2. Toca **Compartir**. Se abre la pantalla del informe.
3. Envía el informe por correo a la dirección de arriba o compártelo de otra forma.

El informe contiene la app, la versión, el dispositivo, el idioma y las líneas del
registro. **No** contiene lecturas, nombres ni credenciales. Solo sale de tu dispositivo si
tú lo envías.

## Preguntas frecuentes

### ¿Está la app en el App Store?
Todavía no. Está en pruebas a través de TestFlight.

### ¿Qué puedo probar?
La primera versión puede crear una casa, añadir contadores con un asistente, imprimir una
etiqueta QR por contador, leer un valor con la cámara o el teclado con una comprobación de
plausibilidad, mostrar el historial con un gráfico, exportar PDF o CSV y enviar
recordatorios. Algunas filas de los Ajustes están en gris a propósito: esas funciones están
previstas y aún no están creadas.

### La cámara leyó un número equivocado.
La lectura con la cámara puede equivocarse con las pantallas, sobre todo con las de siete
segmentos. Siempre ves el valor y lo confirmas antes de guardarlo. Si es incorrecto,
corrígelo con el teclado y, si quieres, envíanos la foto con tus comentarios. Ese es el fin
de la prueba.

### ¿Puedo usar la app sin cámara?
Sí. Escribir el valor siempre funciona, con las mismas comprobaciones que la cámara. Si
rechazas la cámara, la app muestra una frase y un botón para abrir los Ajustes de iOS.

### La app rechaza mi valor.
La app rechaza un valor más bajo que la última lectura y avisa de un cambio fuera de lo
normal o de un cero. Si el contador realmente muestra ese valor, por ejemplo tras una
avería, puedes documentarlo como incidencia.

### Rechacé la ubicación. ¿Funciona la app?
Sí. La lectura se guarda sin posición. La ubicación es opcional y solo se usa mientras usas
la app.

### ¿Cómo abro un contador desde su etiqueta QR?
Escanea la etiqueta impresa con la cámara de la app o con el escáner del sistema. La app se
abre en la lectura de ese contador. Por ahora las etiquetas se abren con el esquema de
enlace propio de la app.

### ¿Dónde están mis datos? ¿Hay copia de seguridad?
Solo en tu dispositivo, en el almacenamiento propio de la app. No hay cuenta ni copia en un
servidor, así que **al borrar la app se borran los datos**. La sincronización con iCloud
está prevista, aún no creada. Exporta un PDF o CSV si quieres una copia.

### ¿Necesita la app internet?
No, salvo para el fondo del mapa donde eliges un lugar, que carga Apple Maps. Ver la
[política de privacidad](../privacy/index.md).

### ¿Puedo cambiar el idioma?
Sí: Ajustes › Idioma. Inglés, alemán, español y francés.

## Límites conocidos

- La lectura con la cámara aún no se ha medido en muchas pantallas reales. Las pantallas de
  siete segmentos pueden leerse mal, por eso siempre es la persona quien confirma el valor.
- Escribir el valor siempre funciona.
- Los datos solo están en el dispositivo. Al borrar la app se borran.
- La sincronización con iCloud, viviendas y costes, lectura por enlace, roles y contadores
  por radio están previstos y no están en esta versión.

---

Ver también la [política de privacidad](../privacy/index.md).
