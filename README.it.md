<!-- source-sha256: c1add89e77b8ad08a844bc9ac0256113990db242ca3660656a09ca005f8ba61f -->
> Questa pagina è stata tradotta automaticamente e può contenere errori. La pagina in inglese è il riferimento: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenMeme" width="100%"></p>

# aGoldenMeme

Crea meme su Windows, Linux e Android, nello stile del generatore di imgflip.

Libera e open source. I download vengono generati dal codice in questo repository da GitHub, e puoi verificarlo tu stesso (vedi [Verificarlo da soli](#checking-it-yourself)).

## Lingue

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 lingue: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Tutte tranne l'inglese sono state tradotte con un modello di IA locale e poi
verificate: alcune righe potrebbero restare in inglese o risultare un po' rigide. Le correzioni sono benvenute (apri un issue).

L'app si apre nella lingua del tuo dispositivo, se disponibile, altrimenti in inglese. **Impostazioni → Language** la modifica in qualsiasi momento: un menu che puoi comprimere, con una casella di ricerca, in cui ogni lingua è scritta con il proprio nome. Tutto il testo si trova all'interno dell'app (`web/lang/`): nulla viene tradotto online e nulla viene scaricato.

## Ringraziamenti speciali

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cervello umano, test e idee
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cervello umano, test e idee
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cervello umano, test e idee
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cervello umano, test e idee

## Anteprima

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-editor-dark.png"><img src="docs/screenshots/meme-editor-dark.png" width="420" alt="L'editor"></a><br><b>L'editor</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-editor-light.png"><img src="docs/screenshots/meme-editor-light.png" width="420" alt="Tema chiaro"></a><br><b>Tema chiaro</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-settings-dark.png"><img src="docs/screenshots/meme-settings-dark.png" width="420" alt="Impostazioni (ogni opzione)"></a><br><b>Impostazioni (ogni opzione)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-phone-amoled.png"><img src="docs/screenshots/meme-phone-amoled.png" width="220" alt="Su Android (AMOLED)"></a><br><b>Su Android (AMOLED)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-gif-dark.png"><img src="docs/screenshots/meme-gif-dark.png" width="420" alt="Meme animati (GIF)"></a><br><b>Meme animati (GIF)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-lists-dark.png"><img src="docs/screenshots/meme-lists-dark.png" width="420" alt="Liste"></a><br><b>Liste</b></td></tr>
</table>

<sub>Le screenshot mostrano l'interfaccia dell'app creata da questo codice (la piccola etichetta *Web* / *Android* accanto al suo nome indica la modalità di anteprima in cui sono state scattate). Viene mostrato un canvas vuoto al posto di un template popolare, perché quelle immagini appartengono ad altre persone.</sub>

## Primo avvio

La prima volta che lo apri (e una volta dopo un aggiornamento), una breve **Configurazione iniziale** percorre ogni impostazione: un percorso di passaggi in cui puoi saltare avanti e indietro, con le impostazioni di ogni passaggio presentate come grandi card che mostrano ciò che hai modificato e **Annulla**, con Indietro e Avanti sempre visibili. Nulla viene modificato a meno che tu non lo modifichi; **Salta la configurazione iniziale** lascia tutto com'è, e Impostazioni → Configurazione iniziale → **Esegui di nuovo la configurazione iniziale** la mostra di nuovo. **Chiedi prima di uscire** (Impostazioni, disattivato) fa sì che X e Esci chiedano prima.

## Cosa fa

- **Parti da qualsiasi cosa:** un modello popolare (o 🎲 Casuale; i modelli popolari provengono da imgflip.com e sono disattivati finché non attivi *Mostra i modelli più popolari*), la tua immagine, un'immagine incollata o condivisa, una tela vuota (quadrata, larga, alta o story, bianca o nera) o un **Collage**. Conserva qualsiasi immagine come uno dei tuoi **I miei modelli**; ★ preferiti.
- **Trova modelli:** cerca per nome, oppure descrivi il meme e **✨ Chiedi all'AI** (facoltativo, con l'AI che scegli in Impostazioni → AI/Internet).
- **AI e Internet restano disattivati finché non li vuoi.** Impostazioni → **AI/Internet**: **Chi risponde ✨** parte da **Spento** (nessun pulsante ✨ ovunque, nulla viene mai inviato a un'AI) e **Internet** parte spento (mentre è spento, i modelli popolari, la ricerca su imgflip e i modelli correlati, 🔍 Copia più nitida e il primo download dello strumento di cancellazione e rimozione dello sfondo non vanno online, e l'app spiega perché; i controlli degli aggiornamenti hanno i propri interruttori). Scelte AI: **Claude** (la tua chiave), **OpenRouter** (la tua chiave), **Altro servizio** (un indirizzo e una chiave compatibili con OpenAI che digiti) o **Su questo PC (Ollama)**, dove nulla lascia il tuo computer. Spunta più opzioni e ogni ✨ chiede quale risponde.
- **Caselli di testo:** trascina per spostare, trascina un angolo o un lato per ridimensionare, la maniglia rotonda per ruotare; il testo si riduce per adattarsi. Per ogni casello: font, colore, contorno, TUTTO MAIUSCOLO, ombra, allineamento, trasparenza.
- **Altri strumenti:** **+ Immagine**, **Disegna**, **Spazio** (una striscia vuota attorno all'immagine), **Ruota** e specchia, **✂️ Ritaglia** (trascina un riquadro, oppure scegli Libero, 1:1, 4:3, 16:9 o 9:16; **Taglia bordi uniformi** ritaglia i margini vuoti), annulla / ripristina, zoom.
- **Meme animati:** un GIF (anche WebP e PNG animati) continua a muoversi nell'editor, come immagine principale o aggiunto sopra. **GIF** ha riproduzione, inizio e fine, velocità, dimensione (**Sotto i 10 MB** va bene per Discord) e **Rendila un'immagine fissa**; un testo può comparire solo per una parte. **Salva GIF** crea il file sul tuo dispositivo. **Copia** lo mette negli appunti, pronto da incollare in una chat (Windows; Linux richiede `wl-clipboard` o `xclip`).
- **✂️ Cancella e ritaglia:** rimuovi lo sfondo o cancella oggetti, con due piccoli modelli AI aperti che girano **sul tuo dispositivo**. La prima volta, l'app chiede prima di scaricarli (vedi *Cosa invia*); **Annulla** non scarica nulla.
- **🔍 Copia più nitida:** trova la copia più grande e nitida della tua immagine sul web, tramite i motori di ricerca inversa delle immagini che scegli. Nessuno è spuntato finché non li selezioni (vedi *Cosa invia*). Se un motore rifiuta la ricerca, chiede un controllo robot o non è raggiungibile, l'app lo dice (ad esempio *"TinEye ha rifiutato la ricerca (errore 405)"*), mai "niente trovato".
- **Liste:** trasforma una lista in un'immagine piccola e nitida per una chat. Scrivi le righe o usa **Incolla…** (un nome per riga, o un messaggio intero: vengono letti titolo, intestazioni, nomi, testo piccolo, quantità, ordine e nota). Le sezioni stanno una sotto l'altra o affiancate, ognuna con il suo segno e il suo colore. Scegli la disposizione (una riga, due righe, schede, etichette, solo nomi), da 1 a 4 colonne, il carattere, i colori e la cornice, oppure premi **🎲 Sorprendimi** per uno dei 100 stili già pronti (senza AI, niente online). **Copia immagine**, **Salva** o **Copia come testo**; **Annulla** riporta anche una lista eliminata, e **Tieni questo stile** conserva uno stile per la prossima lista. Con un'AI scelta, **✨ Crea uno stile** e **✨ Sorpresa dell'AI** ne disegnano uno per te. **+ Riga**, **+ Sottoriga** e **+ Sezione** la costruiscono a mano, ⋮⋮ trascina qualsiasi cosa in un altro punto e **Lunghezza delle righe** dice quando una riga va a capo.
- **Uscita:** **⧉ Nuova versione**, **Salva** (PNG, JPG o GIF), **Copia** (Windows e Linux), **Condividi** (Android).
- **Bozze:** ogni modifica viene conservata, quindi un meme incompleto torna dopo la chiusura. I meme salvati restano in **I miei meme** (su un computer: una tabella con un'anteprima grande), pronti per essere modificati di nuovo. Premi un'anteprima dell'immagine per vederla più grande.
- **Apri un'immagine dall'esterno:** apri un'immagine con aGoldenMeme (o trascinala sul .exe), anche se l'app è già aperta.
- **Su un computer:** modelli a sinistra, meme al centro, caselli di testo a destra. Le schede sono nella riga superiore, con Impostazioni e Controlla aggiornamenti a destra; con testo grande la riga superiore resta su una riga (gli elementi dell'app si accorciano prima, poi Controlla aggiornamenti e Impostazioni diventano icone).
- **Impostazioni:** in una finestra larga ogni gruppo è una scheda, in 2 o 3 colonne, con una ricerca in alto (trova anche corrispondenze approssimative), e Aggiornamenti e la Zona di pericolo in basso a tutto schermo. **Dove si trova l'app** mostra il .exe (AppImage) con **Mostra** e **Sposta…** (Avvia con Windows e le scorciatoie lo seguono).
- **Backup (facoltativo, disattivato):** l'icona di salvataggio accanto a Impostazioni. Una copia delle impostazioni dell'app (le tue chiavi solo in una copia bloccata con password) va nei luoghi che scegli: **una cartella** (funzionano anche cartelle OneDrive, Google Drive o Dropbox), **una chiavetta USB** (copiata quando è collegata) o **WebDAV / Nextcloud** (solo mentre Internet è acceso), a ogni modifica, una volta al giorno o solo quando premi. **Blocca con una password** cifra la copia (AES-256-GCM, chiave dalla tua password con scrypt); **Confronta** mostra le differenze, e riportare una copia scrive solo i nomi delle impostazioni dell'app. Su Android: una cartella a tua scelta o WebDAV / Nextcloud, e ogni copia resta anche dentro l'app.
- **Log:** l'app mantiene un breve elenco dei propri errori solo su questo computer (`Settings\logs\errors.txt`, al massimo 512 KB, un file più vecchio conservato; Reset lo svuota). Nulla viene inviato. **Esporta i miei log** salva una copia con i dettagli personali rimossi prima (il tuo nome utente, il nome di questo computer, la tua cartella home, indirizzi e-mail e internet, chiavi) e la mostra prima che tu la salvi.
- **Schermi touch:** scorri a sinistra o a destra per cambiare scheda (su Android anche lungo la barra delle schede in basso).
- **Aggiornamenti:** *Controlla aggiornamenti* (Android: tira verso il basso); installato solo quando premi Aggiorna. *Controlla aggiornamenti all'apertura dell'app* è facoltativo. *Installa subito quando premo Controlla aggiornamenti* (Impostazioni → Aggiornamenti, disattivato) installa una versione che un controllo avviato da te trova.
- **Il tuo aspetto:** temi Chiaro, Scuro e AMOLED, dimensione del testo, movimento, opzioni del vassoio di sistema e *Avvia con Windows* (Linux: *Avvia quando accedo*), tutti disattivati. Su Linux l'icona del vassoio di sistema richiede il supporto AppIndicator (su GNOME, un'estensione).

**Tutto parte spento.** Ogni interruttore in Impostazioni è spento la prima volta che apri l'app, e l'app non va online finché non premi qualcosa. Il tema segue l'impostazione chiaro / scuro del tuo dispositivo finché non ne scegli uno.
Gli stili delle caselle di testo (TUTTO MAIUSCOLO, contorno, ombra), Salva come JPG, Meme piccoli più nitidi, i suggerimenti dei modelli e il link "Made with" partono anch'essi spenti. **Impostazioni → AI/Internet:** **Internet** parte spento e **Who answers ✨** parte a **Spento**. **Backup** è spento. I log vengono conservati solo su questo computer.

## Scarica ed esegui

### Windows 10 / 11 (64-bit)
1. Scarica **`aGoldenMeme.exe`** dalla [release più recente](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Esegui il file. Non è necessario installare nulla.
3. Il file non è firmato digitalmente (un costo che si ripete ogni anno), quindi Windows potrebbe visualizzare il messaggio *"Windows ha protetto il tuo PC"*: clicca su **Altre informazioni → Esegui comunque**. Per verificare che il file sia stato effettivamente compilato da questo codice, consulta [Verifica personale](#checking-it-yourself).

### Linux (64-bit)
1. Scarica **`aGoldenMeme.AppImage`** dall'[ultima release](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Rendilo eseguibile: tasto destro → Proprietà → *Consenti l'esecuzione del file come programma*, oppure `chmod +x aGoldenMeme.AppImage`.
3. Aprilo. Niente da installare, nessun diritto di amministratore. Se non si apre, avvialo da un terminale per vedere il motivo; alcuni sistemi necessitano di FUSE 2 per gli AppImage (Ubuntu 24.04 o versioni successive: `sudo apt install libfuse2t64`).

### Android 10 o versioni successive
1. Scarica **`aGoldenMeme.apk`** dall'[ultima release](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) sul tuo telefono.
2. Aprilo e consenti al browser di installare le app quando Android lo richiede.
3. Installa. Gli aggiornamenti provengono esclusivamente da questo repository.

Oppure installalo da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), che installa e aggiorna ogni app aGolden.

Il file .exe e l'AppImage vengono eseguiti da qualsiasi cartella in cui li posizioni e puoi spostarli in qualsiasi momento: ciò che l'app conserva si trova nella sua cartella dedicata (vedi [Dove conserva i dati](#where-it-keeps-things)), mai accanto ad essa.

## Dove conserva i dati

- **Windows:** tutto ciò che l'app conserva si trova in una singola cartella del tuo account Windows, `C:\Users\<you>\aGolden\aGoldenMeme`:
  `Settings` (bozze, I miei meme, I miei modelli, preferiti, le sue impostazioni, i modelli AI una volta scaricati, le tue chiavi AI se ne aggiungi, `logs` con l'elenco degli errori dell'app), `Files` (i tuoi meme salvati, a meno che tu non scelga un'altra cartella) e, se l'app ha bisogno di un programma di supporto, `bin` (verificato tramite SHA-256 prima di ogni avvio; nulla viene eseguito da una cartella temporanea). Solo il tuo account può aprirla, quindi ogni account
  su un PC condiviso ha la propria.
- **Linux:** lo stesso, in `~/aGolden/aGoldenMeme`.
- **Android:** le impostazioni e le chiavi restano all'interno dell'app; i file che salvi vengono salvati in `Documents/aGoldenApps/aGoldenMeme` (le cartelle più vecchie vengono spostate lì una sola volta; un file che Android non consente di spostare resta dove si trova).
- **Il .exe (o AppImage) può trovarsi in qualsiasi cartella** e puoi spostarlo in qualsiasi momento: nulla dipende dalla sua posizione. Non si
  sposta mai da solo.
- **Se provieni da una versione precedente:** le sue impostazioni vengono spostate qui una sola volta da `%APPDATA%\aGoldenMeme` (Linux `~/.config/aGoldenMeme`);
  la vecchia cartella viene rimossa solo dopo che la copia è stata verificata. Una cartella file usata da una versione precedente che contiene ancora
  file continua a essere utilizzata (nulla si sposta da solo).
- **Le chiavi e le password (le tue chiavi AI, e le password WebDAV e Backup) sono conservate in forma cifrata:** su Windows con la protezione nativa di Windows per il tuo account (DPAPI), su Linux nel
  keyring di sistema (senza keyring: solo mentre l'app è in esecuzione, quindi dovrai reinserirle la prossima volta), su Android nell'Android Keystore.
  Una chiave che una versione precedente conservava in testo semplice viene cifrata la prima volta che viene letta.

**Impostazioni → Salvataggio in corso → Modifica…** seleziona un'altra cartella; **Usa predefinito** ripristina quella originale. Quando la modifichi, l'app chiede se spostare ciò che è già stato salvato: nulla viene spostato da una cartella che hai scelto (solo dalla sua cartella Files); qualsiasi altra cosa in quella cartella resta al suo posto, e se non c'è nulla di suo, non viene fatta alcuna domanda. Impostazioni → **Dove si trova l'app** mostra dove si trova l'app stessa, con **Mostra** e **Sposta…**.

## Cosa modifica sul tuo PC

### Windows
| | |
|---|---|
| **Reads** | Le immagini che apri, incolli o trascini. |
| **Notes from aGoldenHub** | Mentre l'app è in esecuzione, cerca circa due volte al secondo due piccoli file di nota nella sua cartella `Settings`: `quit.txt`, lasciato da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) prima di aggiornare, disinstallare o chiudere l'app, o da una seconda copia di questa app quando scegli **Force close** (la copia aperta si chiude quindi nel modo normale), e `raise.txt`, lasciato da aGoldenHub quando clicchi l'app lì mentre è già aperta (viene portata in primo piano). L'app elimina la nota e non ne legge il contenuto; elimina anche un file residuo all'avvio. Nessun dato viene inviato online. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenMeme\Files` (meme salvati) e `C:\Users\<you>\aGolden\aGoldenMeme\Settings` (bozze, I miei meme, I miei modelli, preferiti, Impostazioni, i modelli AI una volta scaricati, le tue chiavi AI se ne aggiungi, cifrate, e `logs`: l'elenco degli errori dell'app). |
| **Changes to Windows** | Solo se attivi *Start with Windows*: una voce nell'elenco di avvio del tuo utente (Gestione attività → App di avvio), rimossa quando la disattivi. |
| **Administrator rights** | Mai richieste. |

### Linux
| | |
|---|---|
| **Reads** | Le immagini che apri, incolli o trascini. |
| **Writes** | `~/aGolden/aGoldenMeme/Settings` (bozze, I miei meme, I miei modelli, preferiti, impostazioni, i modelli AI una volta scaricati, le tue chiavi AI se ne aggiungi, crittografate, e `logs`: l'elenco degli errori dell'app), e `~/aGolden/aGoldenMeme/Files` (meme salvati). Durante un aggiornamento che hai scelto di installare: il nuovo `.AppImage` viene scaricato accanto a quello in esecuzione e rinominato al suo posto. |
| **Changes to your system** | Solo se attivi *Start when I sign in*: un file in `~/.config/autostart`, rimosso quando lo disattivi. |
| **Administrator rights** | Mai richieste. |

### Android
| | |
|---|---|
| **Legge** | Le immagini che apri, incolli o condividi con l'app. |
| **Scrive** | `Documents/aGoldenApps/aGoldenMeme` (memi salvati) e il proprio archivio privato. Solo con il Backup attivo: copie delle impostazioni nella cartella che scegli. |
| **Permessi** | Internet; installazione dei propri aggiornamenti (Android lo richiede). |

## Cosa invia su internet

**Da solo:** nulla. Controlla gli aggiornamenti solo quando premi *Controlla aggiornamenti* (su Windows e Linux; oppure tirando verso il basso su Android), oppure ogni volta che si apre se attivi *Controlla aggiornamenti all'apertura dell'app*. Non si installa mai da solo: premi Aggiorna, a meno che non attivi *Installa subito quando premo Controlla aggiornamenti* (in tal caso, un controllo avviato da te installa ciò che trova).

- **Su Windows,** il correttore ortografico integrato è disattivato, quindi nessun dizionario ortografico viene scaricato all'apertura dell'app.

Tutto il resto avviene solo quando usi la funzione:

- **Modelli (spento finché non li attivi):** `api.imgflip.com`, `i.imgflip.com`, `imgflip.com`: l'elenco dei modelli popolari e le immagini con *Mostra i modelli più popolari*, e i modelli correlati nell'editor con *Mostra modelli correlati nell'editor*. Nessuno dei tuoi dati viene inviato.
- **L'AI che scegli** (Impostazioni → AI/Internet, parte da Spento), solo per **✨ Chiedi all'AI**, "Più simile a questo" e *Usa AI per "Più simile a questo" e modelli correlati*: ciò che hai digitato e piccole copie delle immagini dei modelli, con la tua chiave. **Claude:** `api.anthropic.com`; **OpenRouter:** `openrouter.ai`; **Altro servizio:** l'indirizzo che hai digitato; **Su questo PC (Ollama):** `127.0.0.1:11434`, che non lascia mai il tuo computer. In **Liste**, ✨ Crea uno stile e ✨ Sorpresa dell'AI inviano lo stile che descrivi, quello che la lista ha ora, quante righe ha e quanto sono lunghi i testi; mai i nomi, i testi piccoli o il titolo.
- **WebDAV / Nextcloud**, solo se hai attivato il Backup con una posizione WebDAV e Internet è attivo: la copia di backup, all'indirizzo che hai digitato.
- **✂️ Cancella e ritaglia:** la prima volta, l'app chiede *"Questo scarica circa 72 MB una volta, da huggingface.co. Continuare?"*. Solo dopo **Download** ottiene il rimozione dello sfondo *briaai/RMBG-1.4* (circa 44 MB) e la gomma *MI-GAN* (circa 28 MB) da `huggingface.co` (servito dal suo host di file `us.aws.cdn.hf.co`), li conserva e non chiede mai più. **Annulla** non scarica nulla. Il motore AI stesso (ONNX Runtime Web) è integrato nell'app. Le tue immagini restano sul tuo dispositivo.
- **🔍 Copia più nitida:** solo quando la premi: **la tua immagine** (una copia fino a 1400 px) va solo ai motori di ricerca che hai spuntato in Impostazioni (Yandex, Google Lens, Bing, TinEye (attraverso il suo indirizzo dei risultati, `tineye.com/api/v1/result_json/`), SauceNAO, IQDB; nessuno è spuntato all'inizio). Le pagine e le immagini che trovano vengono poi aperte e scaricate per confrontarle con la tua.
- **Un GIF da una pagina web:** quando ne incolli o trascini uno copiato in un browser, o un link, e Internet è attivo, l'immagine viene presa dall'indirizzo di quella pagina. Non viene inviato nulla di tuo.
- **Controlli di aggiornamento:** `github.com`: dove punta l'indirizzo della "release più recente" di questo repository (cioè la versione più recente), e il link di download diretto del file quando premi Aggiorna. GitHub non conta nessuno dei due contro il suo limite orario; se mai dice "troppi", l'app ti dice l'ora per riprovare.

- **La scheda e la barra aGoldenHub** (Impostazioni → aGoldenHub): la scheda mostra una delle altre app pubbliche aGolden, con un link a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostra la barra aGoldenHub in fondo all'app** (spento all'inizio) aggiunge una barra che le attraversa. Entrambi sono
  link semplici: nulla viene caricato o inviato finché non ne clicchi uno.

Ecco l'elenco completo degli indirizzi nel codice. Non ci sono account, pubblicità, analisi o server di log. Una chiave AI, se ne aggiungi una, resta sul tuo dispositivo e viene inviata solo all'AI a cui appartiene.

## Finestre pop-up e finestre di comando

Ogni domanda e messaggio è un pop-up dell'app, con il suo aspetto. Una finestra di comando viene mostrata solo in due casi, e un pop-up in-app lo comunica prima, specificando cosa fa: durante l'installazione di un aggiornamento (**Aggiorna a v…**, **Forza aggiornamento** o **Installa subito quando premo Cerca aggiornamenti**: la finestra di comando di Windows attende che l'app si chiuda, sostituisce la vecchia .exe con la nuova versione, riapre l'app e si chiude da sola) e per **Reimposta l'app** / **Disinstalla** nella Zona pericolosa (completa l'operazione una volta chiusa l'app).

**Forza chiusura** (proposta quando si apre una seconda copia mentre una è già aperta): se la copia aperta viene eseguita come amministratore e Windows rifiuta di chiuderla, un pop-up lo comunica e chiede prima. Solo dopo **Sì** l'app avvia Windows PowerShell una volta, senza finestra, per richiedere a Windows i diritti di amministratore (Windows mostra la sua domanda) e chiudere quella copia; non viene eseguito nient'altro. **No** lascia tutto com'è.

La domanda **Uscire…?** (mostrata quando **Chiedi prima di uscire** è attivo) ha una casella **Non chiedere più**: spuntandola e premendo **Esci** disattiva **Chiedi prima di uscire**, e Impostazioni lo riattiva. Nessun altro pop-up ha una casella del genere; la Zona pericolosa e qualsiasi operazione che sposta o elimina file chiede ogni volta.

## Verificarlo da soli

- **Il codice:** tutto ciò che l'app esegue si trova in questo repository (`desktop/` e `web/` per Windows e Linux, `android/` per Android).
- **Compilato da GitHub:** ogni rilascio viene creato da GitHub Actions a partire da questo codice ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sulle macchine di GitHub; nulla viene caricato manualmente. Ogni rilascio indica il commit e fornisce un link alla build esatta.
- **Attestazioni firmate:** GitHub firma un registro che indica quale build ha generato ciascun file. Con la [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenMeme.exe -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.apk -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.AppImage -R SirGoldenTaco/agoldenmeme-public
  ```

- **SHA-256 and VirusTotal:** ogni rilascio elenca l'SHA-256 di ciascun file e collega la sua scansione VirusTotal (circa 70 motori antivirus).
- **Nessun server di log:** l'app non ha un indirizzo a cui inviare log o report.
- **La chiave di firma Android** appartiene solo alle edizioni pubbliche di aGolden; il suo certificato non nomina alcuna persona (`CN=aGolden public edition`).
- **Compila tu stesso:** fork del repository ed esegui il workflow *Build apps*, oppure sul tuo PC:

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

## Rimuoverlo

> ⚠️ **Reset the app** e **Uninstall** non possono essere annullati: eliminano le tue bozze, **I miei meme**, **I miei modelli**, i preferiti, i modelli di AI scaricati e le relative impostazioni, insieme alle tue chiavi AI e al relativo registro degli errori. **I file che hai salvato restano**, a meno che non spunti la casella qui sotto, e lo stesso vale per le copie di Backup (`Backups`, e le posizioni che hai scelto): eliminali tu stesso se vuoi che vengano rimossi.

**Dall'app:** Impostazioni → **Danger zone** (rosso scuro, ripiegato finché non lo apri). Premi un pulsante 3 volte, poi l'app
chiede una volta in più e mostra esattamente cosa viene rimosso e cosa resta; non succede nulla a meno che non tu dica Sì.

- **Reset the app** svuota la sua cartella `Settings` e la riapre.
- **Uninstall** rimuove le sue cartelle `Settings` e `bin`, i suoi collegamenti e l'avvio con Windows (Linux: all'accesso), poi ti dice
  dove si trova il .exe (viene eliminato anche questo solo se si trova all'interno della cartella dell'app; altrimenti eliminalo tu stesso).
  **I meme che hai salvato restano**, a meno che non spunti **Also delete my saved files (N files, X MB)** (non spuntata inizialmente). Una cartella che
  hai scelto tu resta sempre. La cartella dell'app viene rimossa solo se non ci resta nulla al suo interno.

**A mano:**

**Windows:** Chiudilo (anche dalla tray) ed elimina `aGoldenMeme.exe` ovunque lo hai messo, poi `C:\Users\<you>\aGolden\aGoldenMeme`
(la sua cartella `Files` contiene ciò che hai salvato: conservalo se lo desideri). Se hai attivato *Start with Windows*, disattivalo prima.

**Linux:** Chiudilo (anche dalla tray) ed elimina `aGoldenMeme.AppImage`, poi `~/aGolden/aGoldenMeme`. Se hai attivato *Start when I sign in*,
disattivalo prima (oppure elimina il suo file in `~/.config/autostart`). Una chiave conservata nel tuo keyring di sistema resta lì finché non la rimuovi
con l'app del keyring del tuo desktop.

**Android:** Impostazioni → Danger zone → **Uninstall** (con la stessa casella: quando spuntata, i tuoi file salvati in
`Documents/aGoldenApps/aGoldenMeme` vengono eliminati immediatamente, anche se poi annulli la disinstallazione di Android), oppure disinstallalo
come qualsiasi altra app (long-press sulla sua icona → Uninstall): le sue impostazioni e chiavi vengono rimosse insieme a essa; i file che hai salvato in
`Documents/aGoldenApps/aGoldenMeme` restano.

## Note

- Windows 10 / 11 (64-bit), Linux (64-bit) e Android 10 o versioni successive.
- I template popolari sono immagini di altre persone, mostrate da imgflip.com; rispetta i loro diritti quando le condividi.
- I font in `web/fonts` sono font aperti (SIL Open Font License, vedi `web/fonts/LICENSES.txt`).
- Il motore AI in `web/ort` è ONNX Runtime Web (licenza MIT, vedi [ONNXRUNTIME-LICENSE.txt](ONNXRUNTIME-LICENSE.txt)).
- Un progetto hobbistico, fornito così com'è, senza garanzie.
- Hai trovato un bug? [Apri un issue](../../issues/new/choose) (non includere dettagli personali). Un problema di sicurezza? Vedi [SECURITY.md](.github/SECURITY.md). Nell'app: **Impostazioni → Suggerisci un'idea o segnala un bug** (apre questa pagina; l'app non invia nulla).

## Cosa è cambiato

Vedi [CHANGELOG.md](CHANGELOG.md). Ogni rilascio elenca anche i file modificati rispetto al precedente, con un link al confronto riga per riga.

## Licenza

[MIT](LICENSE).

## About

Crea meme su Windows, Linux e Android, nello stile del generatore di imgflip: template, testo, immagini, disegno. Nessun account, nessun tracciamento.
