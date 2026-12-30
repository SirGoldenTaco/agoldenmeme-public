<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenMeme" width="100%"></p>

# aGoldenMeme

Makes memes on Windows, Linux and Android, in the style of imgflip's generator.

Free and open source. The downloads are built from the code in this repository by GitHub, and you can check that yourself (see [Checking it yourself](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 languages: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. All but English were translated with a local AI model and then
checked: a few lines may stay in English or read a little stiffly. Corrections welcome (open an issue).

The app opens in your device's language when it has it, in English otherwise. **Settings → Language** changes it any
time: a menu you can fold, with a search box, each language written in its own name. Every text is in the app itself
(`web/lang/`): nothing is translated online and nothing is downloaded.

## Special thanks

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): human brain, testing & ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): human brain, testing & ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): human brain, testing & ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): human brain, testing & ideas

## Preview

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-editor-dark.png"><img src="docs/screenshots/meme-editor-dark.png" width="420" alt="The editor"></a><br><b>The editor</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-editor-light.png"><img src="docs/screenshots/meme-editor-light.png" width="420" alt="Light theme"></a><br><b>Light theme</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-settings-dark.png"><img src="docs/screenshots/meme-settings-dark.png" width="420" alt="Settings (every option)"></a><br><b>Settings (every option)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-phone-amoled.png"><img src="docs/screenshots/meme-phone-amoled.png" width="220" alt="On Android (AMOLED)"></a><br><b>On Android (AMOLED)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-gif-dark.png"><img src="docs/screenshots/meme-gif-dark.png" width="420" alt="Moving memes (GIF)"></a><br><b>Moving memes (GIF)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-lists-dark.png"><img src="docs/screenshots/meme-lists-dark.png" width="420" alt="Lists"></a><br><b>Lists</b></td></tr>
</table>

<sub>The screenshots are the app's own interface made from this code (the small *Web* / *Android* label next to its name is the preview mode they were taken in). A blank canvas is shown instead of a popular template, because those pictures belong to other people.</sub>

## First start

The first time you open it (and once after an update), a short **Start setup** goes through every setting: a path of steps you can jump along, each step's settings as large cards with what you changed and **Undo**, Back and Next always in view. Nothing changes unless you change it; **Skip the start setup** leaves everything as it is, and Settings → Start setup → **Run the start setup again** shows it again. **Ask before quitting** (Settings, off) makes the X and Quit ask first.

## What it does

- **Start from anything:** a popular template (or 🎲 Random; the popular templates come from imgflip.com and are off until you turn on *Show the popular templates*), your own picture, a pasted or shared picture, a blank canvas (square, wide, tall or story, white or black) or a **Collage**. Keep any picture as one of **My templates**; ★ favorites.
- **Find templates:** search by name, or describe the meme and **✨ Ask AI** (optional, with the AI you pick in Settings → AI/Internet).
- **AI and Internet stay off until you want them.** Settings → **AI/Internet**: **Who answers ✨** starts at **Off** (no ✨ button anywhere, nothing ever sent to an AI) and **Internet** starts off (while it is off, the popular templates, imgflip search and related templates, 🔍 Sharper copy and the first download of the eraser and background remover don't go online, and the app says why; update checks have their own switches). AI choices: **Claude** (your own key), **OpenRouter** (your own key), **Other service** (an OpenAI-compatible address and key you type) or **On this PC (Ollama)**, where nothing leaves your computer. Tick several and each ✨ asks which one answers.
- **Text boxes:** drag to move, drag a corner or side to resize, the round handle to turn; the text shrinks to fit. Per box: font, colour, outline, ALL CAPS, shadow, alignment, see-through.
- **More tools:** **+ Picture**, **Draw**, **Space** (an empty strip around the picture), **Turn** and mirror, **✂ Crop** (drag a frame, or pick Free, 1:1, 4:3, 16:9 or 9:16; **Cut off plain edges** trims empty borders), undo / redo, zoom.
- **Moving memes:** a GIF (animated WebP and PNG too) keeps moving in the editor, as the picture itself or added on top. **GIF** has play, start and end, speed, size (**Under 10 MB** fits Discord) and **Make it a still picture**; a text can show for a part of it only. **Save GIF** makes the file on your device. **Copy** puts it on the clipboard, ready to paste in a chat (Windows; Linux needs `wl-clipboard` or `xclip`).
- **✂️ Erase & cut out:** remove the background or erase things, with two small open AI models that run **on your device**. The first time, the app asks before it downloads them (see *What it sends*); **Cancel** downloads nothing.
- **🔍 Sharper copy:** finds the biggest, sharpest copy of your picture on the web, through the reverse image search engines you choose. None is ticked until you pick them (see *What it sends*). If an engine refuses the search, asks for a robot check or can't be reached, the app says so (for example *"TinEye refused the search (error 405)"*), never "nothing found".
- **Lists:** turns a list into a small, sharp picture for a chat. Type the lines or **Paste…** (one name per line, or a whole post: title, headings, names, small text, counts, order and note are read). Sections go below each other or side by side, each with its own marker and colour. Pick the layout (one line, two lines, cards, tags, names only), 1 to 4 columns, font, colours and frame, or press **🎲 Surprise me** for one of 100 ready-made designs (no AI, nothing online). **Copy picture**, **Save** or **Copy as text**; **Undo** also brings a deleted list back, and **Keep this look** saves a style for the next list. With an AI picked, **✨ Make a look** and **✨ AI surprise** design one for you. **+ Line**, **+ Sub-line** and **+ Section** build it by hand, ⋮⋮ drags anything to another place, and **Line length** says when a line wraps.
- **Out:** **⧉ New version**, **Save** (PNG, JPG or GIF), **Copy** (Windows and Linux), **Share** (Android).
- **Drafts:** every change is kept, so an unfinished meme comes back after closing. Saved memes stay in **My memes** (on a computer: a table with a big preview), ready to change again. Press a picture preview to see it bigger.
- **Open a picture from outside:** open a picture with aGoldenMeme (or drop it on the .exe), also while the app is already open.
- **On a computer:** templates on the left, the meme in the middle, the text boxes on the right. The tabs sit in the top row, with Settings and Check for updates on the right; with big text the top row stays one row (the app's own things shorten first, then Check for updates and Settings become icons).
- **Settings:** on a wide window every group is a card, in 2 or 3 columns, with one search on top (it also finds near matches), and Updates and the Danger zone across the bottom. **Where the app is** shows the .exe (AppImage) with **Show** and **Move…** (Start with Windows and the shortcuts follow it).
- **Backup (optional, off):** the save icon next to Settings. A copy of the app's settings (your keys only in a copy locked with a password) goes to the places you pick: **a folder** (OneDrive, Google Drive or Dropbox folders work too), **a USB key** (copied when it's plugged in) or **WebDAV / Nextcloud** (only while Internet is on), each change, once a day or only when you press. **Lock with a password** encrypts the copy (AES-256-GCM, key from your password with scrypt); **Compare** shows what differs, and bringing a copy back only writes the app's own setting names. On Android: a folder you pick or WebDAV / Nextcloud, and every copy is also kept inside the app.
- **Logs:** the app keeps a short list of its own errors on this computer only (`Settings\logs\errors.txt`, at most 512 KB, one older file kept; Reset empties it). Nothing is sent. **Export my logs** saves a copy with personal details taken out first (your user name, this computer's name, your home folder, e-mail and internet addresses, keys) and shows it before you save it.
- **Touch screens:** swipe left or right to change tabs (on Android also along the tab bar at the bottom).
- **Updates:** *Check for updates* (Android: pull down); installed only when you press Update. *Check for updates when the app opens* is optional. *Install right away when I press Check for updates* (Settings → Updates, off) installs a version that a check you started finds.
- **Your look:** Light, Dark and AMOLED themes, text size, motion, tray options and *Start with Windows* (Linux: *Start when I sign in*), all off. On Linux the tray icon needs AppIndicator support (on GNOME, an extension).

**Everything starts off.** Every switch in Settings is off the first time you open it, and the app doesn't go online until you press something. The theme follows your device's light / dark setting until you pick one.
Text-box styles (ALL CAPS, outline, shadow), Save as JPG, Sharper small memes, the template suggestions and the "Made with" link start off too. **Settings → AI/Internet:** **Internet** starts off and **Who answers ✨** starts at **Off**. **Backup** is off. Logs are kept on this computer only.

## Download and run

### Windows 10 / 11 (64-bit)
1. Download **`aGoldenMeme.exe`** from the [latest release](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Run it. Nothing to install.
3. The file isn't code-signed (that costs money every year), so Windows may say *"Windows protected your PC"*: click **More info → Run anyway**. To be sure the file is really built from this code, see [Checking it yourself](#checking-it-yourself).

### Linux (64-bit)
1. Download **`aGoldenMeme.AppImage`** from the [latest release](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Make it runnable: right-click → Properties → *Allow executing file as program*, or `chmod +x aGoldenMeme.AppImage`.
3. Open it. Nothing to install, no administrator rights. If it doesn't open, start it from a terminal to see why; some systems need FUSE 2 for AppImages (Ubuntu 24.04 or newer: `sudo apt install libfuse2t64`).

### Android 10 or newer
1. Download **`aGoldenMeme.apk`** from the [latest release](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) on your phone.
2. Open it and allow your browser to install apps when Android asks.
3. Install. Updates come from this repo only.

Or install it from [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), which installs and updates every aGolden app.

The .exe and the AppImage run from any folder you put them in, and you can move them any time: what the app keeps is in
its own folder (see [Where it keeps things](#where-it-keeps-things)), never next to it.

## Where it keeps things

- **Windows:** everything the app keeps is in one folder of your own Windows account, `C:\Users\<you>\aGolden\aGoldenMeme`:
  `Settings` (drafts, My memes, My templates, favorites, its settings, the AI models once downloaded, your AI keys if you add any, `logs` with the app's own error list), `Files` (your saved memes, unless you pick another folder) and, if the app needs a helper program, `bin` (checked against its
  SHA-256 before every start; nothing is run from a temporary folder). Only your account can open it, so each account
  on a shared PC has its own.
- **Linux:** the same, in `~/aGolden/aGoldenMeme`.
- **Android:** settings and keys stay inside the app; files you save go to `Documents/aGoldenApps/aGoldenMeme` (older folders are moved there once; a file Android won't let it move stays where it is).
- **The .exe (or AppImage) can sit in any folder** and you can move it any time: nothing depends on where it is. It never
  moves by itself.
- **Coming from an earlier version:** its settings are moved here once from `%APPDATA%\aGoldenMeme` (Linux `~/.config/aGoldenMeme`);
  the old folder is removed only after the copy is checked. A files folder an earlier version used that still holds
  files keeps being used (nothing moves by itself).
- **Keys and passwords (your AI keys, and the WebDAV and Backup passwords) are kept encrypted:** on Windows with Windows' own protection for your account (DPAPI), on Linux in the
  system keyring (without a keyring: only while the app runs, so you enter it again next time), on Android in the Android Keystore.
  One an earlier version kept in plain text is encrypted the first time it's read.

**Settings → Saving → Change…** picks another folder; **Use the default** goes back. When you change it, the app asks whether to move what's already saved: nothing moves from a folder you picked (only from its own Files folder); anything else in that folder stays, and if there's nothing of its own, nothing is asked. Settings → **Where the app is** shows where the app itself is, with **Show** and **Move…**.

## What it touches on your PC

### Windows
| | |
|---|---|
| **Reads** | The pictures you open, paste or drop in. |
| **Notes from aGoldenHub** | While the app runs, it looks about twice a second for two small note files in its own `Settings` folder: `quit.txt`, left by [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) before it updates, uninstalls or closes the app, or by a second copy of this app when you choose its **Force close** (the open copy then quits the normal way), and `raise.txt`, left by aGoldenHub when you click the app there while it is already open (it comes to the front). The app deletes the note and reads nothing from it; it also deletes a leftover one when it starts. Nothing goes online. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenMeme\Files` (saved memes) and `C:\Users\<you>\aGolden\aGoldenMeme\Settings` (drafts, My memes, My templates, favorites, settings, the AI models once downloaded, your AI keys if you add any, encrypted, and `logs`: the app's own error list). |
| **Changes to Windows** | Only if you turn on *Start with Windows*: one entry in your user's startup list (Task Manager → Startup apps), removed when you turn it off. |
| **Administrator rights** | Never asked for. |

### Linux
| | |
|---|---|
| **Reads** | The pictures you open, paste or drop in. |
| **Writes** | `~/aGolden/aGoldenMeme/Settings` (drafts, My memes, My templates, favorites, settings, the AI models once downloaded, your AI keys if you add any, encrypted, and `logs`: the app's own error list), and `~/aGolden/aGoldenMeme/Files` (saved memes). While an update you chose installs: the new `.AppImage` is downloaded next to the one you run and renamed over it. |
| **Changes to your system** | Only if you turn on *Start when I sign in*: one file in `~/.config/autostart`, removed when you turn it off. |
| **Administrator rights** | Never asked for. |

### Android
| | |
|---|---|
| **Reads** | The pictures you open, paste or share to it. |
| **Writes** | `Documents/aGoldenApps/aGoldenMeme` (saved memes) and its own private storage. Only with Backup on: copies of its settings in the folder you pick. |
| **Permissions** | Internet; install its own updates (Android asks). |

## What it sends over the internet

**By itself:** nothing. It only checks for updates when you press *Check for updates* (Windows and Linux; or pull down on Android), or each time it opens if you turn on *Check for updates when the app opens*. It never installs by itself: you press Update, unless you turn on *Install right away when I press Check for updates* (then a check you start installs what it finds).

- **On Windows,** the built-in spell checker is off, so no spelling dictionary is downloaded when the app opens.

Everything else happens only when you use the feature:

- **Templates (off until you turn them on):** `api.imgflip.com`, `i.imgflip.com`, `imgflip.com`: the popular list and pictures with *Show the popular templates*, and related templates in the editor with *Show related templates in the editor*. Nothing of yours is sent.
- **The AI you pick** (Settings → AI/Internet, starts at Off), only for **✨ Ask AI**, "More like this" and *Use AI for "More like this" and related templates*: what you typed and small copies of template pictures, with your key. **Claude:** `api.anthropic.com`; **OpenRouter:** `openrouter.ai`; **Other service:** the address you typed; **On this PC (Ollama):** `127.0.0.1:11434`, which never leaves your computer. In **Lists**, ✨ Make a look and ✨ AI surprise send the look you describe, the look the list has now, how many lines it has and how long the texts are; never the names, the small texts or the title.
- **WebDAV / Nextcloud**, only if you turned on Backup with a WebDAV place and Internet is on: the backup copy, to the address you typed.
- **✂️ Erase & cut out:** the first time, the app asks *"This downloads about 72 MB once, from huggingface.co. Continue?"*. Only after **Download** it gets the background remover *briaai/RMBG-1.4* (about 44 MB) and the eraser *MI-GAN* (about 28 MB) from `huggingface.co` (served from its file host `us.aws.cdn.hf.co`), keeps them, and never asks again. **Cancel** downloads nothing. The AI engine itself (ONNX Runtime Web) is built into the app. Your pictures stay on your device.
- **🔍 Sharper copy:** only when you press it: **your picture** (a copy up to 1400 px) goes only to the search engines you ticked in Settings (Yandex, Google Lens, Bing, TinEye (through its results address, `tineye.com/api/v1/result_json/`), SauceNAO, IQDB; none is ticked at first). The pages and pictures they find are then opened and downloaded to compare with yours.
- **A GIF from a web page:** when you paste or drop one copied in a browser, or a link to one, and Internet is on, the picture is fetched from that page's address. Nothing of yours is sent.
- **Update checks:** `github.com`: where this repo's "newest release" address points (that is the newest version), and the file's plain download link when you press Update. GitHub doesn't count either one against its hourly limit; if it ever says "too many", the app tells you the time to try again.

- **The aGoldenHub card and bar** (Settings → aGoldenHub): the card shows one of the other public aGolden apps, with a link to
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Show the aGoldenHub bar at the bottom of the app** (off at first) adds a bar that goes through them. Both are
  plain links: nothing is loaded or sent until you click one.

That's the complete list of addresses in the code. There's no account, no ads, no analytics and no log server. An AI key, if you add one, stays on your device and goes only to the AI it belongs to.

## Pop-ups and command windows

Every question and message is the app's own pop-up, in its own look. A command window shows only in two cases, and an
in-app pop-up says so first, with what it does: while an update installs (**Update to v…**, **Force update**, or
**Install right away when I press Check for updates**: Windows' own command prompt waits for the app to close, puts the
new version in place of the old .exe, opens the app again and closes itself), and for **Reset the app** / **Uninstall**
in the Danger zone (it finishes the job once the app has closed).

**Force close** (offered when you open a second copy while one is already open): if the open copy runs as administrator and Windows refuses to close it, a pop-up says so and asks first. Only after **Yes** does the app start Windows PowerShell once, without a window, to ask Windows for administrator rights (Windows shows its own question) and close that copy; nothing else is run. **No** leaves everything as it is.

The **Quit …?** question (shown when **Ask before quitting** is on) has a **Don't ask again** box: ticking it and pressing **Quit** turns **Ask before quitting** off, and Settings turns it back on. No other pop-up has such a box; the Danger zone and anything that moves or deletes files ask every time.

## Checking it yourself

- **The code:** everything the app runs is in this repo (`desktop/` and `web/` for Windows and Linux, `android/` for Android).
- **Built by GitHub:** every release is made by GitHub Actions from this code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), on GitHub's own machines; nothing is uploaded by hand. Each release names the commit and links to the exact build.
- **Signed attestations:** GitHub signs a record of which build made each file. With the [GitHub CLI](https://cli.github.com):
  ```
  gh attestation verify aGoldenMeme.exe -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.apk -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.AppImage -R SirGoldenTaco/agoldenmeme-public
  ```
- **SHA-256 and VirusTotal:** every release lists each file's SHA-256 and links its VirusTotal scan (about 70 antivirus engines).
- **No log server:** the app has no address to send logs or reports to.
- **The Android signing key** belongs to the aGolden public editions only; its certificate names no person (`CN=aGolden public edition`).
- **Build it yourself:** fork the repo and run the *Build apps* workflow, or on your PC:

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

> ⚠️ **Reset the app** and **Uninstall** can't be undone: they delete your drafts, **My memes**, **My templates**, favorites, the downloaded AI models and its settings, with your AI keys and its error log. **Files you saved stay** unless you tick the box below, and so do Backup's copies (`Backups`, and the places you picked): delete them yourself if you want them gone.

**From the app:** Settings → **Danger zone** (dark red, folded until you open it). Press a button 3 times, then the app
asks once more and shows exactly what goes and what stays; nothing happens unless you say Yes.

- **Reset the app** empties its `Settings` folder and opens it again.
- **Uninstall** removes its `Settings` and `bin`, its shortcuts and starting with Windows (Linux: at sign-in), then tells you
  where the .exe is (it is deleted too only when it sits inside the app's folder; otherwise delete it yourself).
  **Memes you saved stay**, unless you tick **Also delete my saved files (N files, X MB)** (unticked at first). A folder you
  picked yourself always stays. The app's folder goes only if nothing is left in it.

**By hand:**

**Windows:** Close it (also from the tray) and delete `aGoldenMeme.exe` wherever you put it, then `C:\Users\<you>\aGolden\aGoldenMeme`
(its `Files` folder holds what you saved: keep it if you want it). If you turned on *Start with Windows*, turn it off first.

**Linux:** Close it (also from the tray) and delete `aGoldenMeme.AppImage`, then `~/aGolden/aGoldenMeme`. If you turned on *Start when I sign in*,
turn it off first (or delete its file in `~/.config/autostart`). A key kept in your system keyring stays there until you remove
it with your desktop's keyring app.

**Android:** Settings → Danger zone → **Uninstall** (with the same box: when ticked, your saved files in
`Documents/aGoldenApps/aGoldenMeme` are deleted right away, even if you then cancel Android's own uninstall), or uninstall it
like any app (long-press its icon → Uninstall): its settings and keys go with it; files you saved in
`Documents/aGoldenApps/aGoldenMeme` stay.

## Notes

- Windows 10 / 11 (64-bit), Linux (64-bit) and Android 10 or newer.
- The popular templates are other people's pictures, shown from imgflip.com; respect their rights when you share.
- Fonts in `web/fonts` are open fonts (SIL Open Font License, see `web/fonts/LICENSES.txt`).
- The AI engine in `web/ort` is ONNX Runtime Web (MIT licence, see [ONNXRUNTIME-LICENSE.txt](ONNXRUNTIME-LICENSE.txt)).
- A hobby project, provided as is, without warranty.
- Found a bug? [Open an issue](../../issues/new/choose) (keep personal details out of it). A security problem? See [SECURITY.md](.github/SECURITY.md). In the app: **Settings → Suggest or report a bug** (it opens this page; the app itself sends nothing).

## What changed

See [CHANGELOG.md](CHANGELOG.md). Each release also lists the files changed since the one before, with a link to the line-by-line comparison.

## Licence

[MIT](LICENSE).

## About

Makes memes on Windows, Linux and Android, in the style of imgflip's generator: templates, text, pictures, drawing. No account, no tracking.
