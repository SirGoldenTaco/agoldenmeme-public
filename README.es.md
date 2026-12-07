<!-- source-sha256: b27367153dd1f5dca47d83ebcba23bef2948785e5b0d5a867fd521d37c8d4fdc -->
> Esta página se tradujo automáticamente y puede contener errores. La página en inglés es la referencia: [README.md](README.md).

# aGoldenMeme

Crea memes en Windows, Linux y Android, al estilo del generador de imgflip.

Gratuito y de código abierto. Las descargas se construyen a partir del código de este repositorio por GitHub, y puedes verificarlo tú mismo (ver [Checking it yourself](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 y 繁體中文. Todos excepto el inglés fueron traducidos con un modelo de IA local y luego
revisados: algunas líneas pueden permanecer en inglés o sonar un poco rígidas. Las correcciones son bienvenidas (abre un issue).

La app se abre en el idioma de tu dispositivo si lo tiene, en inglés en caso contrario. **Settings → Language** lo cambia en cualquier
momento: un menú que puedes plegar, con una caja de búsqueda, cada idioma escrito en su propio nombre. Todo el texto está en la propia app
(`web/lang/`): nada se traduce en línea y nada se descarga.

## Agradecimientos especiales

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cerebro humano, pruebas e ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerebro humano, pruebas e ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerebro humano, pruebas e ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerebro humano, pruebas e ideas

## Vista previa

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-editor-dark.png"><img src="docs/screenshots/meme-editor-dark.png" width="420" alt="The editor"></a><br><b>El editor</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-editor-light.png"><img src="docs/screenshots/meme-editor-light.png" width="420" alt="Light theme"></a><br><b>Tema claro</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-settings-dark.png"><img src="docs/screenshots/meme-settings-dark.png" width="420" alt="Settings (every option)"></a><br><b>Ajustes (todas las opciones)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-phone-amoled.png"><img src="docs/screenshots/meme-phone-amoled.png" width="220" alt="On Android (AMOLED)"></a><br><b>En Android (AMOLED)</b></td></tr>
</table>

<sub>Las capturas de pantalla son la propia interfaz de la app creada a partir de este código (la pequeña etiqueta *Web* / *Android* junto a su nombre indica el modo de vista previa en el que se tomaron). Se muestra un lienzo en blanco en lugar de una plantilla popular, porque esas imágenes pertenecen a otras personas.</sub>

## Primera ejecución

La primera vez que lo abras (y una vez después de una actualización), un breve **Asistente de configuración inicial** te guiará a través de cada configuración, una pantalla a la vez. Nada cambia a menos que lo modifiques; **Omitir el asistente de configuración inicial** deja todo como está, y Configuración → Asistente de configuración inicial → **Ejecutar el asistente de configuración inicial de nuevo** lo muestra de nuevo. **Preguntar antes de salir** (Configuración, desactivado) hace que el botón de cerrar y salir pregunte primero.

## Lo que hace

- **Empieza con cualquier cosa:** una plantilla popular (o 🎲 Aleatorio; las plantillas populares provienen de imgflip.com y están desactivadas hasta que actives *Mostrar las plantillas populares*), tu propia imagen, una imagen pegada o compartida, un lienzo en blanco (cuadrado, ancho, alto o historia, blanco o negro) o un **Collage**. Guarda cualquier imagen como una de **Mis plantillas**; ★ favoritos.
- **Encuentra plantillas:** busca por nombre o describe el meme y **✨ Pregúntale a Claude** (opcional, con tu propia clave API de Claude).
- **La IA se mantiene fuera de la vista hasta que la quieras.** Configuración → **Mostrar funciones de IA** comienza desactivado: hasta que lo actives, nada sobre la IA se muestra en ninguna parte de la aplicación, todas las configuraciones de IA están desactivadas y nunca se envía nada a una IA.
- **Cuadros de texto:** arrastra para mover, arrastra una esquina o lado para cambiar el tamaño, el asa redonda para rotar; el texto se reduce para encajar. Por cuadro: fuente, color, contorno, TODO EN MAYÚSCULAS, sombra, alineación, transparencia.
- **Más herramientas:** **+ Imagen**, **Dibujar**, **Espacio** (una franja vacía alrededor de la imagen), **Girar** y reflejar, deshacer / rehacer, zoom.
- **✂️ Borrar y recortar:** elimina el fondo o borra cosas, con dos pequeños modelos de IA abiertos que se ejecutan **en tu dispositivo**. La primera vez, la aplicación pregunta antes de descargarlos (ver *Lo que envía*); **Cancelar** no descarga nada.
- **🔍 Copia más nítida:** encuentra la copia más grande y nítida de tu imagen en la web, a través de los motores de búsqueda inversa de imágenes que elijas. Ninguno está marcado hasta que los selecciones (ver *Lo que envía*). Si un motor rechaza la búsqueda, solicita una verificación de robot o no se puede alcanzar, la aplicación lo indica (por ejemplo *"TinEye rechazó la búsqueda (error 405)"*), nunca "no se encontró nada".
- **Salida:** **⧉ Nueva versión**, **Guardar** (PNG o JPG), **Copiar** (Windows y Linux), **Compartir** (Android).
- **Borradores:** cada cambio se guarda, por lo que un meme incompleto regresa después de cerrar. Los memes guardados permanecen en **Mis memes**, listos para volver a cambiar.
- **Actualizaciones:** *Buscar actualizaciones* (Android: desliza hacia abajo); se instala solo cuando presionas Actualizar. *Buscar actualizaciones cuando se abra la aplicación* es opcional. *Instalar inmediatamente cuando presione Buscar actualizaciones* (Configuración → Actualizaciones, desactivado) instala una versión que una comprobación que iniciaste encuentra.
- **Tu apariencia:** Temas claro, oscuro y AMOLED, tamaño de texto, opciones de bandeja y *Iniciar con Windows* (Linux: *Iniciar cuando inicie sesión*), todo desactivado. En Linux, el icono de la bandeja necesita soporte para AppIndicator (en GNOME, una extensión).

**Todo comienza así.** Cada interruptor en Configuración está desactivado la primera vez que abres la aplicación, y la app no se conecta hasta que presionas algo. El tema sigue la configuración de luz/oscuridad de tu dispositivo hasta que eliges uno.
Los estilos de caja de texto (TODO EN MAYÚSCULAS, contorno, sombra), Guardar como JPG, Memes pequeños más nítidos y las sugerencias de plantillas también comienzan desactivados.

## Descargar y ejecutar

### Windows 10 / 11 (64-bit)
1. Descarga **`aGoldenMeme.exe`** desde la [última versión](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Ejecútalo. No hay nada que instalar.
3. El archivo no está firmado digitalmente (eso cuesta dinero cada año), por lo que Windows podría mostrar *"Windows protegió tu PC"*: haz clic en **Más información → Ejecutar de todos modos**. Para asegurarte de que el archivo realmente se compiló a partir de este código, consulta [Verificarlo tú mismo](#checking-it-yourself).

### Linux (64-bit)
1. Descarga **`aGoldenMeme.AppImage`** desde la [última versión](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Hazlo ejecutable: clic derecho → Propiedades → *Permitir ejecutar el archivo como programa*, o `chmod +x aGoldenMeme.AppImage`.
3. Ábrelo. No hay nada que instalar, no se necesitan derechos de administrador. Si no se abre, inícialo desde una terminal para ver por qué; algunos sistemas necesitan FUSE 2 para AppImages (Ubuntu 24.04 o posterior: `sudo apt install libfuse2t64`).

### Android 10 o superior
1. Descarga **`aGoldenMeme.apk`** desde la [última versión](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) en tu teléfono.
2. Ábrelo y permite que tu navegador instale aplicaciones cuando Android te lo pregunte.
3. Instala. Las actualizaciones provienen únicamente de este repositorio.

O instálalo desde [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), que instala y actualiza todas las aplicaciones de aGolden.

El .exe y el AppImage se ejecutan desde cualquier carpeta donde los pongas, y puedes moverlos en cualquier momento: lo que la aplicación guarda está en su propia carpeta (ver [Dónde guarda las cosas](#where-it-keeps-things)), nunca junto a ella.

## Donde guarda las cosas

- **Windows:** todo lo que guarda la app está en una carpeta de tu propia cuenta de Windows, `C:\Users\<you>\aGolden\aGoldenMeme`:
  `Settings` (borradores, Mis memes, Mis plantillas, favoritos, su configuración, los modelos de IA una vez descargados, tu clave de Claude si añades una), `Files` (tus memes guardados, a menos que elijas otra carpeta) y, si la app necesita un programa auxiliar, `bin` (verificada con su
  SHA-256 antes de cada inicio; nada se ejecuta desde una carpeta temporal). Solo tu cuenta puede abrirla, así que cada cuenta
  en un PC compartido tiene la suya propia.
- **Linux:** lo mismo, en `~/aGolden/aGoldenMeme`.
- **Android:** la configuración y las claves permanecen dentro de la app; los archivos que guardes van a `Documents/aGoldenApps/aGoldenMeme` (las carpetas antiguas se mueven allí una vez; un archivo que Android no permita mover permanece donde está).
- **El .exe (o AppImage) puede estar en cualquier carpeta** y puedes moverlo en cualquier momento: nada depende de dónde esté. Nunca
  se mueve por sí solo.
- **Viniendo de una versión anterior:** su configuración se mueve aquí una vez desde `%APPDATA%\aGoldenMeme` (Linux `~/.config/aGoldenMeme`);
  la carpeta antigua se elimina solo después de verificar la copia. Una carpeta de archivos que usó una versión anterior que aún contenga
  archivos sigue siendo utilizada (nada se mueve por sí solo).
- **Las claves (tu clave de API de Claude) se guardan encriptadas:** en Windows con la propia protección de Windows para tu cuenta (DPAPI), en Linux en el
  anillo de claves del sistema (sin anillo de claves: solo mientras se ejecuta la app, por lo que la volverás a introducir la próxima vez), en Android en el Android Keystore.
  Una clave que una versión anterior guardó en texto plano se encripta la primera vez que se lee.

**Settings → Saving → Change…** elige otra carpeta; **Use the default** vuelve a la predeterminada. Cuando la cambias, la app pregunta si quieres mover lo que ya está guardado: nada se mueve de una carpeta que hayas elegido (solo de su propia carpeta Files); cualquier otra cosa en esa carpeta permanece, y si no hay nada propio, no se pregunta nada. Settings → **This app's folder** → **Open** muestra dónde está la propia app.

## Qué toca en tu PC

### Windows
| | |
|---|---|
| **Lee** | Las imágenes que abres, pegas o sueltas en la aplicación. |
| **Notas de aGoldenHub** | Mientras la aplicación se ejecuta, busca aproximadamente dos veces por segundo dos pequeños archivos de nota en su propia carpeta `Settings`: `quit.txt`, dejado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de actualizar, desinstalar o cerrar la aplicación, o por una segunda copia de esta aplicación cuando eliges su **Cerrar forzadamente** (la copia abierta se cierra de forma normal), y `raise.txt`, dejado por aGoldenHub cuando haces clic en la aplicación allí mientras ya está abierta (aparece en primer plano). La aplicación elimina la nota y no lee nada de ella; también elimina una copia sobrante al iniciarse. Nada se envía en línea. |
| **Escribe** | `C:\Users\<you>\aGolden\aGoldenMeme\Files` (memes guardados) y `C:\Users\<you>\aGolden\aGoldenMeme\Settings` (borradores, Mis memes, Mis plantillas, favoritos, configuraciones, los modelos de IA una vez descargados, tu clave de Claude si la añades, encriptados). |
| **Cambios en Windows** | Solo si activas *Iniciar con Windows*: una entrada en la lista de inicio de tu usuario (Administrador de tareas → Aplicaciones de inicio), que se elimina cuando lo desactivas. |
| **Derechos de administrador** | Nunca se solicitan. |

### Linux
| | |
|---|---|
| **Lee** | Las imágenes que abres, pegas o sueltas. |
| **Escribe** | `~/aGolden/aGoldenMeme/Settings` (borradores, Mis memes, Mis plantillas, favoritos, ajustes, los modelos de IA una vez descargados, tu clave de Claude si la añades, encriptados), y `~/aGolden/aGoldenMeme/Files` (memes guardados). Durante una actualización que elijas: el nuevo `.AppImage` se descarga junto al que estás ejecutando y lo reemplaza. |
| **Cambios en tu sistema** | Solo si activas *Iniciar al iniciar sesión*: un archivo en `~/.config/autostart`, que se elimina al desactivarlo. |
| **Derechos de administrador** | Nunca se solicitan. |

### Android
| | |
|---|---|
| **Lee** | Las imágenes que abres, pegas o compartes con la aplicación. |
| **Escribe** | `Documents/aGoldenApps/aGoldenMeme` (memes guardados) y su propio almacenamiento privado. |
| **Permisos** | Internet; instalar sus propias actualizaciones (Android pregunta). |

## Lo que envía a través de internet

**Por sí solo:** nada. Solo comprueba si hay actualizaciones cuando presionas *Buscar actualizaciones* (Windows y Linux; o al bajar en Android), o cada vez que se abre si activas *Buscar actualizaciones al abrir la app*. Nunca se instala solo: presionas Actualizar, a menos que actives *Instalar inmediatamente cuando presione Buscar actualizaciones* (entonces una comprobación que inicias instala lo que encuentra).

- **En Windows,** el corrector ortográfico integrado está desactivado, por lo que no se descarga ningún diccionario de ortografía cuando se abre la app.

Todo lo demás ocurre solo cuando usas la función:

- **Plantillas (desactivadas hasta que las actives):** `api.imgflip.com`, `i.imgflip.com`, `imgflip.com`: la lista popular y las imágenes con *Mostrar las plantillas populares*, y las plantillas relacionadas en el editor con *Mostrar plantillas relacionadas en el editor*. Nada de lo tuyo se envía.
- **✨ Pregúntale a Claude, "Más como esto" (opcional, desactivado por defecto):** lo que escribiste y pequeñas copias de las imágenes de las plantillas a `api.anthropic.com`, con tu propia clave API de Claude.
- **✂️ Borrar y recortar:** la primera vez, la app pregunta *"Esto descarga aproximadamente 72 MB una vez, desde huggingface.co. ¿Continuar?"*. Solo después de **Descargar** obtiene el removedor de fondo *briaai/RMBG-1.4* (aproximadamente 44 MB) y el borrador *MI-GAN* (aproximadamente 28 MB) de `huggingface.co` (servido desde su host de archivos `us.aws.cdn.hf.co`), los guarda y nunca vuelve a preguntar. **Cancelar** no descarga nada. El motor de IA en sí (ONNX Runtime Web) está integrado en la app. Tus imágenes permanecen en tu dispositivo.
- **🔍 Copia más nítida:** solo cuando la presionas: **tu imagen** (una copia de hasta 1400 px) va solo a los motores de búsqueda que marcaste en Configuración (Yandex, Google Lens, Bing, TinEye (a través de su dirección de resultados, `tineye.com/api/v1/result_json/`), SauceNAO, IQDB; ninguno está marcado al principio). Luego se abren y descargan las páginas y las imágenes que encuentran para compararlas con la tuya.
- **Comprobaciones de actualización:** `github.com`: donde apunta la dirección de "la última versión" de este repositorio (es decir, la última versión), y el enlace de descarga directa del archivo cuando presionas Actualizar. GitHub no cuenta ninguno de los dos para su límite por hora; si alguna vez dice "demasiados", la app te indica cuándo volver a intentarlo.

- **La tarjeta y la barra de aGoldenHub** (Configuración → aGoldenHub): la tarjeta muestra una de las otras aplicaciones públicas de aGolden, con un enlace a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar la barra de aGoldenHub en la parte inferior de la aplicación** (desactivada por defecto) añade una barra que recorre todas ellas. Ambos son
  simples enlaces: no se carga ni se envía nada hasta que hagas clic en uno.

Esa es la lista completa de direcciones en el código. No hay cuenta, no hay anuncios, no hay analíticas y no hay servidor de registro. Una clave de API de Claude, si añades una, se queda en tu dispositivo y va solo a `api.anthropic.com` (cada respuesta cuesta unos céntimos en tu propia cuenta de Consola de Claude). 🚀

## Ventanas emergentes y ventanas de comando

Cada pregunta y mensaje es una ventana emergente propia de la app, con su propia apariencia. Una ventana de comando solo aparece en dos casos, y una ventana emergente dentro de la app lo indica primero, junto con lo que hace: durante la instalación de una actualización (**Actualizar a v…**, **Forzar actualización** o **Instalar inmediatamente al pulsar Comprobar actualizaciones**: el símbolo del sistema propio de Windows espera a que la app se cierre, coloca la nueva versión en lugar del .exe antiguo, abre la app de nuevo y se cierra a sí mismo), y para **Restablecer la app** / **Desinstalar** en la Zona de peligro (finaliza la tarea una vez que la app se ha cerrado).

**Cerrar forzadamente** (ofrecido al abrir una segunda copia mientras una ya está abierta): si la copia abierta se ejecuta como administrador y Windows se niega a cerrarla, aparece una ventana emergente que lo indica y pregunta primero. Solo después de **Sí** la app inicia Windows PowerShell una vez, sin ventana, para pedir a Windows derechos de administrador (Windows muestra su propia pregunta) y cerrar esa copia; no se ejecuta nada más. **No** deja todo como está.

La pregunta **¿Salir…?** (mostrada cuando **Preguntar antes de salir** está activada) tiene una casilla **No volver a preguntar**: marcarla y pulsar **Salir** desactiva **Preguntar antes de salir**, y Configuración la vuelve a activar. Ninguna otra ventana emergente tiene dicha casilla; la Zona de peligro y cualquier cosa que mueva o elimine archivos pregunta cada vez.

## Comprobarlo por ti mismo

- **El código:** todo lo que ejecuta la app está en este repositorio (`desktop/` y `web/` para Windows y Linux, `android/` para Android).
- **Construido por GitHub:** cada lanzamiento se realiza con GitHub Actions a partir de este código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), en las propias máquinas de GitHub; nada se sube manualmente. Cada lanzamiento nombra el commit y enlaza al build exacto.
- **Atestaciones firmadas:** GitHub firma un registro de qué build creó cada archivo. Con el [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenMeme.exe -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.apk -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.AppImage -R SirGoldenTaco/agoldenmeme-public
  ```

- **SHA-256 y VirusTotal:** cada lanzamiento lista el SHA-256 de cada archivo y enlaza a su escaneo en VirusTotal (aproximadamente 70 motores antivirus).
- **Sin servidor de registro:** la aplicación no tiene ninguna dirección a la que enviar registros o informes.
- **La clave de firma de Android** pertenece únicamente a las ediciones públicas de aGolden; el nombre de su certificado no corresponde a ninguna persona (`CN=aGolden public edition`).
- **Compílalo tú mismo:** bifurca el repositorio y ejecuta el flujo de trabajo *Build apps*, o en tu PC:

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

## Removing it

> ⚠️ **Restablecer la app** y **Desinstalar** no se pueden deshacer: borran tus borradores, **Mis memes**, **Mis plantillas**, favoritos, los modelos de IA descargados y su configuración, junto con tu clave de Claude. **Los archivos que guardaste permanecen** a menos que marques la casilla de abajo.

**Desde la app:** Configuración → **Zona de peligro** (rojo oscuro, plegada hasta que la abras). Pulsa un botón 3 veces, luego la app
te pregunta una vez más y muestra exactamente qué se va y qué permanece; nada ocurre a menos que digas Sí.

- **Restablecer la app** vacía su carpeta `Settings` y la abre de nuevo.
- **Desinstalar** elimina sus carpetas `Settings` y `bin`, sus accesos directos y al inicio con Windows (Linux: al iniciar sesión), luego te
  indica dónde está el .exe (también se elimina solo si está dentro de la carpeta de la app; de lo contrario, elimínalo tú mismo).
  **Los memes que guardaste permanecen**, a menos que marques **También eliminar mis archivos guardados (N archivos, X MB)** (desmarcada por defecto). Una carpeta que
  elegiste tú siempre permanece. La carpeta de la app solo se elimina si no queda nada en ella.

**Manualmente:**

**Windows:** Cierra la app (también desde la bandeja del sistema) y elimina `aGoldenMeme.exe` donde lo hayas puesto, luego `C:\Users\<you>\aGolden\aGoldenMeme`
(su carpeta `Files` contiene lo que guardaste: consérvala si la quieres). Si activaste *Iniciar con Windows*, desactívala primero.

**Linux:** Cierra la app (también desde la bandeja del sistema) y elimina `aGoldenMeme.AppImage`, luego `~/aGolden/aGoldenMeme`. Si activaste *Iniciar al iniciar sesión*,
desactívala primero (o elimina su archivo en `~/.config/autostart`). Una clave guardada en tu llavero del sistema permanece allí hasta que la elimines
con la app de llavero de tu escritorio.

**Android:** Configuración → Zona de peligro → **Desinstalar** (con la misma casilla: cuando está marcada, tus archivos guardados en
`Documents/aGoldenApps/aGoldenMeme` se eliminan inmediatamente, incluso si luego cancelas la desinstalación propia de Android), o desinstálala
como cualquier app (mantén pulsado su icono → Desinstalar): su configuración y claves se eliminan con ella; los archivos que guardaste en
`Documents/aGoldenApps/aGoldenMeme` permanecen.

## Notes

- Windows 10 / 11 (64 bits), Linux (64 bits) y Android 10 o superior.
- Las plantillas populares son imágenes de otras personas, mostradas desde imgflip.com; respeta sus derechos al compartirlas.
- Las fuentes en `web/fonts` son fuentes abiertas (Licencia de Fuente Abierta SIL, ver `web/fonts/LICENSES.txt`).
- El motor de IA en `web/ort` es ONNX Runtime Web (licencia MIT, ver [ONNXRUNTIME-LICENSE.txt](ONNXRUNTIME-LICENSE.txt)).
- Un proyecto personal, proporcionado tal cual, sin garantía.
- ¿Encontraste un error? [Abrir un problema](../../issues/new/choose) (evita incluir información personal). ¿Un problema de seguridad? Consulta [SECURITY.md](.github/SECURITY.md).

## ¿Qué ha cambiado

Consulta [CHANGELOG.md](CHANGELOG.md). Cada lanzamiento también enumera los archivos modificados desde el anterior, con un enlace a la comparación línea por línea.

## Licence

[MIT](LICENSE).

## About

Crea memes en Windows, Linux y Android, al estilo del generador de imgflip: plantillas, texto, imágenes, dibujo. Sin cuenta, sin seguimiento.
