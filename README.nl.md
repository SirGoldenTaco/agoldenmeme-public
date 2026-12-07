<!-- source-sha256: b27367153dd1f5dca47d83ebcba23bef2948785e5b0d5a867fd521d37c8d4fdc -->
> Deze pagina is automatisch vertaald en kan fouten bevatten. De Engelse pagina is de referentie: [README.md](README.md).

# aGoldenMeme

Maakt memes op Windows, Linux en Android, in de stijl van de generator van imgflip.

Gratis en open source. De downloads worden gebouwd vanuit de code in deze repository door GitHub, en je kunt dat zelf controleren (zie [Checking it yourself](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 talen: Engels, Frans, Spaans, Duits, Portugees (Brazilië), Italiaans, Nederlands, Pools, Russisch,
Oekraïens, Turks, Japans, Koreaans, Vereenvoudigd Chinees en Traditioneel Chinees. Alle talen behalve Engels zijn vertaald met een lokaal AI-model en vervolgens gecontroleerd: enkele regels kunnen in het Engels blijven of een beetje stijf lezen. Correcties zijn welkom (open een issue).

De app opent in de taal van je apparaat als deze beschikbaar is, anders in het Engels. **Instellingen → Taal** wijzigt dit op elk moment: een menu dat je kunt inklappen, met een zoekvak, waarbij elke taal in zijn eigen naam wordt weergegeven. Alle tekst bevindt zich in de app zelf (`web/lang/`): er wordt niets online vertaald en niets gedownload.

## Speciale dank

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): hersenen, testen & ideeën
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): hersenen, testen & ideeën
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): hersenen, testen & ideeën
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): hersenen, testen & ideeën

## Voorbeeld

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-editor-dark.png"><img src="docs/screenshots/meme-editor-dark.png" width="420" alt="The editor"></a><br><b>De editor</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-editor-light.png"><img src="docs/screenshots/meme-editor-light.png" width="420" alt="Light theme"></a><br><b>Licht thema</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-settings-dark.png"><img src="docs/screenshots/meme-settings-dark.png" width="420" alt="Settings (every option)"></a><br><b>Instellingen (alle opties)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-phone-amoled.png"><img src="docs/screenshots/meme-phone-amoled.png" width="220" alt="On Android (AMOLED)"></a><br><b>Op Android (AMOLED)</b></td></tr>
</table>

<sub>De screenshots zijn de eigen interface van de app, gemaakt met deze code (het kleine *Web* / *Android* label naast de naam geeft de preview-modus aan waarin ze zijn gemaakt). Er wordt een blanco canvas weergegeven in plaats van een populaire template, omdat die afbeeldingen van anderen zijn.</sub>

## Eerste start

De eerste keer dat je het opent (en één keer na een update), doorloopt een korte **Start configuratie** elke instelling, één scherm per keer. Er verandert niets tenzij je het zelf wijzigt; **Sla de start configuratie over** laat alles zoals het is, en Instellingen → Start configuratie → **Voer de start configuratie opnieuw uit** toont het opnieuw. **Vraag voor het afsluiten** (Instellingen, uit) zorgt ervoor dat de X en Afsluiten eerst om bevestiging vragen.

## Wat het doet

- **Start from anything:** een populaire template (of 🎲 Random; de populaire templates komen van imgflip.com en zijn uitgeschakeld totdat je *Show the popular templates* inschakelt), je eigen foto, een gekopieerde of gedeelde foto, een blanco canvas (vierkant, breed, hoog of story, wit of zwart) of een **Collage**. Bewaar elke foto als een van **My templates**; ★ favorieten.
- **Find templates:** zoek op naam, of beschrijf de meme en **✨ Ask Claude** (optioneel, met je eigen Claude API key).
- **AI stays out of sight until you want it.** Settings → **Show AI features** staat standaard uit: totdat je het inschakelt, verschijnt er nergens in de app iets over AI, staat elke AI-instelling uit en wordt er nooit iets naar een AI gestuurd.
- **Text boxes:** sleep om te verplaatsen, sleep een hoek of zijkant om te vergroten/verkleinen, het ronde handvat om te draaien; de tekst past zich aan. Per vak: lettertype, kleur, omtrek, ALLE HOOFDLETTERS, schaduw, uitlijning, transparantie.
- **More tools:** **+ Picture**, **Draw**, **Space** (een lege strook rond de foto), **Turn** en spiegelen, ongedoen / opnieuw doen, zoomen.
- **✂️ Erase & cut out:** verwijder de achtergrond of wis dingen weg, met twee kleine open AI-modellen die **op je apparaat** draaien. De eerste keer vraagt de app om toestemming voordat het ze downloadt (zie *What it sends*); **Cancel** downloadt niets.
- **🔍 Sharper copy:** vindt de grootste, scherpste kopie van je foto op het web, via de omgekeerde beeldzoekmachines die je kiest. Geen enkele is aangevinkt totdat je ze selecteert (zie *What it sends*). Als een zoekmachine de zoekopdracht weigert, om een robotcheck vraagt of niet bereikbaar is, laat de app dit weten (bijvoorbeeld *"TinEye refused the search (error 405)"*), nooit "niets gevonden".
- **Out:** **⧉ New version**, **Save** (PNG of JPG), **Copy** (Windows en Linux), **Share** (Android).
- **Drafts:** elke wijziging wordt bewaard, dus een onvoltooide meme komt terug na het sluiten. Opgeslagen memes blijven in **My memes**, klaar om opnieuw te bewerken.
- **Updates:** *Check for updates* (Android: omlaag trekken); geïnstalleerd alleen wanneer je Update indrukt. *Check for updates when the app opens* is optioneel. *Install right away when I press Check for updates* (Settings → Updates, uit) installeert een versie die een controle die je bent gestart vindt.
- **Your look:** Licht, Donker en AMOLED thema's, tekstgrootte, systeemvakopties en *Start with Windows* (Linux: *Start when I sign in*), allemaal uit. Op Linux heeft het systeemvakpictogram AppIndicator-ondersteuning nodig (op GNOME, een extensie).

**Alles begint helemaal opnieuw.** Elke schakelaar in Instellingen staat uit de eerste keer dat je de app opent, en de app gaat pas online als je op iets drukt. Het thema volgt de licht/donker instelling van je apparaat totdat je er zelf een kiest.
Tekstvakstijlen (HOOFDLETTERS, omtrek, schaduw), Opslaan als JPG, Scherpere kleine memes en de sjabloonsuggesties beginnen ook uitgeschakeld.

## Downloaden en uitvoeren

### Windows 10 / 11 (64-bit)
1. Download **`aGoldenMeme.exe`** van de [laatste release](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Voer het uit. Er hoeft niets geïnstalleerd te worden.
3. Het bestand is niet code-ondertekend (dat kost elk jaar geld), dus Windows kan zeggen *"Windows heeft je PC beschermd"*: klik **Meer informatie → Desondanks uitvoeren**. Om er zeker van te zijn dat het bestand daadwerkelijk van deze code is gebouwd, bekijk [Het zelf controleren](#checking-it-yourself).

### Linux (64-bit)
1. Download **`aGoldenMeme.AppImage`** van de [laatste versie](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Maak het uitvoerbaar: rechtsklik → Eigenschappen → *Sta toe dat het bestand als programma wordt uitgevoerd*, of `chmod +x aGoldenMeme.AppImage`.
3. Open het. Er is niets te installeren, geen beheerdersrechten nodig. Als het niet opent, start het dan vanaf een terminal om te zien waarom; sommige systemen hebben FUSE 2 nodig voor AppImages (Ubuntu 24.04 of nieuwer: `sudo apt install libfuse2t64`).

### Android 10 of nieuwer
1. Download **`aGoldenMeme.apk`** van de [laatste release](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) op je telefoon.
2. Open het en sta je browser toe apps te installeren wanneer Android dit vraagt.
3. Installeer. Updates komen enkel van deze repo.

Of installeer het via [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), dat elke aGolden app installeert en bijwerkt.

De .exe en de AppImage draaien vanaf elke map waarin je ze plaatst, en je kunt ze op elk moment verplaatsen: de app bewaart alles in
zijn eigen map (zie [Waar het dingen bewaart](#where-it-keeps-things)), nooit ernaast.

## Waar het dingen bewaart

- **Windows:** alles wat de app bewaart, staat in één map van je eigen Windows-account, `C:\Users\<you>\aGolden\aGoldenMeme`:
  `Settings` (concepten, Mijn memes, Mijn sjablonen, favorieten, de instellingen, de AI-modellen zodra ze zijn gedownload, je Claude-sleutel als je die toevoegt), `Files` (je opgeslagen memes, tenzij je een andere map kiest) en, als de app een hulpprogramma nodig heeft, `bin` (gecontroleerd aan de hand van de
  SHA-256 vóór elke start; er wordt niets uitgevoerd vanuit een tijdelijke map). Alleen je account kan het openen, dus elk account
  op een gedeelde pc heeft zijn eigen.
- **Linux:** hetzelfde, in `~/aGolden/aGoldenMeme`.
- **Android:** instellingen en sleutels blijven binnen de app; bestanden die je opslaat, gaan naar `Documents/aGoldenApps/aGoldenMeme` (oudere mappen worden daar één keer naartoe verplaatst; een bestand dat Android niet laat verplaatsen, blijft waar het is).
- **De .exe (of AppImage) kan in elke map staan** en je kunt hem op elk moment verplaatsen: er hangt niets af van waar hij staat. Hij verplaatst zichzelf nooit.
- **Van een eerdere versie:** de instellingen worden hier één keer naartoe verplaatst vanuit `%APPDATA%\aGoldenMeme` (Linux `~/.config/aGoldenMeme`);
  de oude map wordt pas verwijderd nadat de kopie is gecontroleerd. Een bestandenmap die een eerdere versie gebruikte en nog bestanden bevat, blijft in gebruik (er wordt niets automatisch verplaatst).
- **Sleutels (je Claude API-sleutel) worden versleuteld bewaard:** op Windows met de eigen beveiliging van Windows voor je account (DPAPI), op Linux in de
  systeem keyring (zonder keyring: alleen terwijl de app draait, dus je voert hem de volgende keer opnieuw in), op Android in de Android Keystore.
  Een sleutel die een eerdere versie in platte tekst bewaarde, wordt de eerste keer dat hij wordt gelezen versleuteld.

**Instellingen → Opslaan → Wijzigen…** kiest een andere map; **Standaard gebruiken** keert terug. Wanneer je het wijzigt, vraagt de app of je wilt verplaatsen wat er al is opgeslagen: er wordt niets verplaatst vanuit een map die je hebt gekozen (alleen vanuit de eigen Files-map); alles anders in die map blijft staan, en als er niets van zijn eigen is, wordt er niets gevraagd. Instellingen → **Map van deze app** → **Openen** laat zien waar de app zelf staat.

## Wat het op je PC aanraakt

### Windows
| | |
|---|---|
| **Leest** | De afbeeldingen die je opent, plakt of sleept. |
| **Notities van aGoldenHub** | Terwijl de app draait, zoekt hij ongeveer twee keer per seconde naar twee kleine notitiebestanden in zijn eigen `Settings` map: `quit.txt`, achtergelaten door [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) voordat hij de app bijwerkt, deinstalleert of sluit, of door een tweede kopie van deze app wanneer je **Forceer sluiten** kiest (de geopende kopie sluit dan op de normale manier), en `raise.txt`, achtergelaten door aGoldenHub wanneer je daar op de app klikt terwijl deze al open is (hij komt naar voren). De app verwijdert de notitie en leest er niets uit; hij verwijdert ook een achtergebleven notitie bij het opstarten. Er gaat niets online. |
| **Schrijft** | `C:\Users\<you>\aGolden\aGoldenMeme\Files` (opgeslagen memes) en `C:\Users\<you>\aGolden\aGoldenMeme\Settings` (concepten, Mijn memes, Mijn sjablonen, favorieten, instellingen, de AI-modellen zodra ze zijn gedownload, je Claude sleutel als je die toevoegt, versleuteld). |
| **Wijzigingen aan Windows** | Alleen als je *Opstarten met Windows* inschakelt: één vermelding in de opstartlijst van je gebruiker (Taakbeheer → Opstartapps), verwijderd wanneer je het uitschakelt. |
| **Administratorrechten** | Nooit gevraagd. |

### Linux
| | |
|---|---|
| **Leest** | De afbeeldingen die je opent, plakt of sleept. |
| **Schrijft** | `~/aGolden/aGoldenMeme/Settings` (concepten, Mijn memes, Mijn sjablonen, favorieten, instellingen, de AI-modellen zodra ze zijn gedownload, je Claude-sleutel als je die toevoegt, versleuteld), en `~/aGolden/aGoldenMeme/Files` (opgeslagen memes). Tijdens een update die je kiest: de nieuwe `.AppImage` wordt naast de huidige gedownload en over deze heen geschreven. |
| **Wijzigingen aan je systeem** | Alleen als je *Starten bij inloggen* inschakelt: één bestand in `~/.config/autostart`, verwijderd wanneer je het uitschakelt. |
| **Administratorrechten** | Nooit gevraagd. |

### Android
| | |
|---|---|
| **Leest** | De afbeeldingen die je opent, plakt of deelt naar de app. |
| **Schrijft** | `Documents/aGoldenApps/aGoldenMeme` (opgeslagen memes) en zijn eigen privéopslag. |
| **Rechten** | Internet; installeert zelf updates (Android vraagt dit). |

## Wat het via het internet verstuurt

**Op zichzelf:** niets. Het controleert alleen op updates wanneer je op *Controleer op updates* drukt (Windows en Linux; of omlaag trekt op Android), of elke keer dat het opent als je *Controleer op updates bij het openen van de app* inschakelt. Het installeert nooit vanzelf: je drukt op Bijwerken, tenzij je *Direct installeren wanneer ik op Controleer op updates druk* inschakelt (dan installeert een controle die je start wat het vindt).

- **Op Windows** is de ingebouwde spellingscontrole uitgeschakeld, dus wordt er geen spellingwoordenboek gedownload wanneer de app opent.

Alles anders gebeurt alleen wanneer je de functie gebruikt:

- **Sjablonen (uitgeschakeld totdat je ze inschakelt):** `api.imgflip.com`, `i.imgflip.com`, `imgflip.com`: de populaire lijst en afbeeldingen met *Toon de populaire sjablonen*, en gerelateerde sjablonen in de editor met *Toon gerelateerde sjablonen in de editor*. Niets van jou wordt verzonden.
- **✨ Vraag Claude, "Meer zoals dit" (optioneel, standaard uitgeschakeld):** wat je hebt getypt en kleine kopieën van sjabloonafbeeldingen naar `api.anthropic.com`, met je eigen Claude API-sleutel.
- **✂️ Wis & knip uit:** de eerste keer vraagt de app *"Dit downloadt ongeveer 72 MB één keer, van huggingface.co. Doorgaan?"*. Pas na **Downloaden** krijgt het de achtergrondverwijderaar *briaai/RMBG-1.4* (ongeveer 44 MB) en de gum *MI-GAN* (ongeveer 28 MB) van `huggingface.co` (aangeboden vanaf de bestandshost `us.aws.cdn.hf.co`), bewaart ze, en vraagt het nooit meer. **Annuleren** downloadt niets. De AI-engine zelf (ONNX Runtime Web) is ingebouwd in de app. Je afbeeldingen blijven op je apparaat.
- **🔍 Scherpe kopie:** alleen wanneer je erop drukt: **je afbeelding** (een kopie tot 1400 px) gaat alleen naar de zoekmachines die je hebt aangevinkt in Instellingen (Yandex, Google Lens, Bing, TinEye (via het resultaatadres, `tineye.com/api/v1/result_json/`), SauceNAO, IQDB; er is er geen aangevinkt in het begin). De pagina's en afbeeldingen die ze vinden worden vervolgens geopend en gedownload om met de jouwe te vergelijken.
- **Updatecontroles:** `github.com`: waar het adres van de "nieuwste release" van deze repo naar verwijst (dat is de nieuwste versie), en de directe downloadlink van het bestand wanneer je op Bijwerken drukt. GitHub telt geen van beide mee voor de uurgrens; als het ooit zegt "te veel", laat de app je weten wanneer je het opnieuw kunt proberen.

- **De aGoldenHub kaart en balk** (Instellingen → aGoldenHub): de kaart toont een van de andere publieke aGolden apps, met een link naar
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Toon de aGoldenHub balk onderin de app** (standaard uitgeschakeld) voegt een balk toe die door ze heen gaat. Beide zijn
  gewone links: er wordt niets geladen of verzonden totdat je op een ervan klikt.

Dit is de volledige lijst met adressen in de code. Er is geen account, geen advertenties, geen analyses en geen logserver. Een Claude API sleutel, als je die toevoegt, blijft op je apparaat en gaat alleen naar `api.anthropic.com` (elk antwoord kost een paar cent op je eigen Claude Console account).

## Pop-ups en opdrachtvensters

Elke vraag en bericht is een eigen pop-up van de app, met een eigen uitstraling. Een opdrachtvenster verschijnt slechts in twee gevallen, en een pop-up in de app kondigt dit eerst aan, met wat het doet: tijdens de installatie van een update (**Update naar v…**, **Geforceerde update**, of **Direct installeren wanneer ik op Controleer op updates druk**: de eigen opdrachtprompt van Windows wacht tot de app sluit, plaatst de nieuwe versie in plaats van de oude .exe, opent de app opnieuw en sluit zichzelf), en voor **Reset de app** / **Verwijderen** in de Gevaarzone (het voltooit de taak zodra de app is gesloten).

**Geforceerd sluiten** (aangeboden wanneer je een tweede exemplaar opent terwijl er al één open staat): als het open exemplaar als administrator wordt uitgevoerd en Windows weigert het te sluiten, geeft een pop-up dit aan en vraagt het eerst. Pas na **Ja** start de app één keer Windows PowerShell zonder venster, om Windows om beheerdersrechten te vragen (Windows toont zijn eigen vraag) en dat exemplaar te sluiten; er wordt niets anders uitgevoerd. **Nee** laat alles zoals het is.

De vraag **Sluiten…?** (weergegeven wanneer **Vraag voor het sluiten** is ingeschakeld) heeft een vakje **Niet nogmaals vragen**: het aanvinken en drukken op **Sluiten** schakelt **Vraag voor het sluiten** uit, en Instellingen schakelt het weer in. Geen andere pop-up heeft zo'n vakje; de Gevaarzone en alles wat bestanden verplaatst of verwijdert, vragen elke keer.

## Controleer het zelf

- **De code:** alles wat de app uitvoert, staat in deze repo (`desktop/` en `web/` voor Windows en Linux, `android/` voor Android).
- **Gebouwd door GitHub:** elke release wordt gemaakt door GitHub Actions van deze code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), op de eigen machines van GitHub; er wordt niets handmatig geüpload. Elke release noemt de commit en linkt naar de exacte build.
- **Ondertekende verklaringen:** GitHub ondertekent een overzicht van welke build elk bestand heeft gemaakt. Met de [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenMeme.exe -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.apk -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.AppImage -R SirGoldenTaco/agoldenmeme-public
  ```

- **SHA-256 en VirusTotal:** bij elke release wordt de SHA-256 van elk bestand vermeld en een link naar de VirusTotal scan (ongeveer 70 antivirus engines).
- **Geen logserver:** de app heeft geen adres waarnaar logs of rapporten worden gestuurd.
- **De Android signing key** is alleen voor de aGolden publieke edities; het certificaat vermeldt geen persoon (`CN=aGolden public edition`).
- **Zelf bouwen:** fork de repo en voer de *Build apps* workflow uit, of op je PC:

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

> ⚠️ **Reset the app** en **Verwijderen** kunnen niet ongedaan worden: ze verwijderen je concepten, **My memes**, **My templates**, favorieten, de gedownloade AI-modellen en de instellingen, inclusief je Claude-sleutel. **Bestanden die je hebt opgeslagen blijven behouden** tenzij je de onderstaande vakje aanvinkt.

**Vanuit de app:** Instellingen → **Gevaarlijke zone** (donkerrood, ingeklapt tot je het opent). Druk 3 keer op een knop, dan vraagt de app het nog een keer en laat precies zien wat er gaat en wat er blijft; er gebeurt niets tenzij je Ja zegt.

- **Reset the app** leegt de `Settings` map en opent deze opnieuw.
- **Uninstall** verwijdert de `Settings` en `bin` mappen, de snelkoppelingen en bij het opstarten met Windows (Linux: bij inloggen), en vertelt je
  waar de .exe zich bevindt (die wordt ook verwijderd als hij zich in de map van de app bevindt; anders moet je hem zelf verwijderen).
  **Memes die je hebt opgeslagen blijven behouden**, tenzij je **Ook mijn opgeslagen bestanden verwijderen (N bestanden, X MB)** aanvinkt (standaard niet aangevinkt). Een map die je zelf hebt gekozen blijft altijd behouden. De map van de app verdwijnt alleen als er niets meer in zit.

**Handmatig:**

**Windows:** Sluit het (ook vanuit het systeemvak) en verwijder `aGoldenMeme.exe` waar je het ook hebt geplaatst, en vervolgens `C:\Users\<you>\aGolden\aGoldenMeme`
(de `Files` map bevat wat je hebt opgeslagen: bewaar deze als je hem wilt behouden). Als je *Start with Windows* hebt ingeschakeld, schakel het dan eerst uit.

**Linux:** Sluit het (ook vanuit het systeemvak) en verwijder `aGoldenMeme.AppImage`, en vervolgens `~/aGolden/aGoldenMeme`. Als je *Start when I sign in* hebt ingeschakeld,
schakel het dan eerst uit (of verwijder het bestand in `~/.config/autostart`). Een sleutel die in je systeem keyring is opgeslagen, blijft daar totdat je
hem verwijdert met de keyring-app van je desktop.

**Android:** Instellingen → Gevaarlijke zone → **Uninstall** (met hetzelfde vakje: wanneer aangevinkt, worden je opgeslagen bestanden in
`Documents/aGoldenApps/aGoldenMeme` direct verwijderd, zelfs als je vervolgens de eigen uninstall van Android annuleert), of verwijder het zoals elke app (houd het pictogram ingedrukt → Uninstall): de instellingen en sleutels verdwijnen ermee; bestanden die je hebt opgeslagen in
`Documents/aGoldenApps/aGoldenMeme` blijven behouden.

## Notes

- Windows 10 / 11 (64-bits), Linux (64-bits) en Android 10 of nieuwer.
- De populaire sjablonen zijn afbeeldingen van anderen, weergegeven van imgflip.com; respecteer hun rechten wanneer je ze deelt.
- Lettertypen in `web/fonts` zijn open lettertypen (SIL Open Font License, zie `web/fonts/LICENSES.txt`).
- De AI-engine in `web/ort` is ONNX Runtime Web (MIT licentie, zie [ONNXRUNTIME-LICENSE.txt](ONNXRUNTIME-LICENSE.txt)).
- Een hobbyproject, geleverd zoals het is, zonder garantie.
- Een bug gevonden? [Open een issue](../../issues/new/choose) (houd persoonlijke gegevens eruit). Een beveiligingsprobleem? Zie [SECURITY.md](.github/SECURITY.md).

## Wat er veranderd is

Bekijk [CHANGELOG.md](CHANGELOG.md). Elke release bevat ook een lijst met de gewijzigde bestanden ten opzichte van de vorige versie, met een link naar de regel-voor-regel vergelijking.

## Licence

[MIT](LICENSE).

## About

Maakt memes op Windows, Linux en Android, in de stijl van de generator van imgflip: sjablonen, tekst, afbeeldingen, tekenen. Geen account, geen tracking.
