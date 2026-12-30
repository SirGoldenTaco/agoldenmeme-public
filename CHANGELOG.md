# What changed in aGoldenMeme

Newest first. Each release on GitHub also lists the files changed since the one before.

## 1.17.0

- **New: moving memes.** Open, paste or drop a GIF (animated WebP and PNG too) and it keeps moving in the editor, as the picture itself or added on top. Text, drawings, Crop, Turn and Space work on it. The **GIF** tool has play and pause, start and end, speed, size and **Make it a still picture**, and a text can show for a part of it only. **Save GIF** makes the file on your device; **Under 10 MB** keeps it small enough for Discord. **Copy** saves it and puts it on the clipboard, ready to paste in a chat (Windows, with a small helper program built from its source in the same GitHub build; Linux needs `wl-clipboard` or `xclip`). Erase & cut out and Sharper copy work on still pictures only.
- **Lists, made easier.** The list is on the left and its picture stays in sight on the right. **+ Line**, **+ Sub-line** and **+ Section** are on top, and ⋮⋮ drags a line, a sub-line or a whole section to another place (or **Alt + ↑ ↓**). **Enter** goes to the next line; **Tab** on an empty line makes it a sub-line. The look is in five tabs: Looks, Layout, Text, Colours and Sections.
- **New in Lists: sub-lines.** A line can have small lines of its own under it, below each other or in one line. **Small texts → sub-lines** splits a text like "one | two | three". Copying as text and pasting keep them.
- **New in Lists: Line length.** Auto keeps the picture from getting much wider than it is tall; or choose no limit, or your own number of letters.
- **New window (Windows and Linux).** The app draws its own window now: the name, the menu and the window buttons hang from the frame, in place of the plain title bar. Moving it, resizing it and dragging it to an edge of the screen work as before. The one difference on Windows 11: resting the mouse on the maximize button no longer shows its layout choices; **Win + Z** still does.
- **New: Motion** (**Settings → Display → Motion**): Full, Calm or Off. Buttons light up as the mouse comes near, pages slide the way you go, and pop-ups open from the button you pressed. It starts **Off**, and stays off while your system's own animations are off.
- **New: Settings → Suggest or report a bug.** Two buttons open this app's page on GitHub in your browser, with the app's version and your system filled in. You write and send it yourself; the app sends nothing.
- **Easier to look at:** in the Light theme the squares around a picture in the editor are light grey now instead of black and white.

The lists you made stay as they are. One thing can newly go online, and only when you do it with Internet on: a GIF you paste or drop from a web page, or a link to one, is fetched from there. Every new setting starts off.

## 1.16.0

- **On a phone, download this version by hand once.** In 1.15 and before, *Check for updates* on Android could miss a newer version. From this one on it finds them again. (Windows and Linux weren't affected.)
- **New: the Lists tab.** Turns a list into a small, sharp picture for a chat. Type the lines or paste a whole post: the title, headings, names, small text, counts, order and note are read. Sections go below each other or side by side, each with its own marker and colour. Five layouts, 1 to 4 columns, fonts, colours and frames, or **🎲 Surprise me** for one of 100 ready-made designs (no AI, nothing online). Copy or save the picture, or copy it as text. **Undo** also brings a deleted list back, and **Keep this look** saves a style for the next list.
- **With an AI picked: ✨ Make a look and ✨ AI surprise** design a look for your list. The AI gets your description, the present look, the number of lines and how long the texts are; never the names, the small texts or the title. No AI is picked at first.
- **Android: the new look.** Flat panels and line icons, with the tabs at the bottom, or down the side on a tablet.
- **New on Android: Backup, off.** Copies of this app's settings in the app itself, in a folder you pick, or on your own server (WebDAV / Nextcloud). **Compare** shows what's different; **Bring back** puts a copy back.
- **Fixed on Android: a black page** on phones whose Android System WebView is old, and sometimes after Android restarted the screen.
- **A new version opens as the new version (Windows),** also when an older one is still open. Before, it started the old one again; now the app asks to close the older one first.
- **Fixed (Windows): the taskbar icon no longer goes blank after an update.** Windows took the icon from a Start menu entry that pointed at the old version's temporary folder. The entry now follows the .exe you keep, and starts the app again when you click it.
- **Windows' firewall keeps its answer after an update** (from this version on): every version unpacks to the same folder, so it's asked at most once more.
- **Backup:** one button per copy; Bring back shows first what would change. With WebDAV / Nextcloud, your devices list each other's copies, and only the number of copies you chose is kept there.
- **Fixed:** the switch *Use AI for "More like this" and related templates* works again.
- **Fixed:** the ✕ on a meme in My memes asks before it deletes, on narrow windows too.
- **Easier to read:** in the Light theme every button can be read, and the main button of a pop-up is gold in every theme.
- **Settings say things once:** doubled rows, buttons and lines are gone.
- **Languages:** Lists is in all 15 languages, and so are the Danger zone's questions on Android. The names you give your lists and looks are never translated.
- **Clean-up:** code nothing used any more is gone.

No new internet connections that start by themselves, and every new setting starts off.

## 1.15

- **Fixed: Check for updates works while Internet is off.** Internet (Settings → AI/Internet) starts off, and while it was off the update check was refused too, though the app says update checks still work.
- **Phone and tablet:** at big text on a small phone the tools and text boxes can be reached again (the picture keeps to half the space under a tighter top row); tabs, start buttons and templates two to a row with the search on its own row; on a tablet the editing column sits beside the picture.
- **Clean-up:** the app's files no longer carry the private build's own look-check tool, two code notes that named another app of the author's, or two unused text lines ("Sign in", "Username") left from a feature that isn't in this app.
- **Languages:** many messages, tooltips and settings that still showed in English are now translated in all 14 other languages (with a local AI model, then checked).

No new internet connections, and every setting stays off.

## 1.14

- **New: ✂ Crop.** Drag a frame on the picture, or pick a shape (Free, 1:1, 4:3, 16:9, 9:16). **Cut off plain edges** trims empty borders in one press.
- **New look on a computer:** templates on the left, the meme in the middle, the text boxes on the right. **My memes** is a table with a big preview. The tabs sit in the top row as one strip of buttons, with Settings and Check for updates on the right. With big text the top row stays one row: the app's own things shorten first, then Check for updates and Settings become icons.
- **New: Settings → AI/Internet** (replaces *Show AI features*). **Internet** starts off: while it's off, the popular templates, imgflip search and related templates, Sharper copy and the first download of the eraser and background remover don't go online, and the app says why (update checks have their own switches). **Who answers ✨** starts at **Off**. You can pick **Claude** (your own key), **OpenRouter** (your own key), **Other service** (an OpenAI-compatible address and key you type) or **On this PC (Ollama)**, where nothing leaves your computer. Tick several and each ✨ asks which one answers. *Ask Claude* is now **Ask AI**.
- **New: Backup (off).** The save icon next to Settings. It copies the app's settings to a folder, a USB key or WebDAV / Nextcloud (only while Internet is on), each change, once a day or only when you press. You can lock it with a password, compare and bring a copy back. Bringing back only writes the app's own setting names.
- **New: Settings → Logs.** The app keeps a short list of its own errors on this computer only. Nothing is sent. **Export my logs** takes out personal details first and shows you the copy.
- **New: Settings as a board** on a wide window: every group a card in 2 or 3 columns, one search on top that also finds near matches. **Where the app is** shows the .exe (AppImage) with **Show** and **Move…**.
- **New: open a picture from outside.** Open a picture with aGoldenMeme (or drop it on the .exe), also while the app is already open.
- **Press a picture preview** to see it bigger.
- **The "Made with" line** on shared memes is drawn in the app's own look: a dark plate with a gold edge and the icon. Still off until you tick it.
- **Start setup:** a path of steps you can jump along, each step's settings as large cards with what you changed and **Undo**, Back and Next always in view.
- **Check for updates:** the update screen pins what is happening now above the list. A download that is cut off or isn't the app is refused, and so is one when the disk is full.
- **Big text and narrow windows:** 150% and 200% text counts as a narrower window when picking the wide or stacked look; messages, pop-ups and Settings stay inside the window.
- **Touch screens:** swipe left or right to change tabs (on Android also along the tab bar at the bottom).
- **Fixed:** the name bar said Windows on a Linux computer.

New internet connections only when you turn them on: WebDAV backups (Internet starts off) and the AI choices you pick (AI starts at Off). Every setting stays off.

## 1.13

- **New: "Made with" link, off.** A tick box **Add a "Made with" link** next to the share buttons. Ticked: a meme picture you save, copy or share (PNG, JPEG, WebP) gets a small dark box in its bottom-right corner: "Made with aGoldenMeme · github.com/SirGoldenTaco/agoldenmeme-public". Animated GIFs and videos are left as they are.
- **Languages:** the app now shows itself in 15 languages. It opens in your device's language when it has it, in English otherwise; Settings → Language changes it. Translated with a local AI model and checked; nothing is translated online.
- **Force close asks first:** if you open a second copy and choose Force close while the open copy runs as administrator, a pop-up now says Windows PowerShell would be started once, without a window, to ask Windows for administrator rights, and does it only after **Yes**. Since version 1.12 this step ran without that pop-up (Windows' own administrator prompt still asked first), and the page didn't mention it; the page now does.
- **Top row:** a thin line now sits after the platform name (Windows, Linux…), so the platform isn't taken for a tab. It stays halfway between the name and the first tab, also with bigger text.
- **Fixed: Settings could flicker.** Settings kept redrawing itself: the app rewrote its name and version in the top-left corner after every change on the page, and the rolling aGoldenHub line woke the Settings sections every few seconds. Both now happen only when something really changes, so Settings stays still.

No new internet connections, and every setting stays off.

## 1.12

- **New layout: nothing folds any more.** Every group of Settings and every card with a title is always open: no fold arrows, no Expand all / Collapse all. Two things stay folded on purpose: the Danger zone and the language list. Cards sit in columns, as many as fit (one on a narrow window, up to four on a wide one, never more columns than cards), and Settings uses the same columns, with its search box. Text and search boxes now have the app's own look instead of the system's.
- **New: Settings → Show AI features (off at first).** Until you turn it on, nothing about AI shows anywhere in the app, every AI setting is off and nothing is sent to an AI; the start setup shows only this switch While it is off, the template search box's hint no longer mentions AI ("Search templates").
- **The app can be asked to close itself.** When [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) updates, uninstalls or closes this app while it is open, it leaves a small note file (`quit.txt`) in this app's own `Settings` folder; the app sees it within half a second, deletes it and quits the normal way. **Force close**, when you open a second copy, uses the same note first, so it also works when the open copy runs as administrator. Nothing is read from the note and nothing goes online.
- **Update checks no longer count against GitHub's hourly limit.** The newest version is read from where this repo's plain "newest release" address on `github.com` points, and the download uses the file's plain link (before: `api.github.com`). If GitHub ever answers "too many", the app tells you the time to try again.
- **Removed:** unused code: the error-log calls, and code that handled the names of the developer's own copies of the apps. None of it did anything in this public copy.

No new internet connections (the update check now asks `github.com` instead of `api.github.com`), and every setting stays off.

## 1.11

- **Settings: search, Expand all, Collapse all.** Under the Settings title, a search box keeps only the groups of settings that hold the words you type (what you type stays in the app: nothing is saved or sent), and two buttons open or fold every group at once. While you search, a matching group is shown open even if it was folded.
- **Fixed: the aGoldenHub bar sat over the start setup.** With the bar turned on, it covered the setup's own buttons at the bottom. The bar now stays hidden until the start setup is closed.
- **Fixed: on a wide window, a start-setup step could squeeze into a narrow column,** with a second "Settings" title above it. In the start setup there is one column now, and no extra title or search row.
- **Fixed: on a wide window, Settings could leave a column almost empty.** A group of cards that the page keeps together counted as one block, so it all went to one column. Each card is placed by itself now.
- **(Windows) The open app can be asked to come to the front.** When [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) is used and you click this app there while it is already open, and Windows won't let the Hub bring the window up itself (the app sits in the tray, for example), the Hub leaves a small note file, `raise.txt`, in this app's own settings folder; the app sees it within half a second, deletes it, and brings its window up. No second copy is started for it. Nothing is read from the note and nothing goes online.

No new internet connections, and every setting stays off.

## 1.10

- **The app uses the window's whole width** and adapts when you resize it, on every tab. Settings shows its cards in two or three columns on a wide window and in one on a narrow one.
- **Pop-ups are easier to read:** a line under the app's name, a bigger title and bigger buttons; files and folders are shown in their own boxes; a short text no longer gets a scroll bar.
- **Fixed: an empty tick box in pop-ups** that have no tick box.
- **The Quit question has a tick box: Don't ask again.** Ticking it and pressing Quit turns **Ask before quitting** off; Settings turns it back on. No other pop-up has it.
- **Fixed: Settings could show a group meant for another device** (a phone-only group on the PC).
- **A message was reworded:** when the clipboard can't be read, the app now says "Paste with the keyboard instead, or drop the picture on the window." (Three antivirus engines flagged the 1.9 Windows .exe by a pattern check for fake "prove you're not a robot" pages; this wording, next to the app's clipboard code, is the likely reason. Whether it was is known only once the new .exe is scanned.)

No new internet connections, and every setting stays off.

## 1.9

- **Changed: everything the app keeps is in one folder,** `C:\Users\<you>\aGolden\aGoldenMeme` (Linux `~/aGolden/aGoldenMeme`): `Settings`, `Files` and, if it needs one, its helper program in `bin` (checked against its SHA-256 before every start). Your settings are moved there once from `%APPDATA%\aGoldenMeme` (Linux `~/.config/aGoldenMeme`); the old folder is removed only after the copy is checked.
- **Changed:** the .exe and the AppImage run from any folder, and you can move them any time; the app never moves itself.
- **Changed: your Claude API key is kept encrypted** (Windows: DPAPI; Linux: the system keyring, or only while the app runs if there's none; Android: the Android Keystore). One kept in plain text by an earlier version is encrypted the first time it's read.
- **Changed: Danger zone.** **Uninstall** now also removes the app's settings, and **keeps your saved files** unless you tick **Also delete my saved files (N files, X MB)** (unticked). **Reset the app** empties only its settings. A folder you picked yourself always stays.
- **Changed (Android):** files you save go to `Documents/aGoldenApps/aGoldenMeme` (older folders are moved there once); on Android, ticking the Uninstall box deletes them right away, even if you then cancel Android's own uninstall.
- **Changed:** every pop-up is the app's own, in its look. A command window (while an update installs, or for Reset / Uninstall) is announced first by a pop-up saying what it does.
- **New: Settings → aGoldenHub:** a card showing one of the other public aGolden apps, with a link to [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), and **Show the aGoldenHub bar at the bottom of the app** (off). Plain links: nothing is loaded or sent.
- **Changed: Settings** is one panel with a card per group; each group's title folds it (remembered on this device).
- **Fixed:** opening the app right after closing it no longer says it's already open: it waits a few seconds and opens.

No new internet connections, and every setting stays off (the new aGoldenHub bar too).

## 1.8

- **Fixed:** the Claude features stopped working with the newest Claude models (an error saying "tool_choice: type tool and any are not supported for this model"). They work again; nothing more about you is sent.
- **Changed:** when there's only one file to move, the question says "Move it" / "Leave it where it is".

## 1.7

- **⚠ Fixed: changing the files folder could move files that weren't the app's.** In 1.6, after you had picked a folder of your own in Settings → Saving, changing the folder again offered to move **every** file in that folder, not only this app's. If you pressed **Move them**, those files were moved (never deleted) into the folder you switched to: look there to put them back. Now nothing moves from a folder you picked (everything only from the app's own Files folder); anything else in a folder you picked stays, and if there's nothing of its own, nothing is asked.
- **New:** Settings → **This app's folder** (where the app is installed), with **Open**.
- **Changed: where your memes go** (Windows and Linux): your own `C:\Users\<you>\aGolden\aGoldenMeme\Files` (Linux `~/aGolden/aGoldenMeme/Files`), made when the first one is saved, so each account on a shared PC has its own. A folder an earlier version used that still holds files keeps being used: nothing moves by itself.
- **Changed:** **Check for updates** says why GitHub said no (its hourly limit for your network, no release yet, or a refused request) instead of a general error.
- **Fixed:** the *Saved to…* message showed only the last part of the folder; it shows the whole folder.

Settings unchanged (all off). No new internet connections.

## 1.6

- **Fixed:** when opened from another app (for example [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)), the app could take that app's file for its own: its Danger zone showed the wrong file, and Uninstall or a self-update could have acted on it. It now always checks and uses its own file.

## 1.5

- **New: a Window card in Settings:** Minimize and Close to the system tray, Ask before quitting and Start with Windows, all off.
- **New: Start setup.** The first time you open the app, and once after this update, a short setup goes through every setting, one screen at a time. Nothing changes unless you change it; **Skip the start setup** leaves everything as it is. Settings → Start setup → **Run the start setup again** shows it again.
- **New, off: Ask before quitting.** The X (when it doesn't close to the tray) and **Quit** ask first.
- **New: Settings → Danger zone** (folded until you open it): **Reset the app**, **Uninstall** and **Uninstall and delete its settings**. Each button must be pressed 3 times, then the app asks once more and shows what will be deleted. Uninstall removes the app's own file, its own folder in `%LOCALAPPDATA%\Programs` if it was installed there (in an unzipped copy: only the files on the app's own list, written when it was built, that are still exactly as they were: same name, size and SHA-256), its Start menu shortcuts and starting with Windows. Folders go only if nothing else is left in them. What only works once the app has closed is done by one plain, visible command window; no script file, nothing hidden. Files you saved with the app always stay. On Android, Uninstall opens Android's own uninstall screen (the app asks for permission to show it, nothing more).
- **Your files go to `Documents\aGoldenMeme`** (Linux: `~/Documents/aGoldenMeme`) unless you pick another folder (before: Downloads). A folder used before stays in use while it has files in it. On Android they go to Documents/aGoldenMeme too.
- **Fixed:** the top bar is readable in the Light theme.

No new internet connections.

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
