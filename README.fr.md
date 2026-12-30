<!-- source-sha256: c1add89e77b8ad08a844bc9ac0256113990db242ca3660656a09ca005f8ba61f -->
> Cette page a été traduite automatiquement et peut contenir des erreurs. La page en anglais fait foi : [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenMeme" width="100%"></p>

# aGoldenMeme

Crée des mèmes sur Windows, Linux et Android, dans le style du générateur d'imgflip.

Libre et open source. Les téléchargements sont générés à partir du code de ce dépôt par GitHub, et vous pouvez le vérifier vous-même (voir [Vérifier vous-même](#checking-it-yourself)).

## Langues

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 langues : English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Toutes sauf l'anglais ont été traduites avec un modèle d'IA local puis
vérifiées : quelques lignes peuvent rester en anglais ou sonner un peu raides. Les corrections sont les bienvenues (ouvrez un issue).

L'application s'ouvre dans la langue de votre appareil si elle est disponible, sinon en anglais. **Paramètres → Language** permet de la modifier à tout moment : un menu repliable, avec une boîte de recherche, chaque langue écrite dans sa propre langue. Tout le texte se trouve dans l'application elle-même (`web/lang/`) : rien n'est traduit en ligne et rien n'est téléchargé.

## Remerciements spéciaux

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cerveau humain, tests et idées
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerveau humain, tests et idées
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerveau humain, tests et idées
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerveau humain, tests et idées

## Aperçu

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-editor-dark.png"><img src="docs/screenshots/meme-editor-dark.png" width="420" alt="L'éditeur"></a><br><b>L'éditeur</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-editor-light.png"><img src="docs/screenshots/meme-editor-light.png" width="420" alt="Thème clair"></a><br><b>Thème clair</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-settings-dark.png"><img src="docs/screenshots/meme-settings-dark.png" width="420" alt="Paramètres (toutes les options)"></a><br><b>Paramètres (toutes les options)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-phone-amoled.png"><img src="docs/screenshots/meme-phone-amoled.png" width="220" alt="Sur Android (AMOLED)"></a><br><b>Sur Android (AMOLED)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-gif-dark.png"><img src="docs/screenshots/meme-gif-dark.png" width="420" alt="Mèmes animés (GIF)"></a><br><b>Mèmes animés (GIF)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-lists-dark.png"><img src="docs/screenshots/meme-lists-dark.png" width="420" alt="Listes"></a><br><b>Listes</b></td></tr>
</table>

<sub>Les captures d'écran sont l'interface de l'application elle-même, générée à partir de ce code (le petit libellé *Web* / *Android* à côté de son nom indique le mode d'aperçu dans lequel elles ont été prises). Une toile vierge est affichée à la place d'un modèle populaire, car ces images appartiennent à d'autres personnes.</sub>

## Première ouverture

La première fois que vous l'ouvrez (et une fois après une mise à jour), un court **Start setup** parcourt tous les paramètres : un chemin d'étapes auquel vous pouvez naviguer, les paramètres de chaque étape sous forme de grandes cartes indiquant ce que vous avez modifié, avec **Undo**, Retour et Suivant toujours visibles. Rien ne change à moins que vous ne le modifiiez ; **Skip the start setup** laisse tout en l'état, et Paramètres → Start setup → **Run the start setup again** l'affiche à nouveau. **Ask before quitting** (Paramètres, désactivé) fait en sorte que le bouton X et Quit demandent confirmation avant de fermer.

## Ce qu'il fait

- **Commencez avec n'importe quoi :** un modèle populaire (ou 🎲 Aléatoire ; les modèles populaires proviennent de imgflip.com et sont désactivés jusqu'à ce que vous activiez *Afficher les modèles populaires*), votre propre image, une image collée ou partagée, une toile vierge (carrée, large, haute ou story, blanche ou noire) ou un **Collage**. Conservez n'importe quelle image comme l'un de vos **Mes modèles** ; ★ favoris.
- **Trouver des modèles :** recherchez par nom, ou décrivez le mème et **✨ Demander à l'IA** (facultatif, avec l'IA que vous choisissez dans Paramètres → IA/Internet).
- **L'IA et Internet restent désactivés jusqu'à ce que vous les vouliez.** Paramètres → **IA/Internet** : **Qui répond ✨** commence à **Désactivé** (aucun bouton ✨ nulle part, rien n'est jamais envoyé à une IA) et **Internet** commence désactivé (tandis qu'il est désactivé, les modèles populaires, la recherche imgflip et les modèles associés, 🔍 Copie plus nette et le premier téléchargement de l'effaceur et du removeur d'arrière-plan ne passent pas par Internet, et l'application explique pourquoi ; les vérifications de mises à jour ont leurs propres interrupteurs). Choix d'IA : **Claude** (votre propre clé), **OpenRouter** (votre propre clé), **Autre service** (une adresse et une clé compatibles OpenAI que vous saisissez) ou **Sur ce PC (Ollama)**, où rien ne quitte votre ordinateur. Cochez-en plusieurs et chaque ✨ demande lequel répond.
- **Boîtes de texte :** glissez pour déplacer, glissez un coin ou un côté pour redimensionner, la poignée ronde pour tourner ; le texte se rétrécit pour s'adapter. Par boîte : police, couleur, contour, TOUT EN MAJUSCULES, ombre, alignement, transparence.
- **Plus d'outils :** **+ Image**, **Dessiner**, **Espace** (une bande vide autour de l'image), **Tourner** et miroir, **✂ Recadrer** (glissez un cadre, ou choisissez Libre, 1:1, 4:3, 16:9 ou 9:16 ; **Couper les bords vides** élimine les bordures vides), annuler / rétablir, zoom.
- **Mèmes animés :** un GIF (WebP et PNG animés aussi) continue de bouger dans l'éditeur, comme image principale ou ajouté par-dessus. **GIF** propose la lecture, le début et la fin, la vitesse, la taille (**Moins de 10 Mo** passe sur Discord) et **En faire une image fixe** ; un texte peut n'apparaître que sur une partie. **Enregistrer le GIF** crée le fichier sur votre appareil. **Copier** le met dans le presse-papiers, prêt à coller dans une discussion (Windows ; Linux a besoin de `wl-clipboard` ou `xclip`).
- **✂️ Effacer et détourer :** supprimez l'arrière-plan ou effacez des éléments, avec deux petits modèles d'IA ouverts qui fonctionnent **sur votre appareil**. La première fois, l'application demande avant de les télécharger (voir *Ce qu'elle envoie*) ; **Annuler** ne télécharge rien.
- **🔍 Copie plus nette :** trouve la plus grande et la plus nette copie de votre image sur le web, via les moteurs de recherche d'image inversée que vous choisissez. Aucun n'est coché jusqu'à ce que vous les sélectionniez (voir *Ce qu'elle envoie*). Si un moteur refuse la recherche, demande une vérification robot ou est injoignable, l'application le dit (par exemple *"TinEye a refusé la recherche (erreur 405)"*), jamais "rien trouvé".
- **Listes :** transforme une liste en une petite image nette pour une discussion. Tapez les lignes ou utilisez **Coller…** (un nom par ligne, ou un message entier : titre, en-têtes, noms, petit texte, nombres, ordre et note sont lus). Les sections vont l'une sous l'autre ou côte à côte, chacune avec son symbole et sa couleur. Choisissez la disposition (une ligne, deux lignes, cartes, étiquettes, noms seuls), 1 à 4 colonnes, la police, les couleurs et le cadre, ou appuyez sur **🎲 Surprise** pour l'un des 100 styles tout prêts (sans IA, rien en ligne). **Copier l'image**, **Enregistrer** ou **Copier en texte** ; **Annuler** ramène aussi une liste supprimée, et **Garder ce style** conserve un style pour la prochaine liste. Avec une IA choisie, **✨ Créer un style** et **✨ Surprise de l'IA** en dessinent un pour vous. **+ Ligne**, **+ Sous-ligne** et **+ Section** la construisent à la main, ⋮⋮ déplace n'importe quel élément, et **Longueur des lignes** dit quand une ligne passe à la suivante.
- **Sortie :** **⧉ Nouvelle version**, **Enregistrer** (PNG, JPG ou GIF), **Copier** (Windows et Linux), **Partager** (Android).
- **Brouillons :** chaque modification est conservée, donc un mème inachevé revient après la fermeture. Les mèmes enregistrés restent dans **Mes mèmes** (sur un ordinateur : un tableau avec un grand aperçu), prêts à être modifiés à nouveau. Appuyez sur un aperçu d'image pour le voir plus grand.
- **Ouvrir une image de l'extérieur :** ouvrez une image avec aGoldenMeme (ou déposez-la sur le .exe), même si l'application est déjà ouverte.
- **Sur un ordinateur :** les modèles à gauche, le mème au centre, les boîtes de texte à droite. Les onglets sont dans la rangée du haut, avec Paramètres et Vérifier les mises à jour à droite ; avec un grand texte, la rangée du haut reste sur une seule ligne (les éléments de l'application raccourcissent d'abord, puis Vérifier les mises à jour et Paramètres deviennent des icônes).
- **Paramètres :** sur une fenêtre large, chaque groupe est une carte, en 2 ou 3 colonnes, avec une recherche en haut (elle trouve aussi les correspondances approximatives), et Mises à jour et la Zone de danger en bas. **Où se trouve l'application** montre le .exe (AppImage) avec **Afficher** et **Déplacer…** (Démarrer avec Windows et les raccourcis le suivent).
- **Sauvegarde (facultatif, désactivé) :** l'icône de sauvegarde à côté de Paramètres. Une copie des paramètres de l'application (vos clés uniquement dans une copie verrouillée avec un mot de passe) va vers les endroits que vous choisissez : **un dossier** (les dossiers OneDrive, Google Drive ou Dropbox fonctionnent aussi), **une clé USB** (copiée lorsqu'elle est branchée) ou **WebDAV / Nextcloud** (uniquement lorsque Internet est activé), à chaque modification, une fois par jour ou seulement lorsque vous appuyez. **Verrouiller avec un mot de passe** chiffre la copie (AES-256-GCM, clé issue de votre mot de passe avec scrypt) ; **Comparer** montre les différences, et le rétablissement d'une copie n'écrit que les noms de paramètres de l'application. Sur Android : un dossier de votre choix ou WebDAV / Nextcloud, et chaque copie est aussi gardée dans l'application.
- **Journaux :** l'application conserve une courte liste de ses propres erreurs sur cet ordinateur uniquement (`Settings\logs\errors.txt`, au maximum 512 Ko, un fichier plus ancien conservé ; Réinitialiser le vide). Rien n'est envoyé. **Exporter mes journaux** enregistre une copie avec les détails personnels retirés d'abord (votre nom d'utilisateur, le nom de cet ordinateur, votre dossier personnel, adresses e-mail et internet, clés) et l'affiche avant que vous ne l'enregistriez.
- **Écrans tactiles :** balayez vers la gauche ou la droite pour changer d'onglet (sur Android aussi le long de la barre d'onglets en bas).
- **Mises à jour :** *Vérifier les mises à jour* (Android : tirer vers le bas) ; installées uniquement lorsque vous appuyez sur Mettre à jour. *Vérifier les mises à jour à l'ouverture de l'application* est facultatif. *Installer immédiatement lorsque j'appuie sur Vérifier les mises à jour* (Paramètres → Mises à jour, désactivé) installe une version qu'une vérification que vous avez lancée trouve.
- **Votre apparence :** thèmes Clair, Sombre et AMOLED, taille du texte, animations, options de la barre système et *Démarrer avec Windows* (Linux : *Démarrer lorsque je me connecte*), tous désactivés. Sur Linux, l'icône de la barre système nécessite le support AppIndicator (sur GNOME, une extension).

**Tout est désactivé au départ.** Chaque interrupteur dans Paramètres est désactivé la première fois que vous l'ouvrez, et l'application ne passe pas en ligne tant que vous n'avez pas appuyé sur quelque chose. Le thème suit le réglage clair / sombre de votre appareil jusqu'à ce que vous en choisissiez un.
Les styles de zone de texte (TOUT EN MAJUSCULES, contour, ombre), Enregistrer en JPG, Mèmes plus nets (petits), les suggestions de modèles et le lien « Fait avec » sont également désactivés au départ. **Paramètres → IA/Internet :** **Internet** est désactivé au départ et **Qui répond ✨** commence sur **Désactivé**. **Sauvegarde** est désactivé. Les journaux sont conservés uniquement sur cet ordinateur.

## Télécharger et exécuter

### Windows 10 / 11 (64-bit)
1. Téléchargez **`aGoldenMeme.exe`** depuis la [dernière version](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Lancez-le. Rien à installer.
3. Le fichier n'est pas signé numériquement (ce qui coûte de l'argent chaque année), il est donc possible que Windows affiche *"Windows a protégé votre PC"* : cliquez sur **Plus d'informations → Exécuter quand même**. Pour vous assurer que le fichier est réellement généré à partir de ce code, consultez [Vérification par vos soins](#checking-it-yourself).

### Linux (64-bit)
1. Téléchargez **`aGoldenMeme.AppImage`** depuis la [dernière version](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Rendez-le exécutable : clic droit → Propriétés → *Autoriser l'exécution du fichier en tant que programme*, ou `chmod +x aGoldenMeme.AppImage`.
3. Ouvrez-le. Rien à installer, aucun droit d'administrateur requis. S'il ne s'ouvre pas, lancez-le depuis un terminal pour voir pourquoi ; certains systèmes ont besoin de FUSE 2 pour les AppImages (Ubuntu 24.04 ou plus récent : `sudo apt install libfuse2t64`).

### Android 10 ou plus récent
1. Téléchargez **`aGoldenMeme.apk`** depuis la [dernière version](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) sur votre téléphone.
2. Ouvrez-le et autorisez votre navigateur à installer des applications lorsque Android le demande.
3. Installez. Les mises à jour proviennent uniquement de ce dépôt.

Ou installez-le depuis [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), qui installe et met à jour chaque application aGolden.

Le .exe et l'AppImage s'exécutent depuis n'importe quel dossier où vous les placez, et vous pouvez les déplacer à tout moment : ce que l'application conserve se trouve dans
son propre dossier (voir [Où elle conserve les choses](#where-it-keeps-things)), jamais à côté.

## Où l'application range les choses

- **Windows :** tout ce que l'application conserve se trouve dans un seul dossier de votre propre compte Windows, `C:\Users\<you>\aGolden\aGoldenMeme` :
  `Settings` (brouillons, Mes mèmes, Mes modèles, favoris, ses paramètres, les modèles d'IA une fois téléchargés, vos clés d'IA si vous en ajoutez, `logs` avec la liste des erreurs de l'application), `Files` (vos mèmes enregistrés, sauf si vous choisissez un autre dossier) et, si l'application a besoin d'un programme d'assistance, `bin` (vérifié par rapport à son
  SHA-256 avant chaque démarrage ; rien n'est exécuté depuis un dossier temporaire). Seuls votre compte peut l'ouvrir, donc chaque compte
  sur un PC partagé a le sien.
- **Linux :** la même chose, dans `~/aGolden/aGoldenMeme`.
- **Android :** les paramètres et les clés restent à l'intérieur de l'application ; les fichiers que vous enregistrez vont dans `Documents/aGoldenApps/aGoldenMeme` (les anciens dossiers y sont déplacés une seule fois ; un fichier qu'Android ne permet pas de déplacer reste là où il est).
- **Le .exe (ou AppImage) peut se trouver dans n'importe quel dossier** et vous pouvez le déplacer à tout moment : rien ne dépend de son emplacement. Il ne se
  déplace jamais tout seul.
- **En provenance d'une version antérieure :** ses paramètres sont déplacés ici une seule fois depuis `%APPDATA%\aGoldenMeme` (Linux `~/.config/aGoldenMeme`) ;
  l'ancien dossier est supprimé uniquement après que la copie a été vérifiée. Un dossier de fichiers utilisé par une version antérieure qui contient encore
  des fichiers continue d'être utilisé (rien ne se déplace tout seul).
- **Les clés et mots de passe (vos clés d'IA, et les mots de passe WebDAV et Backup) sont conservés chiffrés :** sur Windows avec la protection propre à Windows pour votre compte (DPAPI), sur Linux dans le
  trousseau de clés système (sans trousseau de clés : uniquement pendant que l'application s'exécute, donc vous devez le saisir à nouveau la prochaine fois), sur Android dans le Android Keystore.
  Une clé qu'une version antérieure conservait en texte clair est chiffrée la première fois qu'elle est lue.

**Paramètres → Enregistrement... → Modifier…** choisit un autre dossier ; **Utiliser le dossier par défaut** revient en arrière. Lorsque vous le modifiez, l'application demande s'il faut déplacer ce qui est déjà enregistré : rien ne se déplace depuis un dossier que vous avez choisi (uniquement depuis son propre dossier Files) ; tout le reste dans ce dossier reste en place, et s'il n'y a rien de son propre, rien n'est demandé. Paramètres → **Emplacement de l'application** montre où se trouve l'application elle-même, avec **Afficher** et **Déplacer…**.

## Ce qu'il modifie sur votre PC

### Windows
| | |
|---|---|
| **Lit** | Les images que vous ouvrez, collez ou déposez. |
| **Notes de aGoldenHub** | Pendant son exécution, l'application recherche environ deux fois par seconde deux petits fichiers de notes dans son propre dossier `Settings` : `quit.txt`, laissé par [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) avant de mettre à jour, désinstaller ou fermer l'application, ou par une seconde copie de cette application lorsque vous choisissez **Force close** (la copie ouverte se ferme alors de manière normale), et `raise.txt`, laissé par aGoldenHub lorsque vous cliquez sur l'application là-bas alors qu'elle est déjà ouverte (elle passe au premier plan). L'application supprime la note et n'y lit rien ; elle supprime également un fichier résiduel au démarrage. Rien n'est envoyé en ligne. |
| **Écrit** | `C:\Users\<you>\aGolden\aGoldenMeme\Files` (mèmes enregistrés) et `C:\Users\<you>\aGolden\aGoldenMeme\Settings` (brouillons, Mes mèmes, Mes modèles, favoris, Paramètres, les modèles d'IA une fois téléchargés, vos clés d'IA si vous en ajoutez, chiffrées, et `logs` : la liste d'erreurs de l'application). |
| **Modifications de Windows** | Uniquement si vous activez *Start with Windows* : une entrée dans la liste de démarrage de votre utilisateur (Gestionnaire des tâches → Applications de démarrage), supprimée lorsque vous la désactivez. |
| **Droits d'administrateur** | Jamais demandés. |

### Linux
| | |
|---|---|
| **Reads** | Les images que vous ouvrez, collez ou déposez. |
| **Writes** | `~/aGolden/aGoldenMeme/Settings` (brouillons, Mes mèmes, Mes modèles, favoris, Paramètres, les modèles IA une fois téléchargés, vos clés IA si vous en ajoutez, chiffrées, et `logs` : la liste des erreurs de l'application), et `~/aGolden/aGoldenMeme/Files` (mèmes enregistrés). Pendant l'installation d'une mise à jour que vous avez choisie : le nouveau `.AppImage` est téléchargé à côté de celui que vous exécutez et renommé par-dessus. |
| **Changes to your system** | Uniquement si vous activez *Start when I sign in* : un fichier dans `~/.config/autostart`, supprimé lorsque vous le désactivez. |
| **Administrator rights** | Jamais demandées. |

### Android
| | |
|---|---|
| **Lecture** | Les images que vous ouvrez, collez ou partagez avec l'application. |
| **Écriture** | `Documents/aGoldenApps/aGoldenMeme` (memes enregistrés) et son stockage privé. Seulement avec la Sauvegarde activée : des copies de ses paramètres dans le dossier que vous choisissez. |
| **Autorisations** | Internet ; installation de ses propres mises à jour (Android demande confirmation). |

## Ce qu'il envoie sur Internet

**De lui-même :** rien. Il ne vérifie les mises à jour que lorsque vous appuyez sur *Vérifier les mises à jour* (Windows et Linux ; ou en tirant vers le bas sur Android), ou à chaque ouverture si vous activez *Vérifier les mises à jour à l'ouverture de l'application*. Il ne s'installe jamais tout seul : vous appuyez sur Mettre à jour, sauf si vous activez *Installer immédiatement lorsque j'appuie sur Vérifier les mises à jour* (dans ce cas, une vérification que vous lancez installe ce qu'elle trouve).

- **Sur Windows,** le correcteur orthographique intégré est désactivé, donc aucun dictionnaire d'orthographe n'est téléchargé à l'ouverture de l'application.

Tout le reste ne se produit que lorsque vous utilisez la fonctionnalité :

- **Modèles (désactivés jusqu'à ce que vous les activiez) :** `api.imgflip.com`, `i.imgflip.com`, `imgflip.com` : la liste populaire et les images avec *Afficher les modèles populaires*, et les modèles associés dans l'éditeur avec *Afficher les modèles associés dans l'éditeur*. Rien de vous n'est envoyé.
- **L'IA que vous choisissez** (Paramètres → IA/Internet, démarre sur Désactivé), uniquement pour **✨ Demander à l'IA**, « Plus comme ceci » et *Utiliser l'IA pour « Plus comme ceci » et les modèles associés* : ce que vous avez tapé et de petites copies des images des modèles, avec votre clé. **Claude :** `api.anthropic.com` ; **OpenRouter :** `openrouter.ai` ; **Autre service :** l'adresse que vous avez tapée ; **Sur ce PC (Ollama) :** `127.0.0.1:11434`, qui ne quitte jamais votre ordinateur. Dans **Listes**, ✨ Créer un style et ✨ Surprise de l'IA envoient le style que vous décrivez, le style actuel de la liste, son nombre de lignes et la longueur des textes ; jamais les noms, les petits textes ni le titre.
- **WebDAV / Nextcloud**, uniquement si vous avez activé la Sauvegarde avec un emplacement WebDAV et que Internet est activé : la copie de sauvegarde, vers l'adresse que vous avez tapée.
- **✂️ Effacer et détourer :** la première fois, l'application demande *« Cela télécharge environ 72 Mo une fois, depuis huggingface.co. Continuer ? »*. Uniquement après **Télécharger**, elle obtient le removeur d'arrière-plan *briaai/RMBG-1.4* (environ 44 Mo) et la gomme *MI-GAN* (environ 28 Mo) depuis `huggingface.co` (servi depuis son hôte de fichiers `us.aws.cdn.hf.co`), les conserve, et ne demande plus jamais. **Annuler** ne télécharge rien. Le moteur d'IA lui-même (ONNX Runtime Web) est intégré à l'application. Vos images restent sur votre appareil.
- **🔍 Copie plus nette :** uniquement lorsque vous appuyez dessus : **votre image** (une copie jusqu'à 1400 px) va uniquement vers les moteurs de recherche que vous avez cochés dans Paramètres (Yandex, Google Lens, Bing, TinEye (via son adresse de résultats, `tineye.com/api/v1/result_json/`), SauceNAO, IQDB ; aucun n'est coché au départ). Les pages et images qu'ils trouvent sont ensuite ouvertes et téléchargées pour être comparées aux vôtres.
- **Un GIF d'une page web :** quand vous collez ou déposez un GIF copié dans un navigateur, ou un lien, et qu'Internet est activé, l'image est récupérée à l'adresse de cette page. Rien de vous n'est envoyé.
- **Vérifications de mise à jour :** `github.com` : là où l'adresse de la « dernière version » de ce dépôt pointe (c'est-à-dire la version la plus récente), et le lien de téléchargement direct du fichier lorsque vous appuyez sur Mettre à jour. GitHub ne compte ni l'un ni l'autre contre sa limite horaire ; s'il dit un jour « trop de requêtes », l'application vous indique l'heure à laquelle réessayer.

- **La carte et la barre aGoldenHub** (Paramètres → aGoldenHub) : la carte montre l'une des autres applications publiques aGolden, avec un lien vers
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) ; **Afficher la barre aGoldenHub en bas de l'application** (désactivée au départ) ajoute une barre qui les parcourt. Les deux sont
  de simples liens : rien n'est chargé ou envoyé tant que vous n'en cliquez pas un.

Voici la liste complète des adresses dans le code. Il n'y a pas de compte, pas de publicités, pas d'analyse et pas de serveur de journalisation. Une clé IA, si vous en ajoutez une, reste sur votre appareil et n'est envoyée qu'à l'IA à laquelle elle appartient.

## Fenêtres contextuelles et fenêtres de commande

Chaque question et message est une fenêtre contextuelle propre à l'application, avec son propre style. Une fenêtre de commande n'apparaît que dans deux cas, et une fenêtre contextuelle de l'application l'indique d'abord, en précisant ce qu'elle fait : pendant l'installation d'une mise à jour (**Mettre à jour vers v…**, **Mise à jour forcée**, ou **Installer immédiatement lorsque je clique sur Rechercher les mises à jour** : l'invite de commandes de Windows attend que l'application se ferme, remplace l'ancien .exe par la nouvelle version, rouvre l'application puis se ferme elle-même), et pour **Réinitialiser l'application** / **Désinstaller** dans la Zone de danger (elle termine le travail une fois que l'application est fermée).

**Forcer la fermeture** (proposé lorsque vous ouvrez une seconde copie alors qu'une est déjà ouverte) : si la copie ouverte s'exécute en tant qu'administrateur et que Windows refuse de la fermer, une fenêtre contextuelle l'indique et demande d'abord. Ce n'est qu'après **Oui** que l'application lance Windows PowerShell une fois, sans fenêtre, pour demander à Windows des droits d'administrateur (Windows affiche sa propre question) et fermer cette copie ; rien d'autre n'est exécuté. **Non** laisse tout en l'état.

La question **Quitter … ?** (affichée lorsque **Demander avant de quitter** est activé) comporte une case **Ne plus demander** : en la cochant et en appuyant sur **Quitter**, **Demander avant de quitter** est désactivé, et Paramètres le réactive. Aucune autre fenêtre contextuelle n'a de telle case ; la Zone de danger et tout ce qui déplace ou supprime des fichiers demandent à chaque fois.

## Vérification par vos soins

- **Le code :** tout ce que l'exécute l'application se trouve dans ce dépôt (`desktop/` et `web/` pour Windows et Linux, `android/` pour Android).
- **Construit par GitHub :** chaque version est générée par GitHub Actions à partir de ce code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sur les machines de GitHub ; rien n'est téléversé manuellement. Chaque version indique le commit et renvoie vers la construction exacte.
- **Attestations signées :** GitHub signe un enregistrement indiquant quelle construction a produit chaque fichier. Avec le [GitHub CLI](https://cli.github.com) :

  ```
  gh attestation verify aGoldenMeme.exe -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.apk -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.AppImage -R SirGoldenTaco/agoldenmeme-public
  ```

- **SHA-256 and VirusTotal :** chaque version répertorie le SHA-256 de chaque fichier et lie à son analyse VirusTotal (environ 70 moteurs antivirus).
- **Aucun serveur de journaux :** l'application n'a pas d'adresse à laquelle envoyer des journaux ou des rapports.
- **La clé de signature Android** appartient uniquement aux éditions publiques d'aGolden ; son certificat ne mentionne aucune personne (`CN=aGolden public edition`).
- **Construisez-le vous-même :** forkez le dépôt et exécutez le workflow *Build apps*, ou sur votre PC :

  Windows (Node.js 22) :

  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

  Linux (Node.js 22) :

  ```
  cd desktop
  cp -r ../web web
  npm install
  npm run dist:linux
  ```

  Android (JDK 17, Android SDK, Gradle 8.9) :

  ```
  cd android
  gradle :app:assembleRelease
  ```

## Suppression

> ⚠️ **Réinitialiser l'application** et **Désinstaller** sont irréversibles : ils suppriment vos brouillons, **Mes mèmes**, **Mes modèles**, les favoris, les modèles d'IA téléchargés et leurs paramètres, ainsi que vos clés IA et son journal d'erreurs. **Les fichiers que vous avez enregistrés restent** sauf si vous cochez la case ci-dessous, et il en va de même pour les copies de Sauvegarde (`Backups`, et les emplacements que vous avez choisis) : supprimez-les vous-même si vous voulez qu'ils disparaissent.

**Depuis l'application :** Paramètres → **Zone de danger** (rouge foncé, repliée jusqu'à ce que vous l'ouvrirez). Appuyez sur un bouton 3 fois, puis l'application
demande une dernière fois et montre exactement ce qui part et ce qui reste ; rien ne se passe si vous ne répondez pas Oui.

- **Réinitialiser l'application** vide son dossier `Settings` et le rouvre.
- **Désinstaller** supprime ses dossiers `Settings` et `bin`, ses raccourcis et son démarrage avec Windows (Linux : à la connexion), puis vous indique
  où se trouve le .exe (il est également supprimé uniquement s'il se trouve dans le dossier de l'application ; sinon, supprimez-le vous-même).
  **Les mèmes que vous avez enregistrés restent**, sauf si vous cochez **Supprimer également mes fichiers enregistrés (N fichiers, X Mo)** (décochée par défaut). Un dossier que
  vous avez choisi vous-même reste toujours. Le dossier de l'application est supprimé uniquement si rien n'y reste.

**Manuellement :**

**Windows :** Fermez-le (également depuis la zone de notification) et supprimez `aGoldenMeme.exe` où que vous l'ayez placé, puis `C:\Users\<vous>\aGolden\aGoldenMeme`
(son dossier `Files` contient ce que vous avez enregistré : gardez-le si vous le souhaitez). Si vous avez activé *Démarrer avec Windows*, désactivez-le d'abord.

**Linux :** Fermez-le (également depuis la zone de notification) et supprimez `aGoldenMeme.AppImage`, puis `~/aGolden/aGoldenMeme`. Si vous avez activé *Démarrer à la connexion*,
désactivez-le d'abord (ou supprimez son fichier dans `~/.config/autostart`). Une clé conservée dans votre trousseau système y reste jusqu'à ce que vous la supprimiez
avec l'application de trousseau de votre bureau.

**Android :** Paramètres → Zone de danger → **Désinstaller** (avec la même case : si elle est cochée, vos fichiers enregistrés dans
`Documents/aGoldenApps/aGoldenMeme` sont supprimés immédiatement, même si vous annulez ensuite la désinstallation propre à Android), ou désinstallez-le
comme n'importe quelle application (appui long sur son icône → Désinstaller) : ses paramètres et ses clés partent avec ; les fichiers que vous avez enregistrés dans
`Documents/aGoldenApps/aGoldenMeme` restent.

## Notes

- Windows 10 / 11 (64 bits), Linux (64 bits) et Android 10 ou plus récent.
- Les modèles populaires sont des images d'autres personnes, affichées depuis imgflip.com ; respectez leurs droits lorsque vous les partagez.
- Les polices dans `web/fonts` sont des polices ouvertes (SIL Open Font License, voir `web/fonts/LICENSES.txt`).
- Le moteur d'IA dans `web/ort` est ONNX Runtime Web (licence MIT, voir [ONNXRUNTIME-LICENSE.txt](ONNXRUNTIME-LICENSE.txt)).
- Un projet amateur, fourni en l'état, sans garantie.
- Vous avez trouvé un bug ? [Ouvrir un problème](../../issues/new/choose) (ne pas y inclure de détails personnels). Un problème de sécurité ? Voir [SECURITY.md](.github/SECURITY.md). Dans l'app : **Paramètres → Proposer une idée ou signaler un bug** (ouvre cette page ; l'app elle-même n'envoie rien).

## Ce qui a changé

Voir [CHANGELOG.md](CHANGELOG.md). Chaque version énumère également les fichiers modifiés depuis la précédente, avec un lien vers la comparaison ligne par ligne.

## Licence

[MIT](LICENSE).

## À propos

Crée des mèmes sur Windows, Linux et Android, dans le style du générateur d'imgflip : modèles, texte, images, dessin. Pas de compte, pas de suivi.
