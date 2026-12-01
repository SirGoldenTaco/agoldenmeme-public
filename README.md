# aGoldenMeme

Makes memes on Windows, Linux and Android, in the style of imgflip's generator.

Free and open source. The downloads are built from the code in this repository by GitHub, and you can check that yourself (see [Checking it yourself](#checking-it-yourself)).

## Special thanks

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): human brain, testing & ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): human brain, testing & ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): human brain, testing & ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): human brain, testing & ideas

## Preview

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-editor-dark.png"><img src="docs/screenshots/meme-editor-dark.png" width="420" alt="The editor"></a><br><b>The editor</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-editor-light.png"><img src="docs/screenshots/meme-editor-light.png" width="420" alt="Light theme"></a><br><b>Light theme</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-settings-dark.png"><img src="docs/screenshots/meme-settings-dark.png" width="420" alt="Settings (every option)"></a><br><b>Settings (every option)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-phone-amoled.png"><img src="docs/screenshots/meme-phone-amoled.png" width="220" alt="On Android (AMOLED)"></a><br><b>On Android (AMOLED)</b></td></tr>
</table>

<sub>The screenshots are the app's own interface made from this code (the small *Web* / *Android* label next to its name is the preview mode they were taken in). A blank canvas is shown instead of a popular template, because those pictures belong to other people.</sub>

## First start

The first time you open it (and once after an update), a short **Start setup** goes through every setting, one screen at a time. Nothing changes unless you change it; **Skip the start setup** leaves everything as it is, and Settings → Start setup → **Run the start setup again** shows it again. **Ask before quitting** (Settings, off) makes the X and Quit ask first.

## What it does

- **Start from anything:** a popular template (or 🎲 Random; the popular templates come from imgflip.com and are off until you turn on *Show the popular templates*), your own picture, a pasted or shared picture, a blank canvas (square, wide, tall or story, white or black) or a **Collage**. Keep any picture as one of **My templates**; ★ favorites.
- **Find templates:** search by name, or describe the meme and **✨ Ask Claude** (optional, with your own Claude API key).
- **Text boxes:** drag to move, drag a corner or side to resize, the round handle to turn; the text shrinks to fit. Per box: font, colour, outline, ALL CAPS, shadow, alignment, see-through.
- **More tools:** **+ Picture**, **Draw**, **Space** (an empty strip around the picture), **Turn** and mirror, undo / redo, zoom.
- **✂️ Erase & cut out:** remove the background or erase things, with two small open AI models that run **on your device**. The first time, the app asks before it downloads them (see *What it sends*); **Cancel** downloads nothing.
- **🔍 Sharper copy:** finds the biggest, sharpest copy of your picture on the web, through the reverse image search engines you choose. None is ticked until you pick them (see *What it sends*). If an engine refuses the search, asks for a robot check or can't be reached, the app says so (for example *"TinEye refused the search (error 405)"*), never "nothing found".
- **Out:** **⧉ New version**, **Save** (PNG or JPG), **Copy** (Windows and Linux), **Share** (Android).
- **Drafts:** every change is kept, so an unfinished meme comes back after closing. Saved memes stay in **My memes**, ready to change again.
- **Updates:** *Check for updates* (Android: pull down); installed only when you press Update. *Check for updates when the app opens* is optional. *Install right away when I press Check for updates* (Settings → Updates, off) installs a version that a check you started finds.
- **Your look:** Light, Dark and AMOLED themes, text size, tray options and *Start with Windows* (Linux: *Start when I sign in*), all off. On Linux the tray icon needs AppIndicator support (on GNOME, an extension).

**Everything starts off.** Every switch in Settings is off the first time you open it, and the app doesn't go online until you press something. The theme follows your device's light / dark setting until you pick one.
Text-box styles (ALL CAPS, outline, shadow), Save as JPG, Sharper small memes and the template suggestions start off too.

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

## Where your files go

Your memes go in your own Windows account's folder, `C:\Users\<you>\aGolden\aGoldenMeme\Files` (Linux: `~/aGolden/aGoldenMeme/Files`), made when the first one is saved. Only your account can open it, so each account on a shared PC has its own. A folder an earlier version used that still holds files keeps being used (nothing moves by itself). **Settings → Saving → Change…** picks another folder; **Use the default** goes back. When you change it, the app asks whether to move what's already saved: nothing moves from a folder you picked (only from its own Files folder); anything else in that folder stays, and if there's nothing of its own, nothing is asked. Settings → **This app's folder** → **Open** shows where the app itself is.

## What it touches on your PC

### Windows
| | |
|---|---|
| **Reads** | The pictures you open, paste or drop in. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenMeme\Files` (saved memes) and `%APPDATA%\aGoldenMeme` (drafts, My memes, My templates, favorites, settings, the AI models once downloaded, your Claude key if you add one). |
| **Changes to Windows** | Only if you turn on *Start with Windows*: one entry in your user's startup list (Task Manager → Startup apps), removed when you turn it off. |
| **Administrator rights** | Never asked for. |

### Linux
| | |
|---|---|
| **Reads** | The pictures you open, paste or drop in. |
| **Writes** | `~/.config/aGoldenMeme` (drafts, My memes, My templates, favorites, settings, the AI models once downloaded, your Claude key if you add one), and `~/aGolden/aGoldenMeme/Files` (saved memes). While an update you chose installs: the new `.AppImage` is downloaded next to the one you run and renamed over it. |
| **Changes to your system** | Only if you turn on *Start when I sign in*: one file in `~/.config/autostart`, removed when you turn it off. |
| **Administrator rights** | Never asked for. |

### Android
| | |
|---|---|
| **Reads** | The pictures you open, paste or share to it. |
| **Writes** | `Pictures/aGoldenMeme` (saved memes) and its own private storage. |
| **Permissions** | Internet; install its own updates (Android asks). |

## What it sends over the internet

**By itself:** nothing. It only checks for updates when you press *Check for updates* (Windows and Linux; or pull down on Android), or each time it opens if you turn on *Check for updates when the app opens*. It never installs by itself: you press Update, unless you turn on *Install right away when I press Check for updates* (then a check you start installs what it finds).

- **On Windows,** the built-in spell checker is off, so no spelling dictionary is downloaded when the app opens.

Everything else happens only when you use the feature:

- **Templates (off until you turn them on):** `api.imgflip.com`, `i.imgflip.com`, `imgflip.com`: the popular list and pictures with *Show the popular templates*, and related templates in the editor with *Show related templates in the editor*. Nothing of yours is sent.
- **✨ Ask Claude, "More like this" (optional, off by default):** what you typed and small copies of template pictures to `api.anthropic.com`, with your own Claude API key.
- **✂️ Erase & cut out:** the first time, the app asks *"This downloads about 72 MB once, from huggingface.co. Continue?"*. Only after **Download** it gets the background remover *briaai/RMBG-1.4* (about 44 MB) and the eraser *MI-GAN* (about 28 MB) from `huggingface.co` (served from its file host `us.aws.cdn.hf.co`), keeps them, and never asks again. **Cancel** downloads nothing. The AI engine itself (ONNX Runtime Web) is built into the app. Your pictures stay on your device.
- **🔍 Sharper copy:** only when you press it: **your picture** (a copy up to 1400 px) goes only to the search engines you ticked in Settings (Yandex, Google Lens, Bing, TinEye (through its results address, `tineye.com/api/v1/result_json/`), SauceNAO, IQDB; none is ticked at first). The pages and pictures they find are then opened and downloaded to compare with yours.
- **Update checks:** `api.github.com`: this repo's newest release, and its download when you press Update.

That's the complete list of addresses in the code. There's no account, no ads, no analytics and no log server. A Claude API key, if you add one, stays on your device and goes only to `api.anthropic.com` (each answer costs a few cents on your own Claude Console account).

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

> ⚠️ **Reset the app** and **Uninstall and delete its settings** can't be undone: they delete your drafts, **My memes**, **My templates**, favorites and the downloaded AI models (memes you saved stay). Plain **Uninstall** keeps them, so you get them back if you install the app again.

**From the app:** Settings → **Danger zone** (dark red, folded until you open it). Press a button 3 times, then the app asks once more and shows what will be deleted; nothing happens unless you say Yes. **Reset the app** deletes its settings and opens it again; **Uninstall** removes the app's own file (or, in an unzipped copy, only the files on its own list that are still exactly as built: same name, size and SHA-256), its Start menu shortcuts and starting with Windows; **Uninstall and delete its settings** does both. Folders go only if nothing else is left in them. One plain, visible command window does what only works once the app has closed. Files you saved with it always stay. On Android, Uninstall opens Android's own uninstall screen.

**By hand:**

**Windows:** Close it (also from the tray), delete `aGoldenMeme.exe`, then `%APPDATA%\aGoldenMeme` (drafts, memes, models). Saved memes stay in `C:\Users\<you>\aGolden\aGoldenMeme\Files`.

**Linux:** Close it (also from the tray) and delete `aGoldenMeme.AppImage`, then `~/.config/aGoldenMeme`. Saved memes stay in `~/aGolden/aGoldenMeme/Files`. If you turned on *Start when I sign in*, turn it off first (or delete its file in `~/.config/autostart`).

**Android:** uninstall it like any app (long-press its icon → Uninstall); its data goes with it.

## Notes

- Windows 10 / 11 (64-bit), Linux (64-bit) and Android 10 or newer.
- The popular templates are other people's pictures, shown from imgflip.com; respect their rights when you share.
- Fonts in `web/fonts` are open fonts (SIL Open Font License, see `web/fonts/LICENSES.txt`).
- The AI engine in `web/ort` is ONNX Runtime Web (MIT licence, see [ONNXRUNTIME-LICENSE.txt](ONNXRUNTIME-LICENSE.txt)).
- A hobby project, provided as is, without warranty.
- Found a bug? [Open an issue](../../issues/new/choose) (keep personal details out of it). A security problem? See [SECURITY.md](.github/SECURITY.md).

## What changed

See [CHANGELOG.md](CHANGELOG.md). Each release also lists the files changed since the one before, with a link to the line-by-line comparison.

## Licence

[MIT](LICENSE).

## About

Makes memes on Windows, Linux and Android, in the style of imgflip's generator: templates, text, pictures, drawing. No account, no tracking.
