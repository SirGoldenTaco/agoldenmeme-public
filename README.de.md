<!-- source-sha256: b27367153dd1f5dca47d83ebcba23bef2948785e5b0d5a867fd521d37c8d4fdc -->
> Diese Seite wurde maschinell übersetzt und kann Fehler enthalten. Maßgeblich ist die englische Seite: [README.md](README.md).

# aGoldenMeme

Erstellt Memes unter Windows, Linux und Android im Stil des imgflip-Generators.

Kostenlos und Open Source. Die Downloads werden aus dem Code in diesem Repository von GitHub erstellt, und Sie können das selbst überprüfen (siehe [Checking it yourself](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 Sprachen: Englisch, Französisch, Spanisch, Deutsch, Portugiesisch (Brasilien), Italienisch, Niederländisch, Polnisch, Russisch,
Ukrainisch, Türkisch, Japanisch, Koreanisch, Vereinfachtes Chinesisch und Traditionelles Chinesisch. Alle außer Englisch wurden mit einem lokalen KI-Modell übersetzt und dann überprüft: Einige Zeilen können auf Englisch bleiben oder etwas steif klingen. Korrekturen sind willkommen (öffnen Sie ein Issue).

Die App öffnet sich in der Sprache Ihres Geräts, falls vorhanden, andernfalls auf Englisch. **Einstellungen → Sprache** ändert diese jederzeit: ein einklappbares Menü mit einem Suchfeld, in dem jede Sprache in ihrem eigenen Namen angezeigt wird. Jeder Text befindet sich direkt in der App (`web/lang/`): Nichts wird online übersetzt und nichts heruntergeladen.

## Besonderer Dank

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): menschliches Gehirn, Tests & Ideen
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menschliches Gehirn, Tests & Ideen
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menschliches Gehirn, Tests & Ideen
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menschliches Gehirn, Tests & Ideen

## Vorschau

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-editor-dark.png"><img src="docs/screenshots/meme-editor-dark.png" width="420" alt="The editor"></a><br><b>Der Editor</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-editor-light.png"><img src="docs/screenshots/meme-editor-light.png" width="420" alt="Light theme"></a><br><b>Helles Design</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-settings-dark.png"><img src="docs/screenshots/meme-settings-dark.png" width="420" alt="Settings (every option)"></a><br><b>Einstellungen (alle Optionen)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-phone-amoled.png"><img src="docs/screenshots/meme-phone-amoled.png" width="220" alt="On Android (AMOLED)"></a><br><b>Auf Android (AMOLED)</b></td></tr>
</table>

<sub>Die Screenshots zeigen die eigene Benutzeroberfläche der App, die mit diesem Code erstellt wurde (die kleine *Web* / *Android*-Beschriftung neben dem Namen zeigt den Vorschaumodus an, in dem sie aufgenommen wurden). Anstelle einer beliebten Vorlage wird eine leere Zeichenfläche angezeigt, da diese Bilder anderen Personen gehören.</sub>

## Erster Start

Wenn Sie die App zum ersten Mal öffnen (und einmal nach einem Update), führt ein kurzer **Ersteinrichtungsprozess** Sie durch jede Einstellung, jeweils auf einem eigenen Bildschirm. Nichts ändert sich, es sei denn, Sie ändern es selbst; **Ersteinrichtung überspringen** lässt alles unverändert, und Einstellungen → Ersteinrichtung → **Ersteinrichtung erneut ausführen** zeigt sie erneut an. **Vor dem Beenden fragen** (Einstellungen, deaktiviert) bewirkt, dass das X und Beenden zuerst nachfragen.

## Was es kann

- **Beginne mit allem:** einer beliebten Vorlage (oder 🎲 Zufällig; die beliebten Vorlagen stammen von imgflip.com und sind deaktiviert, bis du *Beliebte Vorlagen anzeigen* aktivierst), deinem eigenen Bild, einem eingefügten oder geteilten Bild, einer leeren Leinwand (quadratisch, breit, hoch oder Story-Format, weiß oder schwarz) oder einer **Collage**. Behalte jedes Bild als eine deiner **Meine Vorlagen**; ★ Favoriten.
- **Finde Vorlagen:** suche nach Namen oder beschreibe das Meme und **✨ Frage Claude** (optional, mit deinem eigenen Claude API-Schlüssel).
- **KI bleibt unsichtbar, bis du sie brauchst.** Einstellungen → **KI-Funktionen anzeigen** ist standardmäßig deaktiviert: bis du es aktivierst, wird nirgendwo in der App etwas über KI angezeigt, jede KI-Einstellung ist deaktiviert und nichts wird jemals an eine KI gesendet.
- **Textfelder:** ziehe, um sie zu verschieben, ziehe eine Ecke oder Seite, um die Größe zu ändern, den runden Griff, um sie zu drehen; der Text passt sich an. Pro Feld: Schriftart, Farbe, Umriss, GROSSBUCHSTABEN, Schatten, Ausrichtung, Transparenz.
- **Weitere Werkzeuge:** **+ Bild**, **Zeichnen**, **Abstand** (ein leerer Streifen um das Bild), **Drehen** und spiegeln, Rückgängig / Wiederherstellen, Zoomen.
- **✂️ Löschen & ausschneiden:** entferne den Hintergrund oder lösche Dinge mit zwei kleinen, offenen KI-Modellen, die **auf deinem Gerät** ausgeführt werden. Beim ersten Mal fragt die App, bevor sie sie herunterlädt (siehe *Was sie sendet*); **Abbrechen** lädt nichts herunter.
- **🔍 Schärfere Kopie:** findet die größte, schärfste Kopie deines Bildes im Web über die von dir ausgewählten Reverse-Image-Suchmaschinen. Keine ist aktiviert, bis du sie auswählst (siehe *Was sie sendet*). Wenn eine Suchmaschine die Suche ablehnt, eine Robot-Überprüfung anfordert oder nicht erreichbar ist, teilt die App dies mit (z. B. *"TinEye hat die Suche abgelehnt (Fehler 405)"*), niemals "nichts gefunden".
- **Ausgabe:** **⧉ Neue Version**, **Speichern** (PNG oder JPG), **Kopieren** (Windows und Linux), **Teilen** (Android).
- **Entwürfe:** Jede Änderung wird gespeichert, sodass ein unfertiges Meme nach dem Schließen zurückkehrt. Gespeicherte Memes bleiben in **Meine Memes**, bereit für weitere Änderungen.
- **Updates:** *Nach Updates suchen* (Android: herunterziehen); wird nur installiert, wenn du Aktualisieren drückst. *Beim Öffnen der App nach Updates suchen* ist optional. *Sofort installieren, wenn ich Nach Updates suchen drücke* (Einstellungen → Updates, deaktiviert) installiert eine Version, die eine von dir gestartete Überprüfung findet.
- **Dein Aussehen:** Helle, dunkle und AMOLED-Themes, Textgröße, Tray-Optionen und *Mit Windows starten* (Linux: *Beim Anmelden starten*), alles deaktiviert. Unter Linux benötigt das Tray-Symbol AppIndicator-Unterstützung (auf GNOME eine Erweiterung).

**Alles beginnt ausgeschaltet.** Jeder Schalter in den Einstellungen ist beim ersten Öffnen deaktiviert, und die App geht erst online, wenn Sie etwas anklicken. Das Design folgt zunächst der Helligkeits-/Dunkelheitseinstellung Ihres Geräts, bis Sie eines auswählen.
Textfeld-Stile (GROSSBUCHSTABEN, Umrandung, Schatten), Speichern als JPG, Schärfere kleine Memes und die Vorlagenvorschläge sind ebenfalls deaktiviert.

## Herunterladen und ausführen

### Windows 10 / 11 (64-bit)
1. Lade **`aGoldenMeme.exe`** von der [neuesten Version](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) herunter.
2. Führe sie aus. Es muss nichts installiert werden.
3. Die Datei ist nicht code-signiert (das kostet jedes Jahr Geld), daher kann Windows *"Windows hat deinen PC geschützt"* anzeigen: klicke auf **Weitere Informationen → Trotzdem ausführen**. Um sicherzustellen, dass die Datei wirklich aus diesem Code erstellt wurde, sieh dir [die manuelle Überprüfung](#checking-it-yourself) an.

### Linux (64-bit)
1. Lade **`aGoldenMeme.AppImage`** von der [neuesten Version](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) herunter.
2. Mache es ausführbar: Rechtsklick → Eigenschaften → *Datei als Programm ausführbar erlauben*, oder `chmod +x aGoldenMeme.AppImage`.
3. Öffne es. Es muss nichts installiert werden, keine Administratorrechte erforderlich. Wenn es sich nicht öffnet, starte es über ein Terminal, um die Ursache zu sehen; einige Systeme benötigen FUSE 2 für AppImages (Ubuntu 24.04 oder neuer: `sudo apt install libfuse2t64`).

### Android 10 oder neuer
1. Lade **`aGoldenMeme.apk`** von der [neuesten Version](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) auf dein Handy herunter.
2. Öffne sie und erlaube deinem Browser, Apps zu installieren, wenn Android dich dazu auffordert.
3. Installiere. Updates kommen nur von diesem Repository.

Oder installiere es über [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), welches jede aGolden App installiert und aktualisiert.

Die .exe und die AppImage laufen von jedem Ordner, in den du sie legst, und du kannst sie jederzeit verschieben: Die Daten, die die App speichert, befinden sich in
ihrem eigenen Ordner (siehe [Where it keeps things](#where-it-keeps-things)), niemals neben der App selbst.

## Wo es Dinge speichert

- **Windows:** alles, was die App speichert, befindet sich in einem Ordner Ihres Windows-Kontos, `C:\Users\<you>\aGolden\aGoldenMeme`:
  `Settings` (Entwürfe, Meine Memes, Meine Vorlagen, Favoriten, seine Einstellungen, die KI-Modelle nach dem Herunterladen, Ihr Claude-Schlüssel, falls Sie einen hinzufügen), `Files` (Ihre gespeicherten Memes, es sei denn, Sie wählen einen anderen Ordner) und, falls die App ein Hilfsprogramm benötigt, `bin` (vor jedem Start anhand seines
  SHA-256 geprüft; nichts wird aus einem temporären Ordner ausgeführt). Nur Ihr Konto kann darauf zugreifen, sodass jedes Konto
  auf einem gemeinsam genutzten PC sein eigenes hat.
- **Linux:** das Gleiche, in `~/aGolden/aGoldenMeme`.
- **Android:** Einstellungen und Schlüssel bleiben innerhalb der App; Dateien, die Sie speichern, werden nach `Documents/aGoldenApps/aGoldenMeme` verschoben (ältere Ordner werden einmalig dorthin verschoben; eine Datei, die Android nicht verschieben lässt, bleibt dort, wo sie ist).
- **Die .exe (oder AppImage) kann in jedem Ordner liegen** und Sie können sie jederzeit verschieben: nichts hängt davon ab, wo sie sich befindet. Sie bewegt sich niemals
  von selbst.
- **Von einer früheren Version:** seine Einstellungen werden einmalig von `%APPDATA%\aGoldenMeme` (Linux `~/.config/aGoldenMeme`) hierher verschoben;
  der alte Ordner wird erst nach der Prüfung der Kopie entfernt. Ein Dateispeicherordner, den eine frühere Version verwendet hat und der noch Dateien enthält, wird weiterhin verwendet (nichts bewegt sich von selbst).
- **Schlüssel (Ihr Claude API-Schlüssel) werden verschlüsselt gespeichert:** unter Windows mit dem eigenen Schutz von Windows für Ihr Konto (DPAPI), unter Linux im
  System-Schlüsselbund (ohne Schlüsselbund: nur während der Ausführung der App, sodass Sie ihn beim nächsten Mal erneut eingeben müssen), unter Android im Android Keystore.
  Ein Schlüssel, der in einer früheren Version im Klartext gespeichert wurde, wird beim ersten Lesen verschlüsselt.

**Einstellungen → Speichern → Ändern…** wählt einen anderen Ordner aus; **Standard verwenden** kehrt zum Standard zurück. Wenn Sie ihn ändern, fragt die App, ob die bereits gespeicherten Daten verschoben werden sollen: nichts wird aus einem Ordner verschoben, den Sie ausgewählt haben (nur aus ihrem eigenen Ordner "Files"); alles andere in diesem Ordner bleibt erhalten, und wenn sich dort nichts von ihr befindet, wird nichts abgefragt. Einstellungen → **Ordner dieser App** → **Öffnen** zeigt, wo sich die App selbst befindet.

## Was sie auf Ihrem PC berührt

### Windows
| | |
|---|---|
| **Liest** | Die Bilder, die Sie öffnen, einfügen oder hineinziehen. |
| **Hinweise von aGoldenHub** | Während die App ausgeführt wird, sucht sie etwa zweimal pro Sekunde nach zwei kleinen Notizdateien in ihrem eigenen `Settings`-Ordner: `quit.txt`, die von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) vor dem Aktualisieren, Deinstallieren oder Schließen der App oder von einer zweiten Kopie dieser App hinterlassen wird, wenn Sie dort **Erzwingen Sie das Schließen** wählen (die geöffnete Kopie schließt sich dann auf normalem Weg), und `raise.txt`, die von aGoldenHub hinterlassen wird, wenn Sie dort auf die App klicken, während sie bereits geöffnet ist (sie wird in den Vordergrund gebracht). Die App löscht die Notiz und liest nichts daraus; sie löscht auch eine verbleibende Notiz beim Start. Nichts wird online übertragen. |
| **Schreibt** | `C:\Users\<you>\aGolden\aGoldenMeme\Files` (gespeicherte Memes) und `C:\Users\<you>\aGolden\aGoldenMeme\Settings` (Entwürfe, Meine Memes, Meine Vorlagen, Favoriten, Einstellungen, die KI-Modelle nach dem Herunterladen, Ihr Claude-Schlüssel, falls Sie einen hinzufügen, verschlüsselt). |
| **Änderungen an Windows** | Nur wenn Sie *Mit Windows starten* aktivieren: ein Eintrag in der Startliste Ihres Benutzers (Task-Manager → Autostart-Apps), der entfernt wird, wenn Sie ihn deaktivieren. |
| **Administratorrechte** | Werden niemals angefordert. |

### Linux
| | |
|---|---|
| **Liest** | Die Bilder, die Sie öffnen, einfügen oder hineinziehen. |
| **Schreibt** | `~/aGolden/aGoldenMeme/Settings` (Entwürfe, Meine Memes, Meine Vorlagen, Favoriten, Einstellungen, die KI-Modelle nach dem Herunterladen, Ihr Claude-Schlüssel, falls Sie einen hinzufügen, verschlüsselt) und `~/aGolden/aGoldenMeme/Files` (gespeicherte Memes). Während ein von Ihnen gewähltes Update installiert wird: Die neue `.AppImage` wird neben der aktuell ausgeführten heruntergeladen und diese überschrieben. |
| **Änderungen an Ihrem System** | Nur wenn Sie *Beim Anmelden starten* aktivieren: Eine Datei in `~/.config/autostart`, die beim Deaktivieren entfernt wird. |
| **Administratorrechte** | Werden niemals angefordert. |

### Android
| | |
|---|---|
| **Liest** | Die Bilder, die Sie öffnen, einfügen oder mit der App teilen. |
| **Schreibt** | `Documents/aGoldenApps/aGoldenMeme` (gespeicherte Memes) und seinen eigenen privaten Speicher. |
| **Berechtigungen** | Internet; Installation eigener Updates (Android fragt nach). |

## Was es über das Internet sendet

**Von selbst:** nichts. Es prüft nur auf Updates, wenn Sie *Nach Updates suchen* drücken (Windows und Linux; oder auf Android nach unten ziehen), oder jedes Mal, wenn es geöffnet wird, wenn Sie *Beim Öffnen der App nach Updates suchen* aktivieren. Es installiert niemals von selbst: Sie drücken auf Aktualisieren, es sei denn, Sie aktivieren *Sofort installieren, wenn ich nach Updates suche* (dann installiert eine von Ihnen gestartete Prüfung, was sie findet).

- **Unter Windows** ist die integrierte Rechtschreibprüfung deaktiviert, sodass beim Öffnen der App kein Rechtschreibwörterbuch heruntergeladen wird.

Alles andere geschieht nur, wenn Sie die Funktion verwenden:

- **Vorlagen (deaktiviert, bis Sie sie aktivieren):** `api.imgflip.com`, `i.imgflip.com`, `imgflip.com`: die beliebte Liste und Bilder mit *Beliebte Vorlagen anzeigen* und zugehörige Vorlagen im Editor mit *Zugehörige Vorlagen im Editor anzeigen*. Nichts von Ihnen wird gesendet.
- **✨ Fragen Sie Claude, "Ähnliches" (optional, standardmäßig deaktiviert):** was Sie eingegeben haben und kleine Kopien von Vorlagenbildern an `api.anthropic.com`, mit Ihrem eigenen Claude API-Schlüssel.
- **✂️ Löschen & ausschneiden:** beim ersten Mal fragt die App *"Dies lädt einmal etwa 72 MB von huggingface.co herunter. Fortfahren?"*. Erst nach **Herunterladen** erhält sie den Hintergrundentferner *briaai/RMBG-1.4* (ca. 44 MB) und den Radiergummi *MI-GAN* (ca. 28 MB) von `huggingface.co` (bereitgestellt von seinem Dateihost `us.aws.cdn.hf.co`), speichert sie und fragt nicht erneut. **Abbrechen** lädt nichts herunter. Die KI-Engine selbst (ONNX Runtime Web) ist in die App integriert. Ihre Bilder bleiben auf Ihrem Gerät.
- **🔍 Schärfere Kopie:** nur, wenn Sie darauf drücken: **Ihr Bild** (eine Kopie bis zu 1400 Pixel) geht nur an die von Ihnen in den Einstellungen aktivierten Suchmaschinen (Yandex, Google Lens, Bing, TinEye (über seine Ergebnisadresse, `tineye.com/api/v1/result_json/`), SauceNAO, IQDB; keine ist standardmäßig aktiviert). Die von ihnen gefundenen Seiten und Bilder werden dann geöffnet und heruntergeladen, um sie mit Ihren zu vergleichen.
- **Update-Prüfungen:** `github.com`: wohin die Adresse der "neuesten Version" dieses Repositories zeigt (also die neueste Version) und der direkte Download-Link der Datei, wenn Sie auf Aktualisieren drücken. GitHub zählt keines von beidem gegen sein stündliches Limit; wenn es jemals "zu viele" anzeigt, teilt Ihnen die App mit, wann Sie es erneut versuchen können.

- **Die aGoldenHub-Karte und -Leiste** (Einstellungen → aGoldenHub): Die Karte zeigt eine der anderen öffentlichen aGolden-Apps mit einem Link zu
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Zeige die aGoldenHub-Leiste am unteren Rand der App an** (standardmäßig deaktiviert) fügt eine Leiste hinzu, die durch diese Apps führt. Beides sind
  einfache Links: Nichts wird geladen oder gesendet, bis Sie auf einen klicken.

Das ist die vollständige Liste der Adressen im Code. Es gibt kein Konto, keine Werbung, keine Analyse und keinen Log-Server. Ein Claude API-Schlüssel, falls Sie einen hinzufügen, verbleibt auf Ihrem Gerät und wird nur an `api.anthropic.com` gesendet (jede Antwort kostet ein paar Cent auf Ihrem eigenen Claude Console-Konto). 🚀

## Pop-ups und Befehlsfenster

Jede Frage und Nachricht erscheint in einem eigenen Pop-up-Fenster mit individuellem Aussehen. Ein Befehlsfenster wird nur in zwei Fällen angezeigt, und ein Pop-up im App-Inneren informiert Sie vorher darüber, was passiert: während einer Aktualisierung (**Update auf v…**, **Erzwinge Update** oder **Sofort aktualisieren, wenn ich auf „Nach Updates suchen“ drücke** – die eigene Eingabeaufforderung von Windows wartet, bis die App geschlossen ist, ersetzt die alte .exe-Datei durch die neue, öffnet die App erneut und schließt sich selbst) und für **App zurücksetzen** / **Deinstallieren** im Gefahrenbereich (es führt den Vorgang aus, sobald die App geschlossen wurde).

**Erzwungenes Schließen** (angeboten, wenn Sie eine zweite Kopie öffnen, während bereits eine geöffnet ist): Wenn die geöffnete Kopie als Administrator ausgeführt wird und Windows das Schließen verweigert, wird dies in einem Pop-up-Fenster angezeigt und Sie werden zuerst gefragt. Nur nach Bestätigung mit **Ja** startet die App einmalig Windows PowerShell ohne Fenster, um Windows um Administratorrechte (Windows zeigt eine eigene Frage an) zu bitten und diese Kopie zu schließen; nichts anderes wird ausgeführt. **Nein** lässt alles unverändert.

Die Frage **Beenden…?** (angezeigt, wenn **Vor dem Beenden fragen** aktiviert ist) enthält ein Kontrollkästchen **Nicht erneut fragen**: Wenn Sie dieses aktivieren und auf **Beenden** klicken, wird **Vor dem Beenden fragen** deaktiviert, und die Einstellungen können es wieder aktivieren. Kein anderes Pop-up-Fenster verfügt über ein solches Kontrollkästchen; der Gefahrenbereich und alle Vorgänge, die Dateien verschieben oder löschen, fragen jedes Mal.

## Eigenständige Überprüfung

- **Der Code:** alles, was die App ausführt, befindet sich in diesem Repository (`desktop/` und `web/` für Windows und Linux, `android/` für Android).
- **Von GitHub erstellt:** jede Version wird von GitHub Actions aus diesem Code erstellt ([`.github/workflows/build.yml`](.github/workflows/build.yml)), auf den eigenen Maschinen von GitHub; nichts wird manuell hochgeladen. Jede Version nennt den Commit und verlinkt zum genauen Build.
- **Signierte Bestätigungen:** GitHub signiert einen Datensatz, der angibt, welches Build welche Datei erstellt hat. Mit der [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenMeme.exe -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.apk -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.AppImage -R SirGoldenTaco/agoldenmeme-public
  ```

- **SHA-256 und VirusTotal:** Bei jeder Veröffentlichung werden die SHA-256-Werte jeder Datei aufgelistet und Links zu den VirusTotal-Scans bereitgestellt (ca. 70 Antiviren-Engines).
- **Kein Log-Server:** Die App hat keine Adresse, an die Protokolle oder Berichte gesendet werden.
- **Der Android-Signierungsschlüssel** gehört ausschließlich den öffentlichen aGolden-Editionen; sein Zertifikat nennt keine Person (`CN=aGolden public edition`).
- **Selbst erstellen:** Forken Sie das Repository und führen Sie den Workflow *Apps erstellen* aus oder auf Ihrem PC:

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

> ⚠️ **Setze die App zurück** und **Deinstallieren** lassen sich nicht rückgängig machen: Sie löschen Ihre Entwürfe, **Meine Memes**, **Meine Vorlagen**, Favoriten, die heruntergeladenen KI-Modelle und deren Einstellungen, zusammen mit Ihrem Claude-Schlüssel. **Dateien, die Sie gespeichert haben, bleiben erhalten**, es sei denn, Sie aktivieren das Kontrollkästchen unten.

**In der App:** Einstellungen → **Gefahrenzone** (dunkelrot, zusammengeklappt, bis Sie sie öffnen). Drücken Sie dreimal auf einen Button, dann fragt die App noch einmal nach und zeigt genau, was gelöscht und was erhalten bleibt; nichts passiert, bis Sie Ja sagen.

- **Setze die App zurück** leert ihren `Settings`-Ordner und öffnet ihn erneut.
- **Deinstallieren** entfernt ihre `Settings`- und `bin`-Ordner, ihre Verknüpfungen und beim Start mit Windows (Linux: bei der Anmeldung), und zeigt Ihnen dann,
  wo sich die .exe befindet (sie wird ebenfalls gelöscht, aber nur, wenn sie sich im Ordner der App befindet; andernfalls löschen Sie sie selbst).
  **Memes, die Sie gespeichert haben, bleiben erhalten**, es sei denn, Sie aktivieren **Auch meine gespeicherten Dateien löschen (N Dateien, X MB)** (standardmäßig nicht aktiviert). Ein Ordner, den Sie selbst ausgewählt haben, bleibt immer erhalten. Der Ordner der App wird nur gelöscht, wenn sich nichts mehr darin befindet.

**Manuell:**

**Windows:** Schließen Sie sie (auch aus dem Infobereich) und löschen Sie `aGoldenMeme.exe` dort, wo Sie sie gespeichert haben, dann `C:\Users\<you>\aGolden\aGoldenMeme`
(ihr `Files`-Ordner enthält, was Sie gespeichert haben: behalten Sie ihn, wenn Sie ihn möchten). Wenn Sie *Starten mit Windows* aktiviert haben, deaktivieren Sie es zuerst.

**Linux:** Schließen Sie sie (auch aus dem Infobereich) und löschen Sie `aGoldenMeme.AppImage`, dann `~/aGolden/aGoldenMeme`. Wenn Sie *Beim Anmelden starten* aktiviert haben,
deaktivieren Sie es zuerst (oder löschen Sie die Datei in `~/.config/autostart`). Ein Schlüssel, der in Ihrem System-Schlüsselbund gespeichert ist, bleibt dort, bis Sie ihn mit der Schlüsselbund-App Ihres Desktops entfernen.

**Android:** Einstellungen → Gefahrenzone → **Deinstallieren** (mit demselben Kontrollkästchen: wenn aktiviert, werden Ihre gespeicherten Dateien in
`Documents/aGoldenApps/aGoldenMeme` sofort gelöscht, auch wenn Sie dann die Deinstallation durch Android selbst abbrechen), oder deinstallieren Sie sie
wie jede andere App (langes Drücken auf das Symbol → Deinstallieren): ihre Einstellungen und Schlüssel gehen dabei verloren; Dateien, die Sie in
`Documents/aGoldenApps/aGoldenMeme` gespeichert haben, bleiben erhalten.

## Notes

- Windows 10 / 11 (64-Bit), Linux (64-Bit) und Android 10 oder neuer.
- Die beliebtesten Vorlagen sind Bilder von anderen Personen, die von imgflip.com stammen; respektieren Sie deren Rechte, wenn Sie diese teilen.
- Die Schriftarten in `web/fonts` sind Open-Source-Schriftarten (SIL Open Font License, siehe `web/fonts/LICENSES.txt`).
- Die KI-Engine in `web/ort` ist ONNX Runtime Web (MIT-Lizenz, siehe [ONNXRUNTIME-LICENSE.txt](ONNXRUNTIME-LICENSE.txt)).
- Ein Hobbyprojekt, das wie es ist bereitgestellt wird, ohne jegliche Garantie.
- Einen Fehler gefunden? [Ein Problem melden](../../issues/new/choose) (bitte keine persönlichen Daten angeben). Ein Sicherheitsproblem? Siehe [SECURITY.md](.github/SECURITY.md).

## Was hat sich geändert

Siehe [CHANGELOG.md](CHANGELOG.md). Jede Version listet auch die seit der vorherigen Version geänderten Dateien mit einem Link zum zeilenweisen Vergleich auf.

## Licence

[MIT](LICENSE).

## About

Erstellt Memes auf Windows, Linux und Android im Stil des imgflip-Generators: Vorlagen, Text, Bilder, Zeichnungen. Keine Konten, kein Tracking. 🖼️
