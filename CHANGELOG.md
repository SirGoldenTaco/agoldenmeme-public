# What changed in aGoldenMeme

Newest first. Each release on GitHub also lists the files changed since the one before.

## 1.4

- **Fixed: 🔍 Sharper copy:** TinEye searches work again (TinEye's search page stopped accepting a picture; the app now uses TinEye's own results address).
- **An engine that refuses a search now says so** (for example "TinEye refused the search (error 405)"), or that it asks for a robot check or couldn't be reached, instead of "nothing found".

## 1.3

- **New: Linux (64-bit).** Download `aGoldenMeme.AppImage` from the release, make it runnable and open it; nothing to install, no administrator rights. Built by GitHub on its own Linux machine, with its SHA-256, a build attestation and a VirusTotal scan on the release page, like the Windows and Android files. Copy works on Linux too; memes save to `~/Downloads/aGoldenMeme`.
- **New, off: Start with Windows** (Linux: **Start when I sign in**). On: it opens hidden when you sign in (in the tray if one of the tray switches is on). Off: nothing is added to your startup list.
- **New, off: Install right away when I press Check for updates** (Settings → Updates). On: a new version found by a check you start installs at once. Off (the default): the app only says what it found and waits for you to press Update.

## 1.2

- **Fixed:** the AI tools' download size now matches everywhere: about 72 MB once (44 MB for Remove background and 28 MB for Erase), from huggingface.co, only after you press Download.

## 1.1 — first public release

- **First public release:** make memes from your own or pasted pictures, a blank canvas or a collage, or popular templates from imgflip.com (optional, off until you turn them on); My templates and favorites.
- **Everything starts off:** every switch is off until you choose it, and the app doesn't go online until you press something.
- **Find templates:** search, or describe the meme and Ask Claude (optional, with your own Claude API key).
- **Text boxes:** move, resize and turn, with fonts, colour, outline, ALL CAPS, shadow, alignment and see-through.
- **More tools:** add pictures, draw, add space, turn or mirror, undo / redo, zoom.
- **✂️ Erase & cut out:** two small open AI models that run on your device; the app asks before downloading them once (about 72 MB from huggingface.co), and Cancel downloads nothing. The AI engine is built in.
- **🔍 Sharper copy:** finds bigger copies of your picture through the reverse image search engines you tick (none at first); your picture goes only to those, only when you press it.
- **Out:** New version, Save (PNG or JPG), Copy (Windows), Share (Android); drafts that come back after closing; My memes.
- **Updates:** only when you press Check for updates (or pull down on Android), or when it opens if you turn that on; installed only when you press Update.
- **Your look:** Light, Dark and AMOLED themes (follows your device until you pick one), text size, tray options (Windows). On Windows the spell checker is off.
