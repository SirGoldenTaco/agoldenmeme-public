<!-- source-sha256: c1add89e77b8ad08a844bc9ac0256113990db242ca3660656a09ca005f8ba61f -->
> Deze pagina is automatisch vertaald en kan fouten bevatten. De Engelse pagina is de referentie: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenMeme" width="100%"></p>

# aGoldenMeme

Maakt memes op Windows, Linux en Android, in de stijl van de generator van imgflip.

Vrij en open source. De downloads worden gebouwd vanuit de code in deze repository door GitHub, en je kunt dat zelf controleren (zie [Zelf controleren](#checking-it-yourself)).

## Talen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 talen: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Alle talen behalve Engels zijn vertaald met een lokaal AI-model en vervolgens
gecontroleerd: een paar regels kunnen in het Engels blijven of wat stijf overkomen. Correcties zijn welkom (open een issue).

De app opent in de taal van je apparaat als deze beschikbaar is, anders in het Engels. **Instellingen → Taal** wijzigt dit op elk moment: een menu dat je kunt vouwen, met een zoekvak, waarbij elke taal in zijn eigen naam is geschreven. Alle tekst zit in de app zelf (`web/lang/`): er wordt niets online vertaald en er wordt niets gedownload.

## Speciale dank

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): menselijk brein, testen & ideeën
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menselijk brein, testen & ideeën
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menselijk brein, testen & ideeën
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menselijk brein, testen & ideeën

## Voorbeeld

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-editor-dark.png"><img src="docs/screenshots/meme-editor-dark.png" width="420" alt="De editor"></a><br><b>De editor</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-editor-light.png"><img src="docs/screenshots/meme-editor-light.png" width="420" alt="Licht thema"></a><br><b>Licht thema</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-settings-dark.png"><img src="docs/screenshots/meme-settings-dark.png" width="420" alt="Instellingen (elke optie)"></a><br><b>Instellingen (elke optie)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-phone-amoled.png"><img src="docs/screenshots/meme-phone-amoled.png" width="220" alt="Op Android (AMOLED)"></a><br><b>Op Android (AMOLED)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-gif-dark.png"><img src="docs/screenshots/meme-gif-dark.png" width="420" alt="Bewegende memes (GIF)"></a><br><b>Bewegende memes (GIF)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-lists-dark.png"><img src="docs/screenshots/meme-lists-dark.png" width="420" alt="Lijsten"></a><br><b>Lijsten</b></td></tr>
</table>

<sub>De schermafbeeldingen zijn de eigen interface van de app, gemaakt met deze code (het kleine *Web* / *Android*-label naast de naam is de voorschouwmodus waarin ze zijn gemaakt). Een leeg canvas wordt getoond in plaats van een populaire sjabloon, omdat die afbeeldingen aan anderen toebehoren.</sub>

## Eerste start

De eerste keer dat je het opent (en een keer na een update), loopt een korte **Startopstelling** door alle instellingen: een pad van stappen waar je doorheen kunt springen, met de instellingen van elke stap als grote kaarten met wat je hebt gewijzigd en **Ongedaan maken**, Terug en Volgende altijd in beeld. Er verandert niets tenzij jij het wijzigt; **Startopstelling overslaan** laat alles zoals het is, en Instellingen → Startopstelling → **Startopstelling opnieuw uitvoeren** toont het opnieuw. **Vragen bij afsluiten** (Instellingen, uit) zorgt ervoor dat de X en Afsluiten eerst vragen.

## Wat het doet

- **Begin met wat dan ook:** een populair sjabloon (of 🎲 Willekeurig; de populaire sjablonen komen van imgflip.com en zijn uit totdat je *Populaire sjablonen tonen* aanzet), je eigen afbeelding, een geplakte of gedeelde afbeelding, een leeg canvas (vierkant, breed, hoog of story, wit of zwart) of een **Collage**. Bewaar elke afbeelding als een van **Mijn sjablonen**; ★ favorieten.
- **Zoek sjablonen:** zoek op naam, of beschrijf de meme en **✨ Vraag AI** (optioneel, met de AI die je kiest in Instellingen → AI/Internet).
- **AI en Internet blijven uit totdat je ze wilt.** Instellingen → **AI/Internet**: **Wie antwoordt ✨** begint op **Uit** (geen ✨-knop ergens, niets wordt ooit naar een AI gestuurd) en **Internet** begint uit (terwijl het uit is, gaan de populaire sjablonen, imgflip-zoekopdrachten en gerelateerde sjablonen, 🔍 Scherper kopiëren en de eerste download van de gum en achtergrondverwijderaar niet online, en de app zegt waarom; updatecontroles hebben hun eigen schakelaars). AI-opties: **Claude** (je eigen sleutel), **OpenRouter** (je eigen sleutel), **Andere dienst** (een OpenAI-compatibel adres en sleutel die je intypt) of **Op deze pc (Ollama)**, waar niets je computer verlaat. Vink er meerdere aan en elke ✨ vraagt welke er antwoordt.
- **Tekstvakken:** sleep om te verplaatsen, sleep een hoek of zijde om te wijzigen, de ronde handgreep om te draaien; de tekst krimpt om te passen. Per vak: lettertype, kleur, omlijning, HOOFDLETTERS, schaduw, uitlijning, doorzichtig.
- **Meer gereedschappen:** **+ Afbeelding**, **Tekenen**, **Spatie** (een lege strook rond de afbeelding), **Draai** en spiegelen, **✂️ Bijsnijden** (sleep een kader, of kies Vrij, 1:1, 4:3, 16:9 of 9:16; **Knipt effen randen af** trimt lege randen), ongedaan maken / opnieuw doen, zoomen.
- **Bewegende memes:** een GIF (ook bewegende WebP en PNG) blijft bewegen in de editor, als de afbeelding zelf of erbovenop. **GIF** heeft afspelen, begin en einde, snelheid, grootte (**Onder 10 MB** past in Discord) en **Maak er een stilstaand beeld van**; een tekst kan maar een deel zichtbaar zijn. **GIF opslaan** maakt het bestand op je apparaat. **Kopiëren** zet hem op het klembord, klaar om in een chat te plakken (Windows; Linux heeft `wl-clipboard` of `xclip` nodig).
- **✂️ Wis & knip uit:** verwijder de achtergrond of wis dingen, met twee kleine open AI-modellen die **op je apparaat** draaien. De eerste keer vraagt de app voor het downloaden (zie *Wat het stuurt*); **Annuleren** downloadt niets.
- **🔍 Scherper kopiëren:** vindt de grootste, scherpste kopie van je afbeelding op het web, via de omgekeerde afbeeldingszoekmachines die je kiest. Geen enkele is aangevinkt totdat je ze kiest (zie *Wat het stuurt*). Als een zoekmachine de zoekopdracht weigert, om een robotcheck vraagt of niet bereikbaar is, zegt de app dat (bijvoorbeeld *"TinEye weigerde de zoekopdracht (fout 405)"*), nooit "niets gevonden".
- **Lijsten:** maakt van een lijst een kleine, scherpe afbeelding voor een chat. Typ de regels of gebruik **Plakken…** (één naam per regel, of een heel bericht: titel, koppen, namen, kleine tekst, aantallen, volgorde en notitie worden gelezen). Secties staan onder elkaar of naast elkaar, elk met een eigen teken en kleur. Kies de indeling (één regel, twee regels, kaarten, labels, alleen namen), 1 tot 4 kolommen, lettertype, kleuren en rand, of druk op **🎲 Verras me** voor een van de 100 kant-en-klare stijlen (zonder AI, niets online). **Afbeelding kopiëren**, **Opslaan** of **Als tekst kopiëren**; **Ongedaan maken** haalt ook een verwijderde lijst terug, en **Deze stijl bewaren** onthoudt een stijl voor de volgende lijst. Met een gekozen AI ontwerpen **✨ Stijl maken** en **✨ AI-verrassing** er een voor je. Met **+ Regel**, **+ Subregel** en **+ Sectie** bouw je hem met de hand op, ⋮⋮ sleept alles naar een andere plek en **Regellengte** bepaalt wanneer een regel afbreekt.
- **Uitgang:** **⧉ Nieuwe versie**, **Opslaan** (PNG, JPG of GIF), **Kopiëren** (Windows en Linux), **Delen** (Android).
- **Concepten:** elke wijziging wordt bewaard, dus een onafgemaakte meme komt terug na het sluiten. Opgeslagen memes blijven in **Mijn memes** (op een computer: een tabel met een grote preview), klaar om opnieuw te wijzigen. Druk op een afbeeldingspreview om het groter te zien.
- **Open een afbeelding van buitenaf:** open een afbeelding met aGoldenMeme (of sleep het naar de .exe), ook als de app al open is.
- **Op een computer:** sjablonen links, de meme in het midden, de tekstvakken rechts. De tabs zitten in de bovenste rij, met Instellingen en Controleer op updates rechts; met grote tekst blijft de bovenste rij één rij (de eigen dingen van de app worden eerst verkort, dan worden Controleer op updates en Instellingen iconen).
- **Instellingen:** in een breed venster is elke groep een kaart, in 2 of 3 kolommen, met één zoekbalk bovenaan (vindt ook bijna-overeenkomsten), en Updates en het Gevaarzone over de hele onderkant. **Waar de app staat** toont de .exe (AppImage) met **Tonen** en **Verplaatsen…** (Start met Windows en de snelkoppelingen volgen het).
- **Back-up (optioneel, uit):** het opslaan-icoon naast Instellingen. Een kopie van de instellingen van de app (je sleutels alleen in een kopie vergrendeld met een wachtwoord) gaat naar de locaties die je kiest: **een map** (OneDrive-, Google Drive- of Dropbox-mappen werken ook), **een USB-stick** (gekopieerd wanneer deze is aangesloten) of **WebDAV / Nextcloud** (alleen terwijl Internet aan is), elke wijziging, een keer per dag of alleen wanneer je drukt. **Vergrendelen met een wachtwoord** versleutelt de kopie (AES-256-GCM, sleutel uit je wachtwoord met scrypt); **Vergelijken** toont wat verschilt, en het terugbrengen van een kopie schrijft alleen de eigen instellingsnamen van de app. Op Android: een map die je kiest of WebDAV / Nextcloud, en elke kopie blijft ook in de app zelf.
- **Logboeken:** de app houdt een korte lijst van zijn eigen fouten bij, alleen op deze computer (`Settings\logs\errors.txt`, maximaal 512 KB, één oudere bestand bewaard; Reset leegt het). Er wordt niets gestuurd. **Exporteer mijn logboeken** bewaart een kopie met eerst persoonlijke gegevens eruit gehaald (je gebruikersnaam, de naam van deze computer, je thuismap, e-mail- en internetadressen, sleutels) en toont deze voordat je het opslaat.
- **Touchscreens:** veeg naar links of rechts om van tab te wisselen (op Android ook langs de tabbalk onderaan).
- **Updates:** *Controleer op updates* (Android: omtrekken); geïnstalleerd alleen wanneer je op Bijwerken drukt. *Controleer op updates wanneer de app opent* is optioneel. *Installeer direct wanneer ik op Controleer op updates druk* (Instellingen → Updates, uit) installeert een versie die een controle die je start vindt.
- **Je uiterlijk:** Lichte, Donkere en AMOLED-thema's, tekstgrootte, beweging, systeemvakopties en *Start met Windows* (Linux: *Start wanneer ik me aanmeld*), allemaal uit. Op Linux heeft het systeemvakicoon AppIndicator-ondersteuning nodig (op GNOME, een extensie).

**Alles begint uitgeschakeld.** Elke schakelaar in Instellingen staat de eerste keer dat je de app opent uit, en de app gaat niet online totdat je iets indrukt. Het thema volgt de licht/donker-instelling van je apparaat totdat je er een kiest.
Tekstvakstijlen (HOOFDLETTERS, omlijning, schaduw), Opslaan als JPG, Scherpere kleine memes, de sjabloonvoorstellingen en de "Gemaakt met"-link staan ook uitgeschakeld. **Instellingen → AI/Internet:** **Internet** staat uitgeschakeld en **Wie antwoordt ✨** staat op **Uit**. **Backup** staat uit. Logs worden alleen op deze computer bewaard.

## Downloaden en uitvoeren

### Windows 10 / 11 (64-bit)
1. Download **`aGoldenMeme.exe`** van de [laatste release](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Voer het uit. Er hoeft niets geïnstalleerd te worden.
3. Het bestand is niet code-ondertekend (dat kost elk jaar geld), dus Windows kan *"Windows heeft je pc beschermd"* tonen: klik op **Meer info → Alsnog uitvoeren**. Om zeker te weten dat het bestand echt is gebouwd uit deze code, zie [Zelf controleren](#checking-it-yourself).

### Linux (64-bit)
1. Download **`aGoldenMeme.AppImage`** van de [laatste release](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Maak het uitvoerbaar: rechtermuisknop → Eigenschappen → *Bestand als programma uitvoeren*, of `chmod +x aGoldenMeme.AppImage`.
3. Open het. Er hoeft niets geïnstalleerd te worden, geen beheerdersrechten nodig. Als het niet opent, start het dan vanuit een terminal om de reden te zien; sommige systemen hebben FUSE 2 nodig voor AppImages (Ubuntu 24.04 of nieuwer: `sudo apt install libfuse2t64`).

### Android 10 of nieuwer
1. Download **`aGoldenMeme.apk`** van de [nieuwste release](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) op je telefoon.
2. Open het en geef je browser toestemming om apps te installeren wanneer Android dit vraagt.
3. Installeer. Updates komen uitsluitend uit deze repo.

Of installeer het via [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), die elke aGolden-app installeert en bijwerkt.

De .exe en de AppImage worden uitgevoerd vanuit elke map waarin je ze plaatst, en je kunt ze op elk moment verplaatsen: wat de app bewaart, staat in
zijn eigen map (zie [Waar het dingen bewaart](#where-it-keeps-things)), nooit ernaast.

## Waar het dingen bewaart

- **Windows:** alles wat de app bewaart, staat in één map van je eigen Windows-account, `C:\Users\<you>\aGolden\aGoldenMeme`:
  `Settings` (concepten, Mijn memes, Mijn sjablonen, favorieten, de instellingen ervan, de AI-modellen zodra gedownload, je AI-sleutels als je er enige toevoegt, `logs` met de eigen foutenlijst van de app), `Files` (je opgeslagen memes, tenzij je een andere map kiest) en, als de app een hulpprogramma nodig heeft, `bin` (gecontroleerd op basis van de
  SHA-256 voor elke start; er wordt niets uitgevoerd vanuit een tijdelijke map). Alleen je account kan het openen, dus elk account
  op een gedeelde PC heeft het zijne.
- **Linux:** hetzelfde, in `~/aGolden/aGoldenMeme`.
- **Android:** instellingen en sleutels blijven binnen de app; bestanden die je opslaat gaan naar `Documents/aGoldenApps/aGoldenMeme` (oudere mappen worden één keer daarheen verplaatst; een bestand dat Android niet verplaatst, blijft waar het is).
- **De .exe (of AppImage) kan in elke map staan** en je kunt hem op elk moment verplaatsen: niets hangt af van waar hij staat. Hij verplaatst
  zichzelf nooit.
- **Kom je van een eerdere versie:** de instellingen ervan worden één keer hierheen verplaatst vanuit `%APPDATA%\aGoldenMeme` (Linux `~/.config/aGoldenMeme`);
  de oude map wordt alleen verwijderd nadat de kopie is gecontroleerd. Een bestandenmap die een eerdere versie gebruikte en nog steeds
  bestanden bevat, blijft in gebruik (niets verplaatst zichzelf).
- **Sleutels en wachtwoorden (je AI-sleutels, en de WebDAV- en Backup-wachtwoorden) worden versleuteld bewaard:** op Windows met de eigen bescherming van Windows voor je account (DPAPI), op Linux in de
  systeemkeyring (zonder keyring: alleen terwijl de app draait, dus je voert het de volgende keer opnieuw in), op Android in de Android Keystore.
  Eén die een eerdere versie in platte tekst bewaarde, wordt versleuteld de eerste keer dat het wordt gelezen.

**Instellingen → Bezig met opslaan → Wijzig…** kiest een andere map; **Gebruik de standaard** gaat terug. Als je het wijzigt, vraagt de app of wat al is opgeslagen moet worden verplaatst: niets verplaatst vanuit een map die je hebt gekozen (alleen vanuit de eigen Files-map); alles anders in die map blijft, en als er niets van de app zelf is, wordt er niets gevraagd. Instellingen → **Waar de app staat** toont waar de app zelf staat, met **Toon** en **Verplaats…**.

## Wat het op je PC raakt

### Windows
| | |
|---|---|
| **Leest** | De afbeeldingen die je opent, plakt of erin sleept. |
| **Notities van aGoldenHub** | Terwijl de app draait, kijkt het ongeveer twee keer per seconde naar twee kleine notitiebestanden in de eigen `Instellingen`-map: `quit.txt`, achtergelaten door [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) voordat het de app bijwerkt, deinstalleert of sluit, of door een tweede exemplaar van deze app als je **Force close** kiest (het open exemplaar sluit dan op de gewone manier), en `raise.txt`, achtergelaten door aGoldenHub als je de app daar klikt terwijl deze al open is (die komt dan naar voren). De app verwijdert de notitie en leest er niets uit; het verwijdert ook een overgebleven exemplaar bij het opstarten. Er gaat niets online. |
| **Schrijft** | `C:\Users\<you>\aGolden\aGoldenMeme\Files` (opgeslagen memes) en `C:\Users\<you>\aGolden\aGoldenMeme\Settings` (concepten, Mijn memes, Mijn sjablonen, favorieten, instellingen, de AI-modellen zodra gedownload, je AI-sleutels als je er welke toevoegt, versleuteld, en `logs`: de eigen foutenlijst van de app). |
| **Wijzigingen aan Windows** | Alleen als je *Start with Windows* inschakelt: één item in de opstartlijst van je gebruiker (Taakbeheer → Opstartprogramma's), verwijderd als je het uitschakelt. |
| **Beheerdersrechten** | Worden nooit gevraagd. |

### Linux
| | |
|---|---|
| **Leest** | De afbeeldingen die je opent, plakt of erin sleept. |
| **Schrijft** | `~/aGolden/aGoldenMeme/Settings` (concepten, Mijn memes, Mijn sjablonen, favorieten, instellingen, de AI-modellen zodra gedownload, je AI-sleutels als je er enige toevoegt, versleuteld, en `logs`: de eigen foutenlijst van de app), en `~/aGolden/aGoldenMeme/Files` (opgeslagen memes). Tijdens een door jou gekozen update: de nieuwe `.AppImage` wordt gedownload naast de versie die je draait en daarover hernoemd. |
| **Wijzigingen aan je systeem** | Alleen als je *Start wanneer ik inlog* inschakelt: één bestand in `~/.config/autostart`, verwijderd wanneer je het uitschakelt. |
| **Beheerdersrechten** | Worden nooit gevraagd. |

### Android
| | |
|---|---|
| **Leest** | De afbeeldingen die u opent, plakt of ermee deelt. |
| **Schrijft** | `Documents/aGoldenApps/aGoldenMeme` (opgeslagen memes) en zijn eigen privé-opslag. Alleen met Back-up aan: kopieën van de instellingen in de map die je kiest. |
| **Machtigingen** | Internet; eigen updates installeren (Android vraagt hierom). |

## Wat het via internet verstuurt

**Op zichzelf:** niets. Het controleert alleen op updates wanneer je op *Controleer op updates* drukt (Windows en Linux; of naar beneden veegt op Android), of elke keer dat het opent als je *Controleer op updates wanneer de app opent* inschakelt. Het installeert nooit vanzelf: je drukt op Bijwerken, tenzij je *Installeer direct wanneer ik op Controleer op updates druk* inschakelt (dan installeert een controle die je start wat het vindt).

- **Op Windows** is de ingebouwde spellingscontrole uit, dus er wordt geen spellingwoordenboek gedownload wanneer de app opent.

Alles anders gebeurt alleen wanneer je de functie gebruikt:

- **Sjablonen (uit totdat je ze aanzet):** `api.imgflip.com`, `i.imgflip.com`, `imgflip.com`: de populaire lijst en afbeeldingen met *Populaire sjablonen tonen*, en gerelateerde sjablonen in de editor met *Gerelateerde sjablonen tonen in de editor*. Er wordt niets van jou verzonden.
- **De AI die je kiest** (Instellingen → AI/Internet, begint op Uit), alleen voor **✨ Vraag AI**, "Meer als dit" en *Gebruik AI voor "Meer als dit" en gerelateerde sjablonen*: wat je typte en kleine kopieën van sjabloonafbeeldingen, met je sleutel. **Claude:** `api.anthropic.com`; **OpenRouter:** `openrouter.ai`; **Andere dienst:** het adres dat je typte; **Op deze pc (Ollama):** `127.0.0.1:11434`, wat nooit je computer verlaat. In **Lijsten** sturen ✨ Stijl maken en ✨ AI-verrassing de stijl die je beschrijft, de stijl die de lijst nu heeft, hoeveel regels er zijn en hoe lang de teksten zijn; nooit de namen, de kleine teksten of de titel.
- **WebDAV / Nextcloud**, alleen als je Backup met een WebDAV-locatie en Internet hebt aangezet: de back-upkopie, naar het adres dat je typte.
- **✂️ Wis & knip uit:** de eerste keer vraagt de app *"Dit downloadt ongeveer 72 MB een keer, van huggingface.co. Doorgaan?"*. Pas na **Download** haalt het de achtergrondverwijderaar *briaai/RMBG-1.4* (ongeveer 44 MB) en de gum *MI-GAN* (ongeveer 28 MB) van `huggingface.co` (geleverd via diens bestandshost `us.aws.cdn.hf.co`), bewaart ze en vraagt nooit opnieuw. **Annuleren** downloadt niets. De AI-engine zelf (ONNX Runtime Web) is in de app ingebouwd. Je afbeeldingen blijven op je apparaat.
- **🔍 Scherper kopiëren:** alleen als je erop drukt: **je afbeelding** (een kopie tot 1400 px) gaat alleen naar de zoekmachines die je in Instellingen hebt aangevinkt (Yandex, Google Lens, Bing, TinEye (via diens resultatenadres, `tineye.com/api/v1/result_json/`), SauceNAO, IQDB; er is er aanvankelijk geen aangevinkt). De pagina's en afbeeldingen die ze vinden, worden dan geopend en gedownload om ze met de jouwe te vergelijken.
- **Een GIF van een webpagina:** als je er een plakt of neerzet die in een browser is gekopieerd, of een link ernaar, en Internet aan staat, wordt de afbeelding opgehaald van het adres van die pagina. Er wordt niets van jou verstuurd.
- **Bijwerkcontroles:** `github.com`: waar het adres van de "nieuwste release" van deze repo naar wijst (dat is de nieuwste versie), en de gewone downloadlink van het bestand als je op Bijwerken drukt. GitHub telt geen van beide mee in het per uur limiet; als het ooit "te veel" zegt, vertelt de app je het tijdstip om het opnieuw te proberen.

- **De aGoldenHub-kaart en balk** (Instellingen → aGoldenHub): de kaart toont een van de andere openbare aGolden-apps, met een link naar
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **De aGoldenHub-balk onderaan de app tonen** (aanvankelijk uit) voegt een balk toe die door ze heen gaat. Beide zijn
  gewone links: er wordt niets geladen of verzonden totdat je erop klikt.

Dit is de volledige lijst van adressen in de code. Er is geen account, geen advertenties, geen analytics en geen logserver. Een AI-sleutel, als je er een toevoegt, blijft op je apparaat en gaat alleen naar de AI waartoe deze behoort.

## Pop-ups en opdrachtvensters

Elke vraag en bericht is een eigen pop-up van de app, in de eigen uitstraling ervan. Een command window wordt alleen in twee gevallen getoond, en een in-app pop-up zegt dat eerst, met wat het doet: terwijl een update wordt geïnstalleerd (**Update to v…**, **Force update**, of **Install right away when I press Check for updates**: het eigen command prompt van Windows wacht tot de app is gesloten, plaatst de nieuwe versie ter vervanging van de oude .exe, opent de app opnieuw en sluit zichzelf), en voor **Reset the app** / **Uninstall** in de Danger zone (het voltooit de klus zodra de app is gesloten).

**Force close** (aangeboden als je een tweede kopie opent terwijl er al één open is): als de open kopie als beheerder draait en Windows het sluiten weigert, zegt een pop-up dat en vraagt eerst. Pas na **Yes** start de app Windows PowerShell één keer, zonder venster, om Windows om beheerdersrechten te vragen (Windows toont zijn eigen vraag) en die kopie te sluiten; er wordt niets anders uitgevoerd. **No** laat alles zoals het is.

De vraag **Quit …?** (getoond als **Ask before quitting** aan staat) heeft een **Don't ask again**-vakje: als je dat aanvinkt en **Quit** drukt, wordt **Ask before quitting** uitgeschakeld, en Instellingen schakelt het weer in. Geen andere pop-up heeft zo’n vakje; de Danger zone en alles wat bestanden verplaatst of verwijdert, vraagt elke keer.

## Zelf controleren

- **De code:** alles wat de app uitvoert staat in deze repo (`desktop/` en `web/` voor Windows en Linux, `android/` voor Android).
- **Gebouwd door GitHub:** elke release wordt door GitHub Actions gemaakt uit deze code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), op de eigen machines van GitHub; er wordt niets handmatig geüpload. Elke release noemt de commit en bevat een link naar de exacte build.
- **Ondertekende attestaties:** GitHub ondertekent een record van welke build elk bestand heeft gemaakt. Met de [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenMeme.exe -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.apk -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.AppImage -R SirGoldenTaco/agoldenmeme-public
  ```

- **SHA-256 en VirusTotal:** elke release bevat de SHA-256 van elk bestand en een link naar de VirusTotal-scan (ongeveer 70 antivirus-engines).
- **Geen logserver:** de app heeft geen adres waarnaar logs of rapporten worden verzonden.
- **De Android-ondertekeningskey** is uitsluitend bestemd voor de openbare edities van aGolden; het certificaat noemt geen persoon (`CN=aGolden public edition`).
- **Bouw het zelf:** fork de repo en voer de *Build apps*-workflow uit, of op je PC:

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

## Het verwijderen

> ⚠️ **De app resetten** en **Verwijderen** kunnen niet ongedaan worden gemaakt: ze verwijderen je concepten, **Mijn memes**, **Mijn sjablonen**, favorieten, de gedownloade AI-modellen en de bijbehorende instellingen, inclusief je AI-sleutels en de foutlog. **Bestanden die je hebt opgeslagen blijven behouden**, tenzij je het vakje hieronder aanvinkt, en ook de kopieën van Backup (`Backups`, en de locaties die je hebt gekozen): verwijder deze zelf als je ze weg wilt.

**Via de app:** Instellingen → **Gevarenzone** (donkerrood, ingeklapt totdat je het opent). Druk drie keer op een knop, waarna de app
nogmaals vraagt en precies toont wat er gaat en wat er blijft; er gebeurt niets tenzij je Ja zegt.

- **De app resetten** leegt de `Settings`-map en opent deze opnieuw.
- **Verwijderen** verwijdert de `Settings`- en `bin`-map, de snelkoppelingen en het opstarten met Windows (Linux: bij het inloggen), en vertelt je
  waar de .exe staat (deze wordt alleen ook verwijderd als deze zich in de map van de app bevindt; anders verwijder je deze zelf).
  **Memes die je hebt opgeslagen blijven behouden**, tenzij je **Verwijder ook mijn opgeslagen bestanden (N bestanden, X MB)** aanvinkt (standaard niet aangevinkt). Een map die
  je zelf hebt gekozen, blijft altijd behouden. De map van de app wordt alleen verwijderd als er niets meer in overblijft.

**Handmatig:**

**Windows:** Sluit de app (ook via het systeemvak) en verwijder `aGoldenMeme.exe` waar je deze ook hebt geplaatst, en daarna `C:\Users\<you>\aGolden\aGoldenMeme`
(de `Files`-map hierin bevat wat je hebt opgeslagen: behoud deze als je dat wilt). Als je *Start met Windows* hebt ingeschakeld, schakel dit dan eerst uit.

**Linux:** Sluit de app (ook via het systeemvak) en verwijder `aGoldenMeme.AppImage`, en daarna `~/aGolden/aGoldenMeme`. Als je *Start wanneer ik inlog* hebt ingeschakeld,
schakel dit dan eerst uit (of verwijder het bijbehorende bestand in `~/.config/autostart`). Een sleutel die in je systeemkeyring is opgeslagen, blijft daar totdat je deze
verwijdert met de keyring-app van je desktop.

**Android:** Instellingen → Gevarenzone → **Verwijderen** (met hetzelfde vakje: als dit is aangevinkt, worden je opgeslagen bestanden in
`Documents/aGoldenApps/aGoldenMeme` direct verwijderd, zelfs als je de eigen verwijdering van Android daarna annuleert), of verwijder de app
zoals elke andere app (lang op het icoon drukken → Verwijderen): de instellingen en sleutels gaan er mee weg; bestanden die je hebt opgeslagen in
`Documents/aGoldenApps/aGoldenMeme` blijven behouden.

## Opmerkingen

- Windows 10 / 11 (64-bit), Linux (64-bit) en Android 10 of nieuwer.
- De populaire templates zijn foto's van anderen, afkomstig van imgflip.com; respecteer hun rechten wanneer je ze deelt.
- De lettertypen in `web/fonts` zijn open lettertypen (SIL Open Font License, zie `web/fonts/LICENSES.txt`).
- De AI-engine in `web/ort` is ONNX Runtime Web (MIT-licentie, zie [ONNXRUNTIME-LICENSE.txt](ONNXRUNTIME-LICENSE.txt)).
- Een hobbyproject, verstrekt zoals het is, zonder garantie.
- Een bug gevonden? [Open een issue](../../issues/new/choose) (houd persoonlijke gegevens eruit). Een beveiligingsprobleem? Zie [SECURITY.md](.github/SECURITY.md). In de app: **Instellingen → Idee voorstellen of bug melden** (opent deze pagina; de app zelf verstuurt niets).

## Wat is er veranderd

Zie [CHANGELOG.md](CHANGELOG.md). Elke release bevat ook een lijst met de bestanden die sinds de vorige release zijn gewijzigd, met een link naar de regel-voor-regelvergelijking.

## Licentie

[MIT](LICENSE).

## Over

Maakt memes op Windows, Linux en Android, in de stijl van de generator van imgflip: templates, tekst, afbeeldingen, tekenen. Geen account, geen tracking.
