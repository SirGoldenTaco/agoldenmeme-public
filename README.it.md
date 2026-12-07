<!-- source-sha256: b27367153dd1f5dca47d83ebcba23bef2948785e5b0d5a867fd521d37c8d4fdc -->
> Questa pagina è stata tradotta automaticamente e può contenere errori. La pagina in inglese è il riferimento: [README.md](README.md).

# aGoldenMeme

Crea meme su Windows, Linux e Android, nello stile del generatore di imgflip.

Gratuito e open source. I download sono creati a partire dal codice in questo repository da GitHub, e puoi verificarlo tu stesso (vedi [Checking it yourself](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 lingue: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 e 繁體中文. Tutte tranne l'inglese sono state tradotte con un modello AI locale e poi
verificate: alcune righe potrebbero rimanere in inglese o risultare un po' rigide. Benvenuti i suggerimenti (apri una segnalazione).

L'app si apre nella lingua del tuo dispositivo se disponibile, altrimenti in inglese. **Impostazioni → Lingua** la modifica in
qualsiasi momento: un menu che puoi comprimere, con una casella di ricerca, ogni lingua scritta nel suo nome. Ogni testo è all'interno
dell'app stessa (`web/lang/`): nulla viene tradotto online e nulla viene scaricato.

## Ringraziamenti speciali

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): mente umana, test e idee
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): mente umana, test e idee
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): mente umana, test e idee
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): mente umana, test e idee

## Anteprima

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-editor-dark.png"><img src="docs/screenshots/meme-editor-dark.png" width="420" alt="The editor"></a><br><b>L'editor</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-editor-light.png"><img src="docs/screenshots/meme-editor-light.png" width="420" alt="Light theme"></a><br><b>Tema chiaro</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-settings-dark.png"><img src="docs/screenshots/meme-settings-dark.png" width="420" alt="Settings (every option)"></a><br><b>Impostazioni (tutte le opzioni)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-phone-amoled.png"><img src="docs/screenshots/meme-phone-amoled.png" width="220" alt="On Android (AMOLED)"></a><br><b>Su Android (AMOLED)</b></td></tr>
</table>

<sub>Gli screenshot rappresentano l'interfaccia dell'app creata con questo codice (la piccola etichetta *Web* / *Android* accanto al suo nome indica la modalità di anteprima in cui sono stati scattati). Viene mostrata una tela vuota invece di un modello popolare, perché quelle immagini appartengono ad altre persone.</sub>

## Primo avvio

La prima volta che lo apri (e una volta dopo un aggiornamento), una breve **Configurazione iniziale** ti guida attraverso ogni impostazione, una schermata alla volta. Nulla cambia a meno che tu non lo modifichi; **Salta la configurazione iniziale** lascia tutto invariato e Impostazioni → Configurazione iniziale → **Esegui nuovamente la configurazione iniziale** la mostra di nuovo. **Chiedi prima di uscire** (Impostazioni, disattivato) fa sì che la X e Uscita chiedano conferma.

## Cosa fa

- **Parti da qualsiasi cosa:** un template popolare (o 🎲 Casuale; i template popolari provengono da imgflip.com e sono disattivati finché non attivi *Mostra i template popolari*), la tua immagine, un'immagine incollata o condivisa, una tela bianca (quadrata, ampia, alta o per storie, bianca o nera) o un **Collage**. Conserva qualsiasi immagine come uno dei tuoi **Template preferiti**; ★ preferiti.
- **Trova template:** cerca per nome o descrivi il meme e **✨ Chiedi a Claude** (opzionale, con la tua chiave API Claude).
- **L'AI rimane nascosta finché non la vuoi.** Impostazioni → **Mostra le funzionalità AI** è disattivata: finché non la attivi, nulla relativo all'AI appare da nessuna parte nell'app, ogni impostazione AI è disattivata e nulla viene mai inviato a un'AI.
- **Caselle di testo:** trascina per spostare, trascina un angolo o un lato per ridimensionare, la maniglia rotonda per ruotare; il testo si restringe per adattarsi. Per ogni casella: font, colore, contorno, TUTTO MAIUSCOLO, ombra, allineamento, trasparenza.
- **Altri strumenti:** **+ Immagine**, **Disegna**, **Spazio** (una striscia vuota attorno all'immagine), **Ruota** e specchia, annulla / ripeti, zoom.
- **✂️ Cancella e ritaglia:** rimuovi lo sfondo o cancella elementi, con due piccoli modelli AI che funzionano **sul tuo dispositivo**. La prima volta, l'app chiede prima di scaricarli (vedi *Cosa invia*); **Annulla** non scarica nulla.
- **🔍 Copia più nitida:** trova la copia più grande e nitida della tua immagine sul web, tramite i motori di ricerca immagini inversa che scegli. Nessuno è selezionato finché non li scegli (vedi *Cosa invia*). Se un motore rifiuta la ricerca, richiede un controllo robot o non è raggiungibile, l'app lo comunica (ad esempio *"TinEye ha rifiutato la ricerca (errore 405)"*), mai "nessun risultato trovato".
- **Esporta:** **⧉ Nuova versione**, **Salva** (PNG o JPG), **Copia** (Windows e Linux), **Condividi** (Android).
- **Bozze:** ogni modifica viene salvata, quindi un meme incompiuto ritorna dopo la chiusura. I meme salvati rimangono in **I miei meme**, pronti per essere modificati di nuovo.
- **Aggiornamenti:** *Controlla aggiornamenti* (Android: trascina verso il basso); installato solo quando premi Aggiorna. *Controlla aggiornamenti all'apertura dell'app* è opzionale. *Installa subito quando premo Controlla aggiornamenti* (Impostazioni → Aggiornamenti, disattivato) installa una versione che un controllo da te avviato trova.
- **Il tuo aspetto:** temi Chiaro, Scuro e AMOLED, dimensione del testo, opzioni della barra delle applicazioni e *Avvia con Windows* (Linux: *Avvia quando effettuo l'accesso*), tutto disattivato. Su Linux l'icona della barra delle applicazioni richiede il supporto AppIndicator (su GNOME, un'estensione).

**Tutto ha inizio.** Ogni impostazione in Impostazioni è disattivata la prima volta che apri l'app, e l'app non si connette online finché non premi qualcosa. Il tema segue l'impostazione chiara/scura del tuo dispositivo finché non ne scegli uno.
Gli stili delle caselle di testo (TUTTO MAIUSCOLO, contorno, ombra), Salva come JPG, Meme piccoli più nitidi e i suggerimenti per i modelli sono inizialmente attivati. 🖼️

## Scarica ed esegui

### Windows 10 / 11 (64-bit)
1. Scarica **`aGoldenMeme.exe`** dall'[ultima versione](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Esegui il file. Non è necessario installare nulla.
3. Il file non è firmato digitalmente (questo ha un costo annuale), quindi Windows potrebbe mostrare *"Windows ha protetto il tuo PC"*: clicca **Maggiori informazioni → Esegui comunque**. Per assicurarti che il file sia effettivamente costruito da questo codice, consulta [Verificalo tu stesso](#checking-it-yourself).

### Linux (64-bit)
1. Scarica **`aGoldenMeme.AppImage`** dalla [ultima versione](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Rendilo eseguibile: clic destro → Proprietà → *Consenti l'esecuzione del file come programma*, oppure `chmod +x aGoldenMeme.AppImage`.
3. Aprilo. Non c'è nulla da installare, non sono necessari diritti di amministratore. Se non si apre, avvialo da terminale per capire perché; alcuni sistemi necessitano di FUSE 2 per le AppImage (Ubuntu 24.04 o successivo: `sudo apt install libfuse2t64`).

### Android 10 o successivo
1. Scarica **`aGoldenMeme.apk`** dall' [ultima versione](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) sul tuo telefono.
2. Aprilo e consenti al tuo browser di installare app quando Android lo richiede.
3. Installa. Gli aggiornamenti provengono solo da questo repository.

Oppure installalo da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), che installa e aggiorna ogni app aGolden.

Il file .exe e l'AppImage vengono eseguiti da qualsiasi cartella in cui li metti e puoi spostarli in qualsiasi momento: ciò che l'app conserva è nella
sua cartella (vedi [Dove salva i dati](#where-it-keeps-things)), mai accanto ad essa.

## Dove salva i dati

- **Windows:** tutto ciò che l'app salva si trova in una cartella del tuo account Windows, `C:\Users\<you>\aGolden\aGoldenMeme`:
  `Settings` (bozze, I miei meme, I miei modelli, preferiti, le sue impostazioni, i modelli AI una volta scaricati, la tua chiave Claude se ne aggiungi una), `Files` (i tuoi meme salvati, a meno che tu non scelga un'altra cartella) e, se l'app necessita di un programma di supporto, `bin` (verificato con il suo
  SHA-256 prima di ogni avvio; nulla viene eseguito da una cartella temporanea). Solo il tuo account può aprirla, quindi ogni account
  su un PC condiviso ha la propria.
- **Linux:** lo stesso, in `~/aGolden/aGoldenMeme`.
- **Android:** impostazioni e chiavi rimangono all'interno dell'app; i file salvati vanno in `Documents/aGoldenApps/aGoldenMeme` (le cartelle precedenti vengono spostate lì una volta; un file che Android non consente di spostare rimane dove si trova).
- **L'eseguibile (.exe o AppImage) può essere posizionato in qualsiasi cartella** e puoi spostarlo in qualsiasi momento: nulla dipende da dove si trova. Non si sposta
  mai da solo.
- **Provenendo da una versione precedente:** le sue impostazioni vengono spostate qui una volta da `%APPDATA%\aGoldenMeme` (Linux `~/.config/aGoldenMeme`);
  la vecchia cartella viene rimossa solo dopo che la copia è stata verificata. Una cartella dei file utilizzata da una versione precedente che contiene ancora
  file continua a essere utilizzata (nulla si sposta da solo).
- **Le chiavi (la tua chiave API Claude) sono salvate in forma crittografata:** su Windows con la protezione nativa di Windows per il tuo account (DPAPI), su Linux nel
  portachiavi di sistema (senza portachiavi: solo mentre l'app è in esecuzione, quindi dovrai reinserirla la prossima volta), su Android in Android Keystore.
  Una chiave di una versione precedente memorizzata in testo semplice viene crittografata la prima volta che viene letta.

**Impostazioni → Salvataggio → Cambia…** seleziona un'altra cartella; **Usa l'impostazione predefinita** torna indietro. Quando la modifichi, l'app chiede se spostare ciò che è già salvato: nulla viene spostato da una cartella che hai scelto (solo dalla sua cartella Files); qualsiasi altra cosa in quella cartella rimane e, se non contiene nulla di suo, non viene chiesto nulla. Impostazioni → **Cartella dell'app** → **Apri** mostra dove si trova l'app stessa.

## Cosa tocca sul tuo PC

### Windows
| | |
|---|---|
| **Immagini lette** | Le immagini che apri, incolli o trascini. |
| **Note da aGoldenHub** | Mentre l'app è in esecuzione, cerca circa due volte al secondo due piccoli file di notifica nella sua cartella `Settings`: `quit.txt`, lasciato da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) prima di aggiornare, disinstallare o chiudere l'app, o da una seconda copia di questa app quando scegli **Forza chiusura** (la copia aperta si chiude normalmente), e `raise.txt`, lasciato da aGoldenHub quando fai clic sull'app lì mentre è già aperta (viene portata in primo piano). L'app elimina la nota e non legge nulla da essa; elimina anche un residuo all'avvio. Nulla viene inviato online. |
| **Immagini scritte** | `C:\Users\<you>\aGolden\aGoldenMeme\Files` (meme salvati) e `C:\Users\<you>\aGolden\aGoldenMeme\Settings` (bozze, I miei meme, I miei modelli, preferiti, impostazioni, i modelli AI una volta scaricati, la tua chiave Claude se ne aggiungi una, criptati). |
| **Modifiche a Windows** | Solo se attivi *Avvia con Windows*: una voce nella lista di avvio del tuo utente (Task Manager → App di avvio), rimossa quando lo disattivi. |
| **Diritti di amministratore** | Mai richiesti. |

### Linux
| | |
|---|---|
| **Legge** | Le immagini che apri, incolli o trascini. |
| **Scrive** | `~/aGolden/aGoldenMeme/Settings` (bozze, I miei meme, I miei modelli, preferiti, impostazioni, i modelli AI una volta scaricati, la tua chiave Claude se la aggiungi, criptati), e `~/aGolden/aGoldenMeme/Files` (meme salvati). Durante un aggiornamento che hai scelto: il nuovo `.AppImage` viene scaricato accanto a quello in esecuzione e lo sovrascrive. |
| **Modifiche al tuo sistema** | Solo se attivi *Avvia all'accesso*: un file in `~/.config/autostart`, rimosso quando lo disattivi. |
| **Privilegi di amministratore** | Mai richiesti. |

### Android
| | |
|---|---|
| **Legge** | Le immagini che apri, incolli o condividi con l'app. |
| **Scrive** | `Documents/aGoldenApps/aGoldenMeme` (meme salvati) e il suo spazio di archiviazione privato. |
| **Permessi** | Internet; installa i propri aggiornamenti (richiesto da Android). |

## Cosa invia via internet

**Di per sé:** nulla. Controlla gli aggiornamenti solo quando premi *Verifica aggiornamenti* (Windows e Linux; oppure scorri verso il basso su Android), oppure ogni volta che si apre se attivi *Verifica aggiornamenti all'apertura dell'app*. Non si installa da solo: premi Aggiorna, a meno che tu non attivi *Installa subito quando premo Verifica aggiornamenti* (in tal caso, una verifica che avvii installa ciò che trova).

- **Su Windows,** il correttore ortografico integrato è disattivato, quindi nessun dizionario ortografico viene scaricato all'apertura dell'app.

Tutto il resto accade solo quando usi la funzione:

- **Modelli (disattivati finché non li attivi):** `api.imgflip.com`, `i.imgflip.com`, `imgflip.com`: l'elenco popolare e le immagini con *Mostra i modelli popolari*, e modelli correlati nell'editor con *Mostra modelli correlati nell'editor*. Nulla di tuo viene inviato.
- **✨ Chiedi a Claude, "Simili a questo" (opzionale, disattivato per impostazione predefinita):** ciò che hai digitato e piccole copie delle immagini dei modelli a `api.anthropic.com`, con la tua chiave API Claude.
- **✂️ Cancella e ritaglia:** la prima volta, l'app chiede *"Questo scarica circa 72 MB una volta da huggingface.co. Continua?"*. Solo dopo **Scarica** ottiene il rimuovi sfondo *briaai/RMBG-1.4* (circa 44 MB) e la gomma *MI-GAN* (circa 28 MB) da `huggingface.co` (serviti dal suo host di file `us.aws.cdn.hf.co`), li conserva e non chiede più. **Annulla** non scarica nulla. Il motore AI stesso (ONNX Runtime Web) è integrato nell'app. Le tue immagini rimangono sul tuo dispositivo.
- **🔍 Copia più nitida:** solo quando la premi: **la tua immagine** (una copia fino a 1400 px) va solo ai motori di ricerca che hai selezionato nelle Impostazioni (Yandex, Google Lens, Bing, TinEye (tramite il suo indirizzo dei risultati, `tineye.com/api/v1/result_json/`), SauceNAO, IQDB; nessuno è selezionato all'inizio). Le pagine e le immagini che trovano vengono quindi aperte e scaricate per essere confrontate con le tue.
- **Controlli aggiornamenti:** `github.com`: dove punta l'indirizzo "ultima versione" di questo repository (cioè l'ultima versione), e il link di download diretto del file quando premi Aggiorna. GitHub non conta nessuno dei due ai fini del limite orario; se dovesse mai dire "troppe", l'app ti dice quando riprovare.

- **La scheda e la barra di aGoldenHub** (Impostazioni → aGoldenHub): la scheda mostra una delle altre app aGolden pubbliche, con un link a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostra la barra di aGoldenHub nella parte inferiore dell'app** (disattivata inizialmente) aggiunge una barra che le attraversa. Entrambi sono
  semplici link: nulla viene caricato o inviato finché non ne clicchi uno.

Questa è la lista completa degli indirizzi nel codice. Non ci sono account, pubblicità, analisi o server di log. Una chiave API di Claude, se la aggiungi, rimane sul tuo dispositivo e viene inviata solo a `api.anthropic.com` (ogni risposta costa pochi centesimi sul tuo account Claude Console). 🚀

## Pop-up e finestre di comando

Ogni domanda e messaggio è una pop-up propria dell'app, con il suo aspetto personalizzato. Una finestra di comando appare solo in due casi, e una pop-up interna lo comunica prima, spiegando cosa fa: durante l'installazione di un aggiornamento (**Aggiorna a v…**, **Aggiorna forzatamente**, o **Installa subito quando premo Controlla aggiornamenti**: il prompt dei comandi di Windows attende la chiusura dell'app, sostituisce il vecchio file .exe con la nuova versione, riapre l'app e si chiude), e per **Ripristina l'app** / **Disinstalla** nella Zona Pericolosa (completa l'operazione una volta che l'app è stata chiusa).

**Chiudi forzatamente** (proposto quando si apre una seconda copia mentre una è già aperta): se la copia aperta è in esecuzione come amministratore e Windows rifiuta di chiuderla, una pop-up lo comunica e chiede conferma. Solo dopo aver premuto **Sì** l'app avvia Windows PowerShell una sola volta, senza finestra, per chiedere a Windows i diritti di amministratore (Windows mostra la sua domanda) e chiudere quella copia; non viene eseguito altro. **No** lascia tutto invariato.

La domanda **Vuoi uscire…?** (visualizzata quando **Chiedi prima di uscire** è attivo) ha una casella **Non chiedere più**: selezionandola e premendo **Esci**, disattiva **Chiedi prima di uscire**, e le Impostazioni lo riattivano. Nessun'altra pop-up ha una casella del genere; la Zona Pericolosa e qualsiasi operazione che sposti o elimini file chiedono conferma ogni volta.

## Verifica manuale

- **Il codice:** tutto il codice che esegue l'app è in questo repository (`desktop/` e `web/` per Windows e Linux, `android/` per Android).
- **Creato da GitHub:** ogni release è creata da GitHub Actions a partire da questo codice ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sulle macchine di GitHub; nulla viene caricato manualmente. Ogni release indica il commit e fornisce un collegamento al build esatto.
- **Attestazioni firmate:** GitHub firma un record di quale build ha creato ogni file. Con il [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenMeme.exe -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.apk -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.AppImage -R SirGoldenTaco/agoldenmeme-public
  ```

- **SHA-256 e VirusTotal:** ogni release elenca l'SHA-256 di ogni file e collega la scansione su VirusTotal (circa 70 motori antivirus).
- **Nessun server di log:** l'app non ha indirizzi a cui inviare log o report.
- **La chiave di firma Android** appartiene solo alle edizioni pubbliche di aGolden; il suo certificato non riporta il nome di alcuna persona (`CN=aGolden public edition`).
- **Compilalo tu stesso:** esegui il fork del repository ed esegui il workflow *Build apps*, oppure sul tuo PC:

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

> ⚠️ **Reset the app** e **Uninstall** non possono essere annullati: cancellano le tue bozze, **I miei meme**, **I miei modelli**, i preferiti, i modelli AI scaricati e le sue impostazioni, inclusa la tua chiave Claude. **I file che hai salvato rimangono** a meno che tu non spunti la casella qui sotto.

**Dall'app:** Impostazioni → **Zona pericolosa** (rosso scuro, ripiegata finché non la apri). Premi un pulsante 3 volte, quindi l'app
ti chiede di nuovo e mostra esattamente cosa va e cosa rimane; nulla accade finché non dici Sì.

- **Reset the app** svuota la sua cartella `Settings` e la riapre.
- **Uninstall** rimuove le sue cartelle `Settings` e `bin`, le sue scorciatoie e l'avvio con Windows (Linux: all'accesso), quindi ti
  indica dove si trova il .exe (viene eliminato solo se si trova all'interno della cartella dell'app; altrimenti, eliminalo tu stesso).
  **I meme che hai salvato rimangono**, a meno che tu non spunti **Elimina anche i miei file salvati (N file, X MB)** (deselezionata all'inizio). Una cartella che
  hai scelto tu rimane sempre. La cartella dell'app va solo se non è rimasto nulla al suo interno.

**Manualmente:**

**Windows:** Chiudilo (anche dalla barra delle applicazioni) ed elimina `aGoldenMeme.exe` ovunque tu l'abbia messo, quindi `C:\Users\<you>\aGolden\aGoldenMeme`
(la sua cartella `Files` contiene ciò che hai salvato: conservala se la vuoi). Se hai attivato *Avvia con Windows*, disattivala prima.

**Linux:** Chiudilo (anche dalla barra delle applicazioni) ed elimina `aGoldenMeme.AppImage`, quindi `~/aGolden/aGoldenMeme`. Se hai attivato *Avvia all'accesso*,
disattivala prima (o elimina il suo file in `~/.config/autostart`). Una chiave conservata nel tuo portachiavi di sistema rimane lì finché non la rimuovi
con l'app portachiavi del tuo desktop.

**Android:** Impostazioni → Zona pericolosa → **Uninstall** (con la stessa casella: quando è spuntata, i tuoi file salvati in
`Documents/aGoldenApps/aGoldenMeme` vengono eliminati immediatamente, anche se poi annulli la disinstallazione di Android), oppure disinstallalo
come qualsiasi app (tieni premuta l'icona → Disinstalla): le sue impostazioni e le chiavi vengono eliminate insieme ad esso; i file che hai salvato in
`Documents/aGoldenApps/aGoldenMeme` rimangono.

## Notes

- Windows 10 / 11 (64-bit), Linux (64-bit) e Android 10 o versioni successive.
- I modelli più popolari sono immagini di altri utenti, mostrate da imgflip.com; rispetta i loro diritti quando le condividi.
- I font in `web/fonts` sono font open source (SIL Open Font License, vedi `web/fonts/LICENSES.txt`).
- Il motore di intelligenza artificiale in `web/ort` è ONNX Runtime Web (licenza MIT, vedi [ONNXRUNTIME-LICENSE.txt](ONNXRUNTIME-LICENSE.txt)).
- Un progetto personale, fornito così com'è, senza garanzie.
- Hai trovato un bug? [Apri una segnalazione](../../issues/new/choose) (evita di includere dati personali). Un problema di sicurezza? Vedi [SECURITY.md](.github/SECURITY.md).

## Cosa è cambiato

Consulta [CHANGELOG.md](CHANGELOG.md). Ogni rilascio elenca anche i file modificati rispetto a quello precedente, con un collegamento al confronto riga per riga.

## Licence

[MIT](LICENSE).

## About

Crea meme su Windows, Linux e Android, nello stile del generatore di imgflip: modelli, testo, immagini, disegno. Nessun account, nessun tracciamento.
