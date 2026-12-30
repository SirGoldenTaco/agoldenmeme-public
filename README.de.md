<!-- source-sha256: c1add89e77b8ad08a844bc9ac0256113990db242ca3660656a09ca005f8ba61f -->
> Diese Seite wurde maschinell übersetzt und kann Fehler enthalten. Maßgeblich ist die englische Seite: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenMeme" width="100%"></p>

# aGoldenMeme

Erstellt Memes auf Windows, Linux und Android, im Stil des imgflip-Generators.

Frei und Open Source. Die Downloads werden von GitHub aus dem Code in diesem Repository erstellt, und du kannst das selbst überprüfen (siehe [Selbst überprüfen](#checking-it-yourself)).

## Sprachen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 Sprachen: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 und 繁體中文. Alle außer Englisch wurden mit einem lokalen KI-Modell übersetzt und anschließend
geprüft: Einige Zeilen können auf Englisch bleiben oder etwas steif klingen. Korrekturen sind willkommen (Issue eröffnen).

Die App öffnet sich in der Sprache Ihres Geräts, sofern diese verfügbar ist, andernfalls auf Englisch. **Einstellungen → Sprache** ändert dies jederzeit: ein einklappbares Menü mit einer Suchbox, in der jede Sprache in ihrer eigenen Bezeichnung geschrieben steht. Jeder Text befindet sich in der App selbst (`web/lang/`): nichts wird online übersetzt und nichts wird heruntergeladen.

## Besonderer Dank

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): menschliches Gehirn, Tests & Ideen
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menschliches Gehirn, Tests & Ideen
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menschliches Gehirn, Tests & Ideen
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menschliches Gehirn, Tests & Ideen

## Vorschau

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-editor-dark.png"><img src="docs/screenshots/meme-editor-dark.png" width="420" alt="Der Editor"></a><br><b>Der Editor</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-editor-light.png"><img src="docs/screenshots/meme-editor-light.png" width="420" alt="Helles Design"></a><br><b>Helles Design</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-settings-dark.png"><img src="docs/screenshots/meme-settings-dark.png" width="420" alt="Einstellungen (jede Option)"></a><br><b>Einstellungen (jede Option)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-phone-amoled.png"><img src="docs/screenshots/meme-phone-amoled.png" width="220" alt="Auf Android (AMOLED)"></a><br><b>Auf Android (AMOLED)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-gif-dark.png"><img src="docs/screenshots/meme-gif-dark.png" width="420" alt="Bewegte Memes (GIF)"></a><br><b>Bewegte Memes (GIF)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-lists-dark.png"><img src="docs/screenshots/meme-lists-dark.png" width="420" alt="Listen"></a><br><b>Listen</b></td></tr>
</table>

<sub>Die Screenshots zeigen die eigene Oberfläche der App, erstellt aus diesem Code (das kleine *Web* / *Android*-Label neben dem Namen gibt den Vorschau-Modus an, in dem sie aufgenommen wurden). Stattdessen eines beliebten Templates wird eine leere Leinwand angezeigt, da diese Bilder anderen Personen gehören.</sub>

## Erster Start

Beim ersten Öffnen (und einmal nach einem Update) führt ein kurzes **Start setup** durch alle Einstellungen: ein Pfad aus Schritten, an dem du entlangspringen kannst, wobei die Einstellungen jedes Schritts als große Karten mit deinen Änderungen und **Undo** dargestellt werden; Zurück und Weiter sind immer sichtbar. Es ändert sich nichts, solange du nichts änderst; **Start setup überspringen** lässt alles so, wie es ist, und Einstellungen → Start setup → **Start setup erneut ausführen** zeigt es erneut an. **Vor Beenden fragen** (Einstellungen, aus) sorgt dafür, dass das X und Beenden zuerst fragen.

## Was es tut

- **Von allem starten:** eine beliebte Vorlage (oder 🎲 Zufällig; die beliebten Vorlagen stammen von imgflip.com und sind aus, bis du *Beliebte Vorlagen anzeigen* aktivierst), dein eigenes Bild, ein eingefügtes oder geteiltes Bild, eine leere Leinwand (quadratisch, breit, hoch oder Story, weiß oder schwarz) oder eine **Collage**. Behalte jedes Bild als eine deiner **Meine Vorlagen**; ★ Favoriten.
- **Vorlagen finden:** nach Name suchen oder den Meme beschreiben und **✨ KI fragen** (optional, mit der KI, die du in Einstellungen → KI/Internet wählst).
- **KI und Internet bleiben aus, bis du sie brauchst.** Einstellungen → **KI/Internet**: **Wer antwortet ✨** startet auf **Aus** (überall kein ✨-Button, nichts wird jemals an eine KI gesendet) und **Internet** startet aus (während es aus ist, gehen die beliebten Vorlagen, die imgflip-Suche und verwandte Vorlagen, 🔍 Schärfere Kopie und der erste Download des Radiergummis und Hintergrundentferners nicht online, und die App erklärt warum; Update-Prüfungen haben eigene Schalter). KI-Optionen: **Claude** (dein eigener Schlüssel), **OpenRouter** (dein eigener Schlüssel), **Anderer Dienst** (eine OpenAI-kompatible Adresse und ein Schlüssel, die du eingibst) oder **Auf diesem PC (Ollama)**, wo nichts deinen Computer verlässt. Häkele mehrere an und jede ✨-Anfrage fragt, welche antwortet.
- **Textfelder:** zum Verschieben ziehen, eine Ecke oder Seite ziehen zum Skalieren, den runden Griff zum Drehen; der Text schrumpft, um zu passen. Pro Feld: Schriftart, Farbe, Kontur, GROSSBUCHSTABEN, Schatten, Ausrichtung, durchsichtig.
- **Weitere Werkzeuge:** **+ Bild**, **Zeichnen**, **Leerzeichen** (ein leerer Streifen um das Bild), **Drehen** und spiegeln, **✂️ Zuschneiden** (einen Rahmen ziehen, oder Frei, 1:1, 4:3, 16:9 oder 9:16 wählen; **Einfache Ränder abschneiden** schneidet leere Ränder ab), Rückgängig / Wiederholen, Zoom.
- **Bewegte Memes:** Ein GIF (auch animiertes WebP und PNG) bewegt sich im Editor weiter, als Bild selbst oder darübergelegt. **GIF** hat Abspielen, Anfang und Ende, Tempo, Größe (**Unter 10 MB** passt in Discord) und **In ein Standbild umwandeln**; ein Text kann nur für einen Teil sichtbar sein. **GIF speichern** erstellt die Datei auf deinem Gerät. **Kopieren** legt es in die Zwischenablage, bereit zum Einfügen in einen Chat (Windows; Linux braucht `wl-clipboard` oder `xclip`).
- **✂️ Löschen & ausschneiden:** Hintergrund entfernen oder Dinge löschen, mit zwei kleinen offenen KI-Modellen, die **auf deinem Gerät** laufen. Beim ersten Mal fragt die App, bevor sie sie herunterlädt (siehe *Was es sendet*); **Abbrechen** lädt nichts herunter.
- **🔍 Schärfere Kopie:** findet die größte, schärfste Kopie deines Bildes im Web, über die umgekehrten Bildsuchmaschinen, die du wählst. Keine ist angekreuzt, bis du sie wählst (siehe *Was es sendet*). Wenn eine Maschine die Suche verweigert, einen Robot-Check verlangt oder nicht erreichbar ist, sagt die App das (zum Beispiel *„TinEye verweigerte die Suche (Fehler 405)“*), nie „nichts gefunden“.
- **Listen:** macht aus einer Liste ein kleines, scharfes Bild für einen Chat. Zeilen eintippen oder **Einfügen…** (ein Name pro Zeile oder ein ganzer Beitrag: Titel, Überschriften, Namen, kleiner Text, Anzahlen, Reihenfolge und Notiz werden gelesen). Abschnitte stehen untereinander oder nebeneinander, jeder mit eigenem Zeichen und eigener Farbe. Wähle die Anordnung (eine Zeile, zwei Zeilen, Karten, Etiketten, nur Namen), 1 bis 4 Spalten, Schrift, Farben und Rahmen oder drücke **🎲 Überrasch mich** für eines von 100 fertigen Designs (ohne KI, nichts online). **Bild kopieren**, **Speichern** oder **Als Text kopieren**; **Rückgängig** holt auch eine gelöschte Liste zurück, und **Diesen Look behalten** merkt sich einen Look für die nächste Liste. Mit einer gewählten KI entwerfen **✨ Look erstellen** und **✨ KI-Überraschung** einen für dich. **+ Zeile**, **+ Unterzeile** und **+ Abschnitt** bauen sie von Hand auf, ⋮⋮ zieht alles an eine andere Stelle, und **Zeilenlänge** legt fest, wann eine Zeile umbricht.
- **Ausgabe:** **⧉ Neue Version**, **Speichern** (PNG, JPG oder GIF), **Kopieren** (Windows und Linux), **Teilen** (Android).
- **Entwürfe:** jede Änderung wird gespeichert, damit ein unvollendeter Meme nach dem Schließen zurückkehrt. Gespeicherte Memes bleiben in **Meine Memes** (auf einem Computer: eine Tabelle mit großer Vorschau), bereit, erneut geändert zu werden. Drücke eine Bildvorschau, um sie größer zu sehen.
- **Ein Bild von außen öffnen:** ein Bild mit aGoldenMeme öffnen (oder auf die .exe ziehen), auch wenn die App bereits offen ist.
- **Auf einem Computer:** Vorlagen links, der Meme in der Mitte, die Textfelder rechts. Die Tabs sitzen in der oberen Reihe, mit Einstellungen und Beim Öffnen der App nach Updates suchen rechts; bei großem Text bleibt die obere Reihe eine Reihe (die eigenen Elemente der App werden zuerst verkürzt, dann werden Beim Öffnen der App nach Updates suchen und Einstellungen zu Icons).
- **Einstellungen:** in einem breiten Fenster ist jede Gruppe eine Karte, in 2 oder 3 Spalten, mit einer Suche oben (sie findet auch ähnliche Treffer), und Updates und die Gefahrenzone unten quer. **Wo die App ist** zeigt die .exe (AppImage) mit **Anzeigen** und **Verschieben…** (Start mit Windows und die Verknüpfungen folgen ihr).
- **Sicherung (optional, aus):** das Speichern-Symbol neben Einstellungen. Eine Kopie der App-Einstellungen (deine Schlüssel nur in einer kopierten, mit Passwort gesperrten Version) geht an die Orte, die du wählst: **ein Ordner** (OneDrive-, Google Drive- oder Dropbox-Ordner funktionieren auch), **ein USB-Stick** (kopiert, wenn er eingesteckt ist) oder **WebDAV / Nextcloud** (nur wenn Internet an ist), bei jeder Änderung, einmal am Tag oder nur wenn du drückst. **Mit Passwort sperren** verschlüsselt die Kopie (AES-256-GCM, Schlüssel aus deinem Passwort mit scrypt); **Vergleichen** zeigt, was sich unterscheidet, und das Zurückbringen einer Kopie schreibt nur die eigenen Einstellungsnamen der App. Auf Android: ein Ordner deiner Wahl oder WebDAV / Nextcloud, und jede Kopie bleibt auch in der App.
- **Protokolle:** die App hält eine kurze Liste ihrer eigenen Fehler nur auf diesem Computer (`Settings\logs\errors.txt`, höchstens 512 KB, eine ältere Datei wird behalten; Zurücksetzen leert sie). Nichts wird gesendet. **Meine Protokolle exportieren** speichert eine Kopie, aus der zuerst persönliche Details entfernt wurden (dein Benutzername, der Name dieses Computers, dein Home-Ordner, E-Mail- und Internetadressen, Schlüssel) und zeigt sie an, bevor du sie speicherst.
- **Touchscreens:** nach links oder rechts wischen, um Tabs zu wechseln (auf Android auch entlang der Tab-Leiste unten).
- **Updates:** *Beim Öffnen der App nach Updates suchen* (Android: nach unten ziehen); nur installiert, wenn du auf Aktualisieren drückst. *Beim Öffnen der App nach Updates suchen* ist optional. *Sofort installieren, wenn ich auf Beim Öffnen der App nach Updates suchen drücke* (Einstellungen → Updates, aus) installiert eine Version, die eine von dir gestartete Prüfung findet.
- **Dein Look:** Light, Dark und AMOLED-Themen, Textgröße, Bewegung, Tray-Optionen und *Mit Windows starten* (Linux: *Beim Anmelden starten*), alles aus. Auf Linux benötigt das Tray-Symbol AppIndicator-Unterstützung (auf GNOME eine Erweiterung).

**Alles startet aus.** Jeder Schalter in den Einstellungen ist beim ersten Öffnen aus, und die App geht nicht online, bis du etwas antippst. Das Design folgt der Hell-/Dunkel-Einstellung deines Geräts, bis du eine auswählst.
Textfeld-Stile (GROSSBUCHSTABEN, Kontur, Schatten), Als JPG speichern, Schärfere kleine Memes, die Vorlagen-Vorschläge und der „Made with“-Link starten ebenfalls aus. **Einstellungen → KI/Internet:** **Internet** startet aus und **Wer antwortet ✨** startet auf **Aus**. **Backup** ist aus. Protokolle werden nur auf diesem Computer gespeichert.

## Herunterladen und ausführen

### Windows 10 / 11 (64-Bit)
1. Lade **`aGoldenMeme.exe`** von der [neuesten Version](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) herunter.
2. Führe es aus. Es muss nichts installiert werden.
3. Die Datei ist nicht code-signiert (das kostet jedes Jahr Geld), daher kann Windows die Meldung anzeigen: *„Windows hat deinen PC geschützt“*: Klicke auf **Weitere Informationen → Trotzdem ausführen**. Um sicherzustellen, dass die Datei tatsächlich aus diesem Code erstellt wurde, siehe [Selbst prüfen](#checking-it-yourself).

### Linux (64-bit)
1. Lade **`aGoldenMeme.AppImage`** von der [neuesten Version](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) herunter.
2. Mache es ausführbar: Rechtsklick → Eigenschaften → *Datei als Programm ausführen erlauben*, oder `chmod +x aGoldenMeme.AppImage`.
3. Öffne es. Nichts zu installieren, keine Administratorrechte erforderlich. Falls es sich nicht öffnet, starte es aus einem Terminal, um den Grund zu sehen; einige Systeme benötigen FUSE 2 für AppImages (Ubuntu 24.04 oder neuer: `sudo apt install libfuse2t64`).

### Android 10 oder neuer
1. Lade **`aGoldenMeme.apk`** von der [neuesten Version](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) auf dein Telefon herunter.
2. Öffne es und erlaube deinem Browser, Apps zu installieren, wenn Android danach fragt.
3. Installiere. Updates stammen ausschließlich aus diesem Repository.

Oder installiere es über [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), das jede aGolden-App installiert und aktualisiert.

Die .exe- und die AppImage-Datei können aus jedem beliebigen Ordner ausgeführt werden, in den du sie legst, und können jederzeit verschoben werden: Was die App speichert, befindet sich in
eigenem Ordner (siehe [Wo sie Dinge speichert](#where-it-keeps-things)), niemals daneben.

## Wo die App Dinge speichert

- **Windows:** Alles, was die App speichert, befindet sich in einem Ordner deines eigenen Windows-Kontos, `C:\Users\<you>\aGolden\aGoldenMeme`:
  `Settings` (Entwürfe, Meine Memes, Meine Vorlagen, Favoriten, ihre Einstellungen, die KI-Modelle nach dem einmaligen Download, deine KI-Schlüssel, falls du welche hinzufügst, `logs` mit der eigenen Fehlerliste der App), `Files` (deine gespeicherten Memes, sofern du keinen anderen Ordner wählst) und, falls die App ein Hilfsprogramm benötigt, `bin` (wird vor jedem Start anhand des
  SHA-256-Werts geprüft; es wird nichts aus einem temporären Ordner ausgeführt). Nur dein Konto kann darauf zugreifen, daher hat jedes Konto
  auf einem geteilten PC seine eigenen Daten.
- **Linux:** Gleiches gilt, unter `~/aGolden/aGoldenMeme`.
- **Android:** Einstellungen und Schlüssel bleiben innerhalb der App; Dateien, die du speicherst, werden in `Documents/aGoldenApps/aGoldenMeme` abgelegt (ältere Ordner werden einmalig dorthin verschoben; eine Datei, die Android nicht verschieben lässt, bleibt an ihrem Ort).
- **Die .exe (oder AppImage) kann in jedem beliebigen Ordner liegen** und jederzeit verschoben werden: nichts hängt davon ab, wo sie sich befindet. Sie wird
  nie von selbst verschoben.
- **Kommen Sie von einer früheren Version:** Ihre Einstellungen werden einmalig von `%APPDATA%\aGoldenMeme` (Linux `~/.config/aGoldenMeme`)
  hierher verschoben; der alte Ordner wird erst nach Überprüfung der Kopie entfernt. Ein Dateien-Ordner, der von einer früheren Version verwendet wurde und noch
  Dateien enthält, wird weiterhin genutzt (nichts wird von selbst verschoben).
- **Schlüssel und Passwörter (deine KI-Schlüssel sowie die WebDAV- und Backup-Passwörter) werden verschlüsselt gespeichert:** auf Windows mit dem eigenen Schutz deines Kontos (DPAPI), auf Linux im
  System-Keyring (ohne Keyring: nur während die App läuft, sodass du es beim nächsten Mal erneut eingibst), auf Android im Android Keystore.
  Ein Schlüssel, den eine frühere Version im Klartext gespeichert hatte, wird beim ersten Lesen verschlüsselt.

**Einstellungen → Wird gespeichert → Ändern…** wählt einen anderen Ordner; **Standard verwenden** kehrt zurück. Wenn du es änderst, fragt die App, ob bereits Gespeichertes verschoben werden soll: nichts wird aus einem von dir gewählten Ordner verschoben (nur aus dem eigenen Files-Ordner); alles andere in diesem Ordner bleibt erhalten, und falls es nichts Eigenes gibt, wird nicht gefragt. Einstellungen → **Wo die App sich befindet** zeigt an, wo sich die App selbst befindet, mit **Anzeigen** und **Verschieben…**.

## Was es auf deinem PC berührt

### Windows
| | |
|---|---|
| **Liest** | Die Bilder, die Sie öffnen, einfügen oder hereinziehen. |
| **Notizen von aGoldenHub** | Während die App läuft, sucht sie etwa zweimal pro Sekunde nach zwei kleinen Notizdateien in ihrem eigenen `Settings`-Ordner: `quit.txt`, die von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) hinterlassen wird, bevor es die App aktualisiert, deinstalliert oder schließt, oder von einer zweiten Kopie dieser App, wenn Sie deren **Force close** wählen (die offene Kopie schließt dann auf die normale Weise), und `raise.txt`, die von aGoldenHub hinterlassen wird, wenn Sie dort auf die App klicken, während sie bereits geöffnet ist (sie kommt in den Vordergrund). Die App löscht die Notiz und liest nichts daraus; sie löscht auch eine übrig gebliebene Notiz beim Start. Nichts wird online gesendet. |
| **Schreibt** | `C:\Users\<you>\aGolden\aGoldenMeme\Files` (gespeicherte Memes) und `C:\Users\<you>\aGolden\aGoldenMeme\Settings` (Entwürfe, Meine Memes, Meine Vorlagen, Favoriten, Einstellungen, die einmal heruntergeladenen KI-Modelle, Ihre KI-Schlüssel, falls Sie welche hinzufügen, verschlüsselt, und `logs`: die eigene Fehlerliste der App). |
| **Änderungen an Windows** | Nur, wenn Sie *Mit Windows starten* aktivieren: Ein Eintrag in der Autostartliste Ihres Benutzers (Task-Manager → Startprogramme), der entfernt wird, wenn Sie es deaktivieren. |
| **Administratorrechte** | Werden nie angefordert. |

### Linux
| | |
|---|---|
| **Liest** | Die Bilder, die Sie öffnen, einfügen oder hineinziehen. |
| **Schreibt** | `~/aGolden/aGoldenMeme/Settings` (Entwürfe, Meine Memes, Meine Vorlagen, Favoriten, Einstellungen, die KI-Modelle nach dem einmaligen Herunterladen, Ihre KI-Schlüssel, falls Sie welche hinzufügen, verschlüsselt, und `logs`: die eigene Fehlerliste der App) und `~/aGolden/aGoldenMeme/Files` (gespeicherte Memes). Während die von Ihnen gewählte Installation eines Updates läuft: Das neue `.AppImage` wird neben dem laufenden heruntergeladen und darüber umbenannt. |
| **Änderungen an Ihrem System** | Nur, wenn Sie *Beim Anmelden starten* aktivieren: eine Datei in `~/.config/autostart`, die entfernt wird, wenn Sie es deaktivieren. |
| **Administratorrechte** | Werden nie angefordert. |

### Android
| | |
|---|---|
| **Liest** | Die Bilder, die Sie öffnen, einfügen oder mit der App teilen. |
| **Schreibt** | `Documents/aGoldenApps/aGoldenMeme` (gespeicherte Memes) und den eigenen privaten Speicher. Nur bei eingeschalteter Sicherung: Kopien der Einstellungen im gewählten Ordner. |
| **Berechtigungen** | Internet; Installation eigener Updates (Android fragt nach). |

## Was über das Internet gesendet wird

**Von selbst:** nichts. Es prüft nur nach Updates, wenn du auf *Nach Updates suchen* drückst (Windows und Linux; oder auf Android nach unten wischst), oder jedes Mal beim Öffnen, wenn du *Beim Öffnen der App nach Updates suchen* aktivierst. Es installiert nie von selbst: Du drückst *Aktualisieren*, es sei denn, du aktivierst *Sofort installieren, wenn ich auf „Nach Updates suchen“ drücke* (dann installiert eine von dir gestartete Prüfung das, was sie findet).

- **Auf Windows** ist der eingebaute Rechtschreibprüfer deaktiviert, sodass beim Öffnen der App kein Rechtschreibwörterbuch heruntergeladen wird.

Alles andere geschieht nur, wenn du die Funktion verwendest:

- **Vorlagen (aus, bis Sie sie aktivieren):** `api.imgflip.com`, `i.imgflip.com`, `imgflip.com`: die beliebte Liste und Bilder mit *Beliebte Vorlagen anzeigen*, und ähnliche Vorlagen im Editor mit *Ähnliche Vorlagen im Editor anzeigen*. Es wird nichts von Ihnen gesendet.
- **Die KI, die Sie auswählen** (Einstellungen → KI/Internet, startet auf Aus), nur für **✨ KI fragen**, „Mehr wie dieses" und *KI für „Mehr wie dieses" und ähnliche Vorlagen verwenden*: was Sie eingegeben haben und kleine Kopien der Vorlagenbilder, mit Ihrem Schlüssel. **Claude:** `api.anthropic.com`; **OpenRouter:** `openrouter.ai`; **Anderer Dienst:** die Adresse, die Sie eingegeben haben; **Auf diesem PC (Ollama):** `127.0.0.1:11434`, die niemals Ihren Computer verlässt. In **Listen** senden ✨ Look erstellen und ✨ KI-Überraschung den beschriebenen Look, den jetzigen Look der Liste, wie viele Zeilen sie hat und wie lang die Texte sind; nie die Namen, die kleinen Texte oder den Titel.
- **WebDAV / Nextcloud**, nur wenn Sie die Sicherung mit einem WebDAV-Ort und Internet aktiviert haben: die Sicherungskopie, an die Adresse, die Sie eingegeben haben.
- **✂️ Löschen & ausschneiden:** Beim ersten Mal fragt die App: *„Dies lädt einmalig etwa 72 MB von huggingface.co herunter. Fortfahren?"*. Erst nach **Herunterladen** wird der Hintergrundentferner *briaai/RMBG-1.4* (etwa 44 MB) und der Radiergummi *MI-GAN* (etwa 28 MB) von `huggingface.co` (aus dessen Dateibereitstellung `us.aws.cdn.hf.co`) abgerufen, gespeichert und nie wieder abgefragt. **Abbrechen** lädt nichts herunter. Die KI-Engine selbst (ONNX Runtime Web) ist in die App integriert. Ihre Bilder bleiben auf Ihrem Gerät.
- **🔍 Schärfere Kopie:** nur wenn Sie darauf drücken: **Ihr Bild** (eine Kopie bis zu 1400 px) wird nur an die Suchmaschinen gesendet, die Sie in den Einstellungen ausgewählt haben (Yandex, Google Lens, Bing, TinEye (über dessen Ergebnisadresse, `tineye.com/api/v1/result_json/`), SauceNAO, IQDB; anfangs ist keine ausgewählt). Die gefundenen Seiten und Bilder werden dann geöffnet und heruntergeladen, um sie mit Ihren zu vergleichen.
- **Ein GIF von einer Webseite:** Wenn du eines einfügst oder ablegst, das im Browser kopiert wurde, oder einen Link dazu, und Internet an ist, wird das Bild von der Adresse dieser Seite geholt. Von dir wird nichts gesendet.
- **Aktualisierungsprüfungen:** `github.com`: wo die Adresse „neueste Veröffentlichung" dieses Repositories hinweist (das ist die neueste Version) und der direkte Downloadlink der Datei, wenn Sie auf Aktualisieren drücken. GitHub zählt weder das eine noch das andere gegen sein stündliches Limit; falls es jemals „zu viele" sagt, teilt Ihnen die App die Zeit mit, zu der Sie es erneut versuchen können.

- **Die aGoldenHub-Karte und -Leiste** (Einstellungen → aGoldenHub): Die Karte zeigt eine der anderen öffentlichen aGolden-Apps, mit einem Link zu
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **aGoldenHub-Leiste am unteren Rand der App anzeigen** (anfangs aus) fügt eine Leiste hinzu, die durch sie hindurchgeht. Beide sind
  einfache Links: Es wird nichts geladen oder gesendet, bis Sie auf einen klicken.

Das ist die vollständige Liste der Adressen im Code. Es gibt kein Konto, keine Werbung, keine Analysen und keinen Log-Server. Ein KI-Schlüssel, falls du einen hinzufügst, bleibt auf deinem Gerät und wird nur an die KI gesendet, der er zugeordnet ist.

## Pop-ups und Befehlsfenster

Jede Frage und jede Nachricht ist ein eigenes Pop-up der App, mit eigenem Erscheinungsbild. Ein Befehlsfenster wird nur in zwei Fällen angezeigt, und ein Pop-up innerhalb der App sagt dies zuerst mit, was es tut: während ein Update installiert wird (**Update to v…**, **Force update** oder **Install right away when I press Check for updates**: Die eigene Eingabeaufforderung von Windows wartet darauf, dass die App geschlossen wird, setzt die neue Version an die Stelle der alten .exe, öffnet die App erneut und schließt sich selbst) und für **Reset the app** / **Uninstall** im Danger zone (es beendet die Aufgabe, sobald die App geschlossen wurde).

**Force close** (wird angeboten, wenn eine zweite Kopie geöffnet wird, während bereits eine geöffnet ist): Wenn die geöffnete Kopie als Administrator ausgeführt wird und Windows das Schließen verweigert, sagt ein Pop-up dies und fragt zuerst. Erst nach **Yes** startet die App Windows PowerShell einmalig, ohne Fenster, um Windows um Administratorrechte zu bitten (Windows zeigt seine eigene Frage) und diese Kopie zu schließen; es wird nichts anderes ausgeführt. **No** lässt alles so, wie es ist.

Die Frage **Quit …?** (wird angezeigt, wenn **Ask before quitting** aktiviert ist) hat ein Feld **Don't ask again**: Wenn dieses Feld angehakt und **Quit** gedrückt wird, wird **Ask before quitting** deaktiviert, und Einstellungen schaltet es wieder ein. Kein anderes Pop-up hat ein solches Feld; die Danger zone und alles, was Dateien verschiebt oder löscht, fragt jedes Mal.

## Selbst prüfen

- **Der Code:** Alles, was die App ausführt, befindet sich in diesem Repository (`desktop/` und `web/` für Windows und Linux, `android/` für Android).
- **Von GitHub erstellt:** Jede Version wird von GitHub Actions aus diesem Code ([`.github/workflows/build.yml`](.github/workflows/build.yml)) auf den eigenen Maschinen von GitHub erstellt; nichts wird manuell hochgeladen. Jede Version benennt den Commit und verlinkt auf den exakten Build.
- **Signierte Attestationen:** GitHub signiert einen Nachweis darüber, welcher Build jede Datei erstellt hat. Mit der [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenMeme.exe -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.apk -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.AppImage -R SirGoldenTaco/agoldenmeme-public
  ```

- **SHA-256 und VirusTotal:** Jede Veröffentlichung listet den SHA-256-Hash jeder Datei auf und verlinkt deren VirusTotal-Scan (ca. 70 Antivirus-Engines).
- **Kein Log-Server:** Die App hat keine Adresse, an die sie Logs oder Berichte senden könnte.
- **Der Android-Signierungsschlüssel** gehört ausschließlich zu den öffentlichen Editionen von aGolden; sein Zertifikat benennt keine Person (`CN=aGolden public edition`).
- **Selbst bauen:** Fork das Repo und führe den *Build apps*-Workflow aus, oder auf deinem PC:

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

## Entfernen

> ⚠️ **App zurücksetzen** und **Deinstallieren** sind nicht rückgängig zu machen: Sie löschen deine Entwürfe, **Meine Memes**, **Meine Vorlagen**, Favoriten, die heruntergeladenen KI-Modelle und deren Einstellungen, einschließlich deiner KI-Schlüssel und des Fehlerprotokolls. **Von dir gespeicherte Dateien bleiben erhalten**, es sei denn, du aktivierst das Kästchen unten. Auch die Kopien des Backups (`Backups` sowie die von dir gewählten Speicherorte) bleiben erhalten: Lösche sie selbst, falls du sie entfernen möchtest.

**Über die App:** Einstellungen → **Gefahrenzone** (dunkelrot, eingeklappt, bis du sie öffnest). Drücke einen Button dreimal, dann fragt die App noch einmal nach und zeigt genau an, was gelöscht und was behalten wird; es passiert nichts, es sei denn, du bestätigst mit Ja.

- **App zurücksetzen** leert den `Settings`-Ordner und öffnet ihn erneut.
- **Deinstallieren** entfernt den `Settings`- und `bin`-Ordner, die Verknüpfungen und das automatische Starten mit Windows (Linux: bei der Anmeldung). Danach teilt die App dir mit, wo sich die .exe befindet (sie wird nur gelöscht, wenn sie sich im App-Ordner befindet; andernfalls musst du sie selbst löschen).
  **Von dir gespeicherte Memes bleiben erhalten**, es sei denn, du aktivierst **Auch meine gespeicherten Dateien löschen (N Dateien, X MB)** (standardmäßig deaktiviert). Ein von dir selbst gewählter Ordner bleibt immer erhalten. Der App-Ordner wird nur gelöscht, wenn nichts mehr darin enthalten ist.

**Manuell:**

**Windows:** Schließe die App (auch aus der Systemleiste) und lösche `aGoldenMeme.exe`, wo auch immer du sie abgelegt hast, dann `C:\Users\<du>\aGolden\aGoldenMeme` (der `Files`-Ordner darin enthält deine gespeicherten Dateien: behalte ihn, falls du ihn behalten möchtest). Falls du *Mit Windows starten* aktiviert hast, deaktiviere es zuerst.

**Linux:** Schließe die App (auch aus der Systemleiste) und lösche `aGoldenMeme.AppImage`, dann `~/aGolden/aGoldenMeme`. Falls du *Beim Anmelden starten* aktiviert hast, deaktiviere es zuerst (oder lösche die entsprechende Datei in `~/.config/autostart`). Ein Schlüssel, der in deinem System-Schlüsselbund gespeichert ist, bleibt dort, bis du ihn mit der Schlüsselbund-App deines Desktops entfernst.

**Android:** Einstellungen → Gefahrenzone → **Deinstallieren** (mit demselben Kästchen: Wenn aktiviert, werden deine gespeicherten Dateien in `Documents/aGoldenApps/aGoldenMeme` sofort gelöscht, selbst wenn du die Android-eigene Deinstallation anschließend abbrichst), oder deinstalliere die App wie jede andere (Icon lange drücken → Deinstallieren): Ihre Einstellungen und Schlüssel werden mit entfernt; Dateien, die du in `Documents/aGoldenApps/aGoldenMeme` gespeichert hast, bleiben erhalten.

## Hinweise

- Windows 10 / 11 (64-Bit), Linux (64-Bit) und Android 10 oder neuer.
- Die beliebten Vorlagen sind Bilder anderer Personen, angezeigt von imgflip.com; respektiere ihre Rechte, wenn du sie teilst.
- Die Schriftarten in `web/fonts` sind offene Schriftarten (SIL Open Font License, siehe `web/fonts/LICENSES.txt`).
- Die KI-Engine in `web/ort` ist ONNX Runtime Web (MIT-Lizenz, siehe [ONNXRUNTIME-LICENSE.txt](ONNXRUNTIME-LICENSE.txt)).
- Ein Hobbyprojekt, bereitgestellt wie es ist, ohne Gewährleistung.
- Einen Fehler gefunden? [Issue eröffnen](../../issues/new/choose) (persönliche Daten herauslassen). Ein Sicherheitsproblem? Siehe [SECURITY.md](.github/SECURITY.md). In der App: **Einstellungen → Idee vorschlagen oder Fehler melden** (öffnet diese Seite; die App selbst sendet nichts).

## Was sich geändert hat

Siehe [CHANGELOG.md](CHANGELOG.md). Jede Version listet außerdem die seit der vorherigen Version geänderten Dateien auf, mit einem Link zum zeilenweisen Vergleich.

## Lizenz

[MIT](LICENSE).

## Über

Erstellt Memes auf Windows, Linux und Android, im Stil des imgflip-Generators: Vorlagen, Text, Bilder, Zeichnen. Kein Konto, keine Verfolgung.
