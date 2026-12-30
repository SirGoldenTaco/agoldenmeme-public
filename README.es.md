<!-- source-sha256: c1add89e77b8ad08a844bc9ac0256113990db242ca3660656a09ca005f8ba61f -->
> Esta página se tradujo automáticamente y puede contener errores. La página en inglés es la referencia: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenMeme" width="100%"></p>

# aGoldenMeme

Crea memes en Windows, Linux y Android, con el estilo del generador de imgflip.

Libre y de código abierto. Las descargas se generan a partir del código de este repositorio por GitHub, y puedes verificarlo tú mismo (ver [Verificarlo tú mismo](#checking-it-yourself)).

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Todos excepto el inglés fueron traducidos con un modelo de IA local y luego
revisados: algunas líneas pueden permanecer en inglés o leerse un poco rígidas. Se aceptan correcciones (abrir un issue).

La app se abre en el idioma de tu dispositivo si lo tiene, en inglés en caso contrario. **Ajustes → Idioma** lo cambia en cualquier momento: un menú que puedes plegar, con una caja de búsqueda, cada idioma escrito con su propio nombre. Todo el texto está en la propia app (`web/lang/`): nada se traduce en línea y nada se descarga.

## Agradecimientos especiales

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cerebro humano, pruebas e ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerebro humano, pruebas e ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerebro humano, pruebas e ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerebro humano, pruebas e ideas

## Vista previa

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-editor-dark.png"><img src="docs/screenshots/meme-editor-dark.png" width="420" alt="El editor"></a><br><b>El editor</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-editor-light.png"><img src="docs/screenshots/meme-editor-light.png" width="420" alt="Tema claro"></a><br><b>Tema claro</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-settings-dark.png"><img src="docs/screenshots/meme-settings-dark.png" width="420" alt="Ajustes (cualquier opción)"></a><br><b>Ajustes (cualquier opción)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-phone-amoled.png"><img src="docs/screenshots/meme-phone-amoled.png" width="220" alt="En Android (AMOLED)"></a><br><b>En Android (AMOLED)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-gif-dark.png"><img src="docs/screenshots/meme-gif-dark.png" width="420" alt="Memes animados (GIF)"></a><br><b>Memes animados (GIF)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-lists-dark.png"><img src="docs/screenshots/meme-lists-dark.png" width="420" alt="Listas"></a><br><b>Listas</b></td></tr>
</table>

<sub>Las capturas de pantalla son la propia interfaz de la aplicación creada a partir de este código (la pequeña etiqueta *Web* / *Android* junto a su nombre es el modo de vista previa en el que se tomaron). Se muestra un lienzo en blanco en lugar de una plantilla popular, porque esas imágenes pertenecen a otras personas.</sub>

## Primer inicio

La primera vez que lo abras (y una vez después de una actualización), una breve **Configuración inicial** recorre cada ajuste: un camino de pasos por los que puedes saltar, con los ajustes de cada paso como tarjetas grandes que muestran lo que cambiaste y **Deshacer**, con Atrás y Siguiente siempre a la vista. Nada cambia a menos que lo cambies; **Omitir la configuración inicial** deja todo como está, y Ajustes → Configuración inicial → **Ejecutar la configuración inicial de nuevo** la muestra de nuevo. **Preguntar antes de salir** (Ajustes, desactivado) hace que la X y Salir pregunten primero.

## Qué hace

- **Empieza desde cualquier cosa:** una plantilla popular (o 🎲 Aleatorio; las plantillas populares provienen de imgflip.com y están desactivadas hasta que actives *Mostrar las plantillas populares*), tu propia imagen, una imagen pegada o compartida, un lienzo en blanco (cuadrado, ancho, alto o historia, blanco o negro) o un **Collage**. Guarda cualquier imagen como una de tus **Mis plantillas**; ★ favoritos.
- **Encuentra plantillas:** busca por nombre, o describe el meme y **✨ Preguntar a la IA** (opcional, con la IA que elijas en Ajustes → IA/Internet).
- **La IA y el Internet permanecen apagados hasta que los quieras.** Ajustes → **IA/Internet**: **Quién responde ✨** comienza en **Apagado** (no hay botón ✨ en ninguna parte, nada se envía nunca a una IA) y **Internet** comienza apagado (mientras está apagado, las plantillas populares, la búsqueda en imgflip y las plantillas relacionadas, 🔍 Copia más nítida y la primera descarga del borrador y el eliminador de fondo no salen a internet, y la app explica por qué; las comprobaciones de actualización tienen sus propios interruptores). Opciones de IA: **Claude** (tu propia clave), **OpenRouter** (tu propia clave), **Otro servicio** (una dirección y clave compatibles con OpenAI que escribes) o **En este PC (Ollama)**, donde nada sale de tu ordenador. Marca varias y cada ✨ pregunta cuál responde.
- **Cuadros de texto:** arrastra para mover, arrastra una esquina o lado para redimensionar, el control redondo para girar; el texto se reduce para ajustarse. Por cuadro: fuente, color, contorno, TODO EN MAYÚSCULAS, sombra, alineación, transparencia.
- **Más herramientas:** **+ Imagen**, **Dibujar**, **Espacio** (una franja vacía alrededor de la imagen), **Girar** y espejo, **✂ Recortar** (arrastra un marco, o elige Libre, 1:1, 4:3, 16:9 o 9:16; **Recortar bordes planos** recorta los márgenes vacíos), deshacer / rehacer, zoom.
- **Memes animados:** un GIF (también WebP y PNG animados) sigue moviéndose en el editor, como imagen principal o añadido encima. **GIF** tiene reproducir, principio y fin, velocidad, tamaño (**Menos de 10 MB** cabe en Discord) y **Convertir en imagen fija**; un texto puede verse solo en una parte. **Guardar GIF** crea el archivo en tu dispositivo. **Copiar** lo pone en el portapapeles, listo para pegarlo en un chat (Windows; Linux necesita `wl-clipboard` o `xclip`).
- **✂️ Borrar y recortar:** elimina el fondo o borra cosas, con dos pequeños modelos de IA abiertos que se ejecutan **en tu dispositivo**. La primera vez, la app pregunta antes de descargarlos (ver *Qué envía*); **Cancelar** no descarga nada.
- **🔍 Copia más nítida:** encuentra la copia más grande y nítida de tu imagen en la web, a través de los motores de búsqueda inversa de imágenes que elijas. Ninguno está marcado hasta que los elijas (ver *Qué envía*). Si un motor rechaza la búsqueda, pide una verificación de robot o no se puede alcanzar, la app lo indica (por ejemplo *"TinEye rechazó la búsqueda (error 405)"*), nunca "nada encontrado".
- **Listas:** convierte una lista en una imagen pequeña y nítida para un chat. Escribe las líneas o usa **Pegar…** (un nombre por línea, o un mensaje entero: se leen el título, los encabezados, los nombres, el texto pequeño, las cantidades, el orden y la nota). Las secciones van una debajo de otra o una al lado de otra, cada una con su propia marca y color. Elige la disposición (una línea, dos líneas, tarjetas, etiquetas, solo nombres), de 1 a 4 columnas, la fuente, los colores y el marco, o pulsa **🎲 Sorpréndeme** para uno de los 100 diseños ya hechos (sin IA, nada en línea). **Copiar imagen**, **Guardar** o **Copiar como texto**; **Deshacer** también recupera una lista eliminada, y **Conservar este estilo** guarda un estilo para la próxima lista. Con una IA elegida, **✨ Crear un estilo** y **✨ Sorpresa de la IA** diseñan uno para ti. **+ Línea**, **+ Sublínea** y **+ Sección** la construyen a mano, ⋮⋮ arrastra cualquier cosa a otro lugar y **Longitud de línea** dice cuándo salta una línea.
- **Salida:** **⧉ Nueva versión**, **Guardar** (PNG, JPG o GIF), **Copiar** (Windows y Linux), **Compartir** (Android).
- **Borradores:** se conserva cada cambio, por lo que un meme inacabado vuelve después de cerrar. Los memes guardados permanecen en **Mis memes** (en un ordenador: una tabla con una vista previa grande), listos para cambiar de nuevo. Pulsa una vista previa de imagen para verla más grande.
- **Abrir una imagen desde fuera:** abre una imagen con aGoldenMeme (o suéltala sobre el .exe), incluso mientras la app ya está abierta.
- **En un ordenador:** plantillas a la izquierda, el meme en el centro, los cuadros de texto a la derecha. Las pestañas están en la fila superior, con Ajustes y Buscar actualizaciones a la derecha; con texto grande, la fila superior permanece en una sola fila (los elementos propios de la app se acortan primero, luego Buscar actualizaciones y Ajustes se convierten en iconos).
- **Ajustes:** en una ventana ancha, cada grupo es una tarjeta, en 2 o 3 columnas, con una búsqueda en la parte superior (también encuentra coincidencias cercanas), y Actualizaciones y la Zona de peligro en la parte inferior. **Dónde está la app** muestra el .exe (AppImage) con **Mostrar** y **Mover…** (Iniciar con Windows y los accesos directos lo siguen).
- **Copia de seguridad (opcional, apagada):** el icono de guardar junto a Ajustes. Una copia de los ajustes de la app (tus claves solo en una copia bloqueada con contraseña) va a los lugares que elijas: **una carpeta** (las carpetas de OneDrive, Google Drive o Dropbox también funcionan), **una memoria USB** (copiada cuando se conecta) o **WebDAV / Nextcloud** (solo mientras Internet está encendido), cada cambio, una vez al día o solo cuando presiones. **Bloquear con contraseña** cifra la copia (AES-256-GCM, clave desde tu contraseña con scrypt); **Comparar** muestra qué difiere, y traer una copia de vuelta solo escribe los nombres de configuración propios de la app. En Android: una carpeta que elijas o WebDAV / Nextcloud, y cada copia se guarda también dentro de la app.
- **Registros:** la app mantiene una lista corta de sus propios errores solo en este ordenador (`Settings\logs\errors.txt`, como máximo 512 KB, se conserva un archivo anterior; Reiniciar lo vacía). Nada se envía. **Exportar mis registros** guarda una copia con los detalles personales eliminados primero (tu nombre de usuario, el nombre de este ordenador, tu carpeta de inicio, direcciones de correo electrónico e internet, claves) y la muestra antes de guardarla.
- **Pantallas táctiles:** desliza a la izquierda o a la derecha para cambiar de pestañas (en Android también a lo largo de la barra de pestañas en la parte inferior).
- **Actualizaciones:** *Buscar actualizaciones* (Android: desliza hacia abajo); se instala solo cuando presionas Actualizar. *Buscar actualizaciones al abrir la app* es opcional. *Instalar de inmediato cuando presione Buscar actualizaciones* (Ajustes → Actualizaciones, apagado) instala una versión que una comprobación que iniciaste encuentre.
- **Tu apariencia:** temas Claro, Oscuro y AMOLED, tamaño de texto, movimiento, opciones de bandeja e *Iniciar con Windows* (Linux: *Iniciar cuando me conecto*), todo apagado. En Linux, el icono de bandeja necesita soporte de AppIndicator (en GNOME, una extensión).

**Todo empieza apagado.** Cada interruptor en Ajustes está apagado la primera vez que lo abres, y la app no se conecta a internet hasta que presiones algo. El tema sigue la configuración de claro / oscuro de tu dispositivo hasta que elijas uno.
Los estilos de cuadro de texto (TODO EN MAYÚSCULAS, contorno, sombra), Guardar como JPG, Memes pequeños más nítidos, las sugerencias de plantillas y el enlace "Hecho con" también empiezan apagados. **Ajustes → IA/Internet:** **Internet** empieza apagado y **Quién responde ✨** empieza en **Apagado**. **Copia de seguridad** está apagado. Los registros se guardan solo en esta computadora.

## Descargar y ejecutar

### Windows 10 / 11 (64-bit)
1. Descarga **`aGoldenMeme.exe`** desde la [última versión](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Ejecútalo. No hay nada que instalar.
3. El archivo no tiene firma digital (eso cuesta dinero cada año), por lo que Windows puede mostrar *"Windows ha protegido tu PC"*: haz clic en **Más información → Ejecutar de todos modos**. Para asegurarte de que el archivo se ha generado realmente a partir de este código, consulta [Verificarlo tú mismo](#checking-it-yourself).

### Linux (64-bit)
1. Descarga **`aGoldenMeme.AppImage`** desde la [última versión](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Hazlo ejecutable: clic derecho → Propiedades → *Permitir ejecutar archivo como programa*, o `chmod +x aGoldenMeme.AppImage`.
3. Ábrelo. No hay nada que instalar, no se necesitan permisos de administrador. Si no se abre, inícialo desde una terminal para ver por qué; algunos sistemas necesitan FUSE 2 para AppImages (Ubuntu 24.04 o más reciente: `sudo apt install libfuse2t64`).

### Android 10 o más reciente
1. Descarga **`aGoldenMeme.apk`** desde la [última versión](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) en tu teléfono.
2. Ábrelo y permite que tu navegador instale aplicaciones cuando Android lo solicite.
3. Instala. Las actualizaciones provienen únicamente de este repositorio.

O instálalo desde [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), que instala y actualiza cada aplicación de aGolden.

El .exe y el AppImage se ejecutan desde cualquier carpeta donde los coloques, y puedes moverlos en cualquier momento: lo que la aplicación conserva está en
su propia carpeta (ver [Dónde guarda las cosas](#where-it-keeps-things)), nunca junto a ella.

## Dónde guarda las cosas

- **Windows:** todo lo que guarda la aplicación está en una sola carpeta de tu propia cuenta de Windows, `C:\Users\<you>\aGolden\aGoldenMeme`:
  `Settings` (borradores, Mis memes, Mis plantillas, favoritos, sus ajustes, los modelos de IA una vez descargados, tus claves de IA si añades alguna, `logs` con la lista de errores propia de la aplicación), `Files` (tus memes guardados, a menos que elijas otra carpeta) y, si la aplicación necesita un programa auxiliar, `bin` (verificado contra su
  SHA-256 antes de cada inicio; nada se ejecuta desde una carpeta temporal). Solo tu cuenta puede abrirla, por lo que cada cuenta
  en un PC compartido tiene la suya.
- **Linux:** lo mismo, en `~/aGolden/aGoldenMeme`.
- **Android:** los ajustes y las claves permanecen dentro de la aplicación; los archivos que guardas van a `Documents/aGoldenApps/aGoldenMeme` (las carpetas anteriores se mueven allí una vez; un archivo que Android no le permite mover se queda donde está).
- **El .exe (o AppImage) puede estar en cualquier carpeta** y puedes moverlo cuando quieras: nada depende de dónde esté. Nunca
  se mueve por sí solo.
- **Si vienes de una versión anterior:** sus ajustes se mueven aquí una vez desde `%APPDATA%\aGoldenMeme` (Linux `~/.config/aGoldenMeme`);
  la carpeta antigua se elimina solo después de que se verifique la copia. Una carpeta de archivos que una versión anterior usaba y que aún contiene
  archivos sigue usándose (nada se mueve por sí solo).
- **Las claves y contraseñas (tus claves de IA, y las contraseñas de WebDAV y Backup) se guardan cifradas:** en Windows con la protección propia de Windows para tu cuenta (DPAPI), en Linux en el
  almacén de claves del sistema (sin almacén de claves: solo mientras la aplicación está en ejecución, por lo que la vuelves a introducir la próxima vez), en Android en el Android Keystore.
  Una que una versión anterior guardaba en texto plano se cifra la primera vez que se lee.

**Ajustes → Guardando → Cambiar…** elige otra carpeta; **Usar la predeterminada** vuelve atrás. Cuando lo cambies, la aplicación pregunta si se debe mover lo que ya está guardado: nada se mueve desde una carpeta que elegiste (solo desde su propia carpeta Files); cualquier otra cosa en esa carpeta se queda, y si no hay nada propio, no se pregunta nada. Ajustes → **Dónde está la aplicación** muestra dónde está la propia aplicación, con **Mostrar** y **Mover…**.

## En qué interviene en tu PC

### Windows
| | |
|---|---|
| **Lee** | Las imágenes que abres, pegas o sueltas. |
| **Notas de aGoldenHub** | Mientras la aplicación se ejecuta, busca aproximadamente dos veces por segundo dos pequeños archivos de notas en su propia carpeta `Settings`: `quit.txt`, dejado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de actualizar, desinstalar o cerrar la aplicación, o por una segunda copia de esta aplicación cuando eliges su **Forzar cierre** (la copia abierta entonces se cierra de la forma normal), y `raise.txt`, dejado por aGoldenHub cuando haces clic en la aplicación allí mientras ya está abierta (sale al frente). La aplicación elimina la nota y no lee nada de ella; también elimina una nota residual al iniciar. Nada se envía a internet. |
| **Escribe** | `C:\Users\<you>\aGolden\aGoldenMeme\Files` (memes guardados) y `C:\Users\<you>\aGolden\aGoldenMeme\Settings` (borradores, Mis memes, Mis plantillas, favoritos, Ajustes, los modelos de IA una vez descargados, tus claves de IA si agregas alguna, cifradas, y `logs`: la lista de errores propia de la aplicación). |
| **Cambios en Windows** | Solo si activas *Iniciar con Windows*: una entrada en la lista de inicio de tu usuario (Administrador de tareas → Aplicaciones de inicio), eliminada cuando lo desactivas. |
| **Permisos de administrador** | Nunca se solicitan. |

### Linux
| | |
|---|---|
| **Reads** | Las imágenes que abras, pegues o sueltes. |
| **Writes** | `~/aGolden/aGoldenMeme/Settings` (borradores, Mis memes, Mis plantillas, favoritos, ajustes, los modelos de IA una vez descargados, tus claves de IA si añades alguna, cifradas, y `logs`: la lista de errores propia de la app), y `~/aGolden/aGoldenMeme/Files` (memes guardados). Mientras se instala una actualización que hayas elegido: el nuevo `.AppImage` se descarga junto al que estás ejecutando y se renombra sobre él. |
| **Changes to your system** | Solo si activas *Start when I sign in*: un archivo en `~/.config/autostart`, que se elimina cuando lo desactivas. |
| **Administrator rights** | Nunca se solicitan. |

### Android
| | |
|---|---|
| **Lee** | Las imágenes que abras, pegues o compartas con la aplicación. |
| **Escribe** | `Documents/aGoldenApps/aGoldenMeme` (memes guardados) y su propio almacenamiento privado. Solo con la Copia de seguridad activada: copias de sus ajustes en la carpeta que elijas. |
| **Permisos** | Internet; instalar sus propias actualizaciones (Android lo solicitará). |

## Lo que envía por internet

**Por sí solo:** nada. Solo busca actualizaciones cuando pulsas *Buscar actualizaciones* (en Windows y Linux; o al deslizar hacia abajo en Android), o cada vez que se abre si activas *Buscar actualizaciones al abrir la app*. Nunca se instala por sí solo: pulsas *Actualizar*, a menos que actives *Instalar de inmediato al pulsar Buscar actualizaciones* (en cuyo caso, una comprobación que inicies instala lo que encuentre).

- **En Windows,** el corrector ortográfico integrado está desactivado, por lo que no se descarga ningún diccionario de ortografía al abrir la app.

Todo lo demás solo ocurre cuando usas la función:

- **Plantillas (apagado hasta que las actives):** `api.imgflip.com`, `i.imgflip.com`, `imgflip.com`: la lista popular y las imágenes con *Mostrar las plantillas populares*, y las plantillas relacionadas en el editor con *Mostrar plantillas relacionadas en el editor*. No se envía nada tuyo.
- **La IA que elijas** (Ajustes → IA/Internet, empieza en Apagado), solo para **✨ Preguntar a la IA**, "Más como esto" y *Usar IA para "Más como esto" y plantillas relacionadas*: lo que escribiste y copias pequeñas de las imágenes de las plantillas, con tu clave. **Claude:** `api.anthropic.com`; **OpenRouter:** `openrouter.ai`; **Otro servicio:** la dirección que escribiste; **En este PC (Ollama):** `127.0.0.1:11434`, que nunca sale de tu ordenador. En **Listas**, ✨ Crear un estilo y ✨ Sorpresa de la IA envían el estilo que describes, el que la lista tiene ahora, cuántas líneas tiene y lo largos que son los textos; nunca los nombres, los textos pequeños ni el título.
- **WebDAV / Nextcloud**, solo si activaste la copia de seguridad con un lugar WebDAV y el Internet está encendido: la copia de seguridad, a la dirección que escribiste.
- **✂️ Borrar y recortar:** la primera vez, la app pregunta *"Esto descarga unos 72 MB una vez, desde huggingface.co. ¿Continuar?"*. Solo después de **Descargar** obtiene el eliminador de fondo *briaai/RMBG-1.4* (unos 44 MB) y el borrador *MI-GAN* (unos 28 MB) desde `huggingface.co` (servido desde su host de archivos `us.aws.cdn.hf.co`), los conserva y nunca vuelve a preguntar. **Cancelar** no descarga nada. El propio motor de IA (ONNX Runtime Web) está integrado en la app. Tus imágenes se quedan en tu dispositivo.
- **🔍 Copia más nítida:** solo cuando la presionas: **tu imagen** (una copia de hasta 1400 px) va solo a los motores de búsqueda que marcaste en Ajustes (Yandex, Google Lens, Bing, TinEye (a través de su dirección de resultados, `tineye.com/api/v1/result_json/`), SauceNAO, IQDB; ninguno está marcado al principio). Las páginas e imágenes que encuentran se abren y descargan después para compararlas con las tuyas.
- **Un GIF de una página web:** si pegas o sueltas uno copiado en un navegador, o un enlace, y Internet está activado, la imagen se obtiene de la dirección de esa página. No se envía nada tuyo.
- **Comprobaciones de actualización:** `github.com`: donde apunta la dirección de "última versión" de este repositorio (que es la versión más reciente), y el enlace de descarga directa del archivo cuando presionas Actualizar. GitHub no cuenta ninguno de los dos contra su límite horario; si alguna vez dice "demasiadas", la app te indica la hora para reintentar.

- **La tarjeta y la barra de aGoldenHub** (Ajustes → aGoldenHub): la tarjeta muestra una de las otras apps públicas de aGolden, con un enlace a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar la barra de aGoldenHub en la parte inferior de la app** (apagada al principio) añade una barra que recorre las apps. Ambas son
  enlaces simples: no se carga ni se envía nada hasta que hagas clic en uno.

Esta es la lista completa de direcciones en el código. No hay cuenta, no hay anuncios, no hay analítica y no hay servidor de registros. Una clave de IA, si la agregas, permanece en tu dispositivo y solo se envía a la IA a la que pertenece.

## Ventanas emergentes y ventanas de comandos

Every question and message is the app's own pop-up, in its own look. A command window shows only in two cases, and an in-app pop-up says so first, with what it does: while an update installs (**Update to v…**, **Force update**, or **Install right away when I press Check for updates**: Windows' own command prompt waits for the app to close, puts the new version in place of the old .exe, opens the app again and closes itself), and for **Reset the app** / **Uninstall** in the Danger zone (it finishes the job once the app has closed).

**Forzar cierre** (se ofrece al abrir una segunda copia cuando ya hay una abierta): si la copia abierta se ejecuta como administrador y Windows se niega a cerrarla, una ventana emergente lo indica y pregunta primero. Solo después de **Sí** la aplicación inicia Windows PowerShell una vez, sin ventana, para pedir a Windows permisos de administrador (Windows muestra su propia pregunta) y cerrar esa copia; no se ejecuta nada más. **No** deja todo como está.

The **Quit …?** question (shown when **Ask before quitting** is on) has a **Don't ask again** box: ticking it and pressing **Quit** turns **Ask before quitting** off, and Ajustes turns it back on. No other pop-up has such a box; the Danger zone and anything that moves or deletes files ask every time.

## Compruébalo tú mismo

- **El código:** todo lo que ejecuta la app está en este repositorio (`desktop/` y `web/` para Windows y Linux, `android/` para Android).
- **Compilado por GitHub:** cada versión se genera mediante GitHub Actions a partir de este código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), en las propias máquinas de GitHub; nada se sube manualmente. Cada versión indica el commit y enlaza a la compilación exacta.
- **Atestaciones firmadas:** GitHub firma un registro de qué compilación generó cada archivo. Con la [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenMeme.exe -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.apk -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.AppImage -R SirGoldenTaco/agoldenmeme-public
  ```

- **SHA-256 y VirusTotal:** cada versión lista el SHA-256 de cada archivo y enlaza su análisis de VirusTotal (aproximadamente 70 motores antivirus).
- **Sin servidor de registros:** la aplicación no tiene ninguna dirección a la que enviar registros o informes.
- **La clave de firma de Android** pertenece únicamente a las ediciones públicas de aGolden; su certificado no nombra a ninguna persona (`CN=aGolden public edition`).
- **Compílalo tú mismo:** haz un fork del repositorio y ejecuta el flujo de trabajo *Build apps*, o en tu PC:

  Windows (Node.js 22):

  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

  Linux (Node.js 22):

  ```
  cd desktop
  cp -r ../web web
  npm install
  npm run dist:linux
  ```

  Android (JDK 17, Android SDK, Gradle 8.9):

  ```
  cd android
  gradle :app:assembleRelease
  ```

## Eliminarlo

> ⚠️ **Reset the app** y **Uninstall** no se pueden deshacer: eliminan tus borradores, **Mis memes**, **Mis plantillas**, los favoritos, los modelos de IA descargados y sus ajustes, junto con tus claves de IA y su registro de errores. **Los archivos que guardaste permanecen** a menos que marques la casilla de abajo, y también lo hacen las copias de Backup (`Backups`, y los lugares que elegiste): elimínalos tú mismo si quieres que desaparezcan.

**Desde la app:** Ajustes → **Danger zone** (rojo oscuro, plegado hasta que lo abras). Presiona un botón 3 veces, luego la app
pregunta una vez más y muestra exactamente qué se va y qué se queda; no pasa nada a menos que digas Sí.

- **Reset the app** vacía su carpeta `Settings` y la abre de nuevo.
- **Uninstall** elimina sus carpetas `Settings` y `bin`, sus accesos directos y el inicio con Windows (Linux: al iniciar sesión), luego te indica
  dónde está el .exe (se elimina también solo cuando está dentro de la carpeta de la app; de lo contrario, elimínalo tú mismo).
  **Los memes que guardaste permanecen**, a menos que marques **Also delete my saved files (N files, X MB)** (desmarcado al principio). Una carpeta que
  elegiste tú mismo siempre permanece. La carpeta de la app se elimina solo si no queda nada en ella.

**Manualmente:**

**Windows:** Ciérrala (también desde la bandeja) y elimina `aGoldenMeme.exe` donde lo hayas puesto, luego `C:\Users\<you>\aGolden\aGoldenMeme`
(su carpeta `Files` contiene lo que guardaste: consérvala si la quieres). Si activaste *Start with Windows*, desactívalo primero.

**Linux:** Ciérrala (también desde la bandeja) y elimina `aGoldenMeme.AppImage`, luego `~/aGolden/aGoldenMeme`. Si activaste *Start when I sign in*,
desactívalo primero (o elimina su archivo en `~/.config/autostart`). Una clave guardada en tu anillo de claves del sistema permanece allí hasta que la elimines
con la app de anillo de claves de tu escritorio.

**Android:** Ajustes → Danger zone → **Uninstall** (con la misma casilla: cuando está marcada, tus archivos guardados en
`Documents/aGoldenApps/aGoldenMeme` se eliminan de inmediato, incluso si luego cancelas la desinstalación propia de Android), o desinstálala
como cualquier app (mantén pulsado su icono → Uninstall): sus ajustes y claves se van con ella; los archivos que guardaste en
`Documents/aGoldenApps/aGoldenMeme` permanecen.

## Notas

- Windows 10 / 11 (64 bits), Linux (64 bits) y Android 10 o más reciente.
- Las plantillas populares son fotos de otras personas, mostradas desde imgflip.com; respeta sus derechos al compartirlas.
- Las fuentes en `web/fonts` son fuentes abiertas (Licencia de Fuente Abierta SIL, ver `web/fonts/LICENSES.txt`).
- El motor de IA en `web/ort` es ONNX Runtime Web (licencia MIT, ver [ONNXRUNTIME-LICENSE.txt](ONNXRUNTIME-LICENSE.txt)).
- Un proyecto de aficionado, proporcionado tal cual, sin garantía.
- ¿Encontraste un error? [Abre un problema](../../issues/new/choose) (no incluyas detalles personales). ¿Un problema de seguridad? Consulta [SECURITY.md](.github/SECURITY.md). En la app: **Ajustes → Proponer una idea o informar de un error** (abre esta página; la app no envía nada).

## Qué cambió

Consulta [CHANGELOG.md](CHANGELOG.md). Cada versión también enumera los archivos modificados desde la anterior, con un enlace a la comparación línea por línea.

## Licencia

[MIT](LICENSE).

## Acerca de

Crea memes en Windows, Linux y Android, con el estilo del generador de imgflip: plantillas, texto, imágenes, dibujo. Sin cuenta, sin seguimiento.
