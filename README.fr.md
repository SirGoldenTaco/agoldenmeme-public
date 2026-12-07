<!-- source-sha256: b27367153dd1f5dca47d83ebcba23bef2948785e5b0d5a867fd521d37c8d4fdc -->
> Cette page a été traduite automatiquement et peut contenir des erreurs. La page en anglais fait foi : [README.md](README.md).

# aGoldenMeme

Crée des mèmes sur Windows, Linux et Android, dans le style du générateur imgflip.

Gratuit et open source. Les téléchargements sont construits à partir du code de ce dépôt par GitHub, et vous pouvez le vérifier vous-même (voir [Checking it yourself](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 langues : English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 et 繁體中文. Toutes sauf l'anglais ont été traduites avec un modèle d'IA local puis
vérifiées : quelques lignes peuvent rester en anglais ou sembler un peu rigides. Les corrections sont les bienvenues (ouvrez un problème).

L'application s'ouvre dans la langue de votre appareil si elle l'a, en anglais sinon. **Settings → Language** permet de la modifier à
tout moment : un menu que vous pouvez replier, avec une barre de recherche, chaque langue écrite dans sa propre dénomination. Chaque texte est dans l'application elle-même (`web/lang/`) : rien n'est traduit en ligne et rien n'est téléchargé.

## Remerciements

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)) : cerveau humain, tests et idées
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)) : cerveau humain, tests et idées
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)) : cerveau humain, tests et idées
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)) : cerveau humain, tests et idées

## Aperçu

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-editor-dark.png"><img src="docs/screenshots/meme-editor-dark.png" width="420" alt="The editor"></a><br><b>L'éditeur</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-editor-light.png"><img src="docs/screenshots/meme-editor-light.png" width="420" alt="Light theme"></a><br><b>Thème clair</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-settings-dark.png"><img src="docs/screenshots/meme-settings-dark.png" width="420" alt="Settings (every option)"></a><br><b>Paramètres (toutes les options)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-phone-amoled.png"><img src="docs/screenshots/meme-phone-amoled.png" width="220" alt="On Android (AMOLED)"></a><br><b>Sur Android (AMOLED)</b></td></tr>
</table>

<sub>Les captures d'écran représentent l'interface propre de l'application, créée à partir de ce code (le petit label *Web* / *Android* à côté de son nom indique le mode de prévisualisation dans lequel elles ont été prises). Un canevas vide est affiché au lieu d'un modèle populaire, car ces images appartiennent à d'autres personnes.</sub>

## Premier lancement

La première fois que vous l'ouvrez (et une fois après une mise à jour), un bref **Assistant de configuration initiale** vous guide à travers chaque paramètre, écran par écran. Rien ne change à moins que vous ne le modifiiez ; **Ignorer l'assistant de configuration initiale** laisse tout tel quel, et Paramètres → Assistant de configuration initiale → **Relancer l'assistant de configuration initiale** l'affiche à nouveau. **Demander avant de quitter** (Paramètres, désactivé) affiche une demande avant de fermer l'application via le bouton X ou le menu Quitter.

## Ce que ça fait

- **Commencez avec n'importe quoi :** un modèle populaire (ou 🎲 Aléatoire ; les modèles populaires proviennent de imgflip.com et sont désactivés jusqu'à ce que vous activiez *Afficher les modèles populaires*), votre propre image, une image collée ou partagée, une toile vierge (carrée, large, haute ou format story, blanche ou noire) ou un **Collage**. Conservez n'importe quelle image comme l'un de vos **Modèles personnels** ; ★ favoris.
- **Trouvez des modèles :** recherchez par nom, ou décrivez le mème et **✨ Demandez à Claude** (facultatif, avec votre propre clé API Claude).
- **L'IA reste hors de vue jusqu'à ce que vous le souhaitiez.** Paramètres → **Afficher les fonctionnalités IA** est désactivé par défaut : tant que vous ne l'activez pas, rien concernant l'IA n'apparaît dans l'application, tous les paramètres IA sont désactivés et rien n'est jamais envoyé à une IA.
- **Boîtes de texte :** faites glisser pour déplacer, faites glisser un coin ou un côté pour redimensionner, la poignée ronde pour faire pivoter ; le texte se réduit pour s'adapter. Par boîte : police, couleur, contour, TOUTES CAPITALES, ombre, alignement, transparence.
- **Plus d'outils :** **+ Image**, **Dessiner**, **Espace** (une bande vide autour de l'image), **Faire pivoter** et miroiter, annuler / refaire, zoom.
- **✂️ Effacer et détourer :** supprimez l'arrière-plan ou effacez des éléments, avec deux petits modèles d'IA open source qui fonctionnent **sur votre appareil**. La première fois, l'application demande avant de les télécharger (voir *Ce qu'elle envoie*) ; **Annuler** ne télécharge rien.
- **🔍 Copie plus nette :** trouve la copie la plus grande et la plus nette de votre image sur le web, via les moteurs de recherche d'images inversées que vous choisissez. Aucun n'est coché tant que vous ne les sélectionnez pas (voir *Ce qu'elle envoie*). Si un moteur refuse la recherche, demande une vérification robot ou est inaccessible, l'application le signale (par exemple *"TinEye a refusé la recherche (erreur 405)"*), jamais "rien trouvé".
- **Sortie :** **⧉ Nouvelle version**, **Enregistrer** (PNG ou JPG), **Copier** (Windows et Linux), **Partager** (Android).
- **Brouillons :** chaque modification est conservée, de sorte qu'un mème inachevé revient après la fermeture. Les mèmes enregistrés restent dans **Mes mèmes**, prêts à être modifiés à nouveau.
- **Mises à jour :** *Vérifier les mises à jour* (Android : faites glisser vers le bas) ; installées uniquement lorsque vous appuyez sur Mettre à jour. *Vérifier les mises à jour à l'ouverture de l'application* est facultatif. *Installer immédiatement lorsque j'appuie sur Vérifier les mises à jour* (Paramètres → Mises à jour, désactivé) installe une version qu'une vérification que vous avez lancée trouve.
- **Votre apparence :** Thèmes clair, sombre et AMOLED, taille du texte, options de la barre d'état système et *Démarrer avec Windows* (Linux : *Démarrer lorsque je me connecte*), tous désactivés. Sur Linux, l'icône de la barre d'état système nécessite la prise en charge d'AppIndicator (sur GNOME, une extension).

**Tout commence.** Chaque option dans les Paramètres est désactivée la première fois que vous ouvrez l'application, et l'application ne se connecte pas tant que vous ne cliquez sur rien. Le thème suit le paramètre clair/sombre de votre appareil jusqu'à ce que vous en choisissiez un.
Les styles de zone de texte (TOUT EN MAJUSCULES, contour, ombre), Enregistrer au format JPG, les mèmes petits et plus nets et les suggestions de modèles sont également activés par défaut.

## Télécharger et exécuter

### Windows 10 / 11 (64-bit)
1. Téléchargez **`aGoldenMeme.exe`** depuis la [dernière version](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Exécutez-le. Aucune installation nécessaire.
3. Le fichier n'est pas signé numériquement (cela coûte de l'argent chaque année), donc Windows peut afficher *"Windows a protégé votre PC"* : cliquez sur **Plus d'informations → Exécuter quand même**. Pour vous assurer que le fichier est bien construit à partir de ce code, consultez [Vérification par vous-même](#checking-it-yourself).

### Linux (64-bit)
1. Téléchargez **`aGoldenMeme.AppImage`** depuis la [dernière version](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Rendez-le exécutable : clic droit → Propriétés → *Autoriser l'exécution du fichier comme programme*, ou `chmod +x aGoldenMeme.AppImage`.
3. Ouvrez-le. Aucune installation nécessaire, aucun droit d'administrateur requis. S'il ne s'ouvre pas, lancez-le depuis un terminal pour voir pourquoi ; certains systèmes nécessitent FUSE 2 pour les AppImages (Ubuntu 24.04 ou plus récent : `sudo apt install libfuse2t64`).

### Android 10 ou plus récent
1. Téléchargez **`aGoldenMeme.apk`** depuis la [dernière version](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) sur votre téléphone.
2. Ouvrez-le et autorisez votre navigateur à installer des applications lorsque Android vous le demande.
3. Installez. Les mises à jour proviennent uniquement de ce dépôt.

Ou installez-le depuis [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), qui installe et met à jour toutes les applications aGolden.

Le fichier .exe et l'AppImage s'exécutent depuis n'importe quel dossier où vous les placez, et vous pouvez les déplacer à tout moment : ce que l'application conserve est dans son propre dossier (voir [Where it keeps things](#where-it-keeps-things)), jamais à côté.

## Où il stocke les données

- **Windows:** tout ce que l'application stocke se trouve dans un seul dossier de votre compte Windows, `C:\Users\<you>\aGolden\aGoldenMeme` :
  `Settings` (brouillons, Mes mèmes, Mes modèles, favoris, ses paramètres, les modèles d'IA une fois téléchargés, votre clé Claude si vous en ajoutez une), `Files` (vos mèmes enregistrés, sauf si vous choisissez un autre dossier) et, si l'application a besoin d'un programme d'assistance, `bin` (vérifié par son
  SHA-256 avant chaque démarrage ; rien n'est exécuté à partir d'un dossier temporaire). Seul votre compte peut y accéder, donc chaque compte
  sur un PC partagé a le sien.
- **Linux:** pareil, dans `~/aGolden/aGoldenMeme`.
- **Android:** les paramètres et les clés restent dans l'application ; les fichiers que vous enregistrez vont dans `Documents/aGoldenApps/aGoldenMeme` (les anciens dossiers y sont déplacés une fois ; un fichier qu'Android ne permet pas de déplacer reste où il est).
- **Le .exe (ou AppImage) peut se trouver dans n'importe quel dossier** et vous pouvez le déplacer à tout moment : rien ne dépend de son emplacement. Il ne se déplace jamais
  tout seul.
- **Venant d'une version antérieure:** ses paramètres sont déplacés ici une fois depuis `%APPDATA%\aGoldenMeme` (Linux `~/.config/aGoldenMeme`);
  l'ancien dossier n'est supprimé qu'après vérification de la copie. Un dossier de fichiers qu'une version antérieure utilisait et qui contient encore
  des fichiers continue d'être utilisé (rien ne se déplace tout seul).
- **Les clés (votre clé API Claude) sont stockées de manière chiffrée:** sur Windows avec la protection propre à Windows pour votre compte (DPAPI), sur Linux dans le
  trousseau système (sans trousseau : uniquement pendant l'exécution de l'application, vous devrez donc la saisir à nouveau la prochaine fois), sur Android dans le Keystore Android.
  Une clé d'une version antérieure stockée en texte clair est chiffrée la première fois qu'elle est lue.

**Settings → Saving → Change…** permet de choisir un autre dossier ; **Use the default** revient en arrière. Lorsque vous le modifiez, l'application vous demande si vous souhaitez déplacer ce qui est déjà enregistré : rien n'est déplacé à partir d'un dossier que vous avez choisi (uniquement à partir de son propre dossier Files) ; tout autre élément dans ce dossier reste en place, et s'il n'y a rien de son propre chef, rien n'est demandé. Settings → **This app's folder** → **Open** affiche l'emplacement de l'application elle-même.

## Ce qu'elle touche sur votre PC

### Windows
| | |
|---|---|
| **Images lues** | Les images que vous ouvrez, collez ou déposez. |
| **Notes de aGoldenHub** | Pendant l'exécution de l'application, elle recherche environ deux fois par seconde deux petits fichiers de notes dans son propre dossier `Settings` : `quit.txt`, laissé par [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) avant de mettre à jour, désinstaller ou fermer l'application, ou par une seconde copie de cette application lorsque vous choisissez **Forcer la fermeture** (la copie ouverte se ferme alors normalement), et `raise.txt`, laissé par aGoldenHub lorsque vous cliquez sur l'application alors qu'elle est déjà ouverte (elle se place au premier plan). L'application supprime la note et ne lit rien à partir de celle-ci ; elle supprime également un fichier résiduel au démarrage. Rien n'est envoyé en ligne. |
| **Écritures** | `C:\Users\<you>\aGolden\aGoldenMeme\Files` (mèmes sauvegardés) et `C:\Users\<you>\aGolden\aGoldenMeme\Settings` (brouillons, Mes mèmes, Mes modèles, favoris, paramètres, les modèles d'IA une fois téléchargés, votre clé Claude si vous en ajoutez une, chiffrés). |
| **Modifications de Windows** | Uniquement si vous activez *Démarrer avec Windows* : une entrée dans la liste de démarrage de votre utilisateur (Gestionnaire des tâches → Applications au démarrage), supprimée lorsque vous la désactivez. |
| **Droits administrateur** | Jamais demandés. |

### Linux
| | |
|---|---|
| **Reads** | Les images que vous ouvrez, collez ou déposez. |
| **Writes** | `~/aGolden/aGoldenMeme/Settings` (brouillons, Mes mèmes, Mes modèles, favoris, paramètres, les modèles d'IA une fois téléchargés, votre clé Claude si vous en ajoutez une, chiffrés), et `~/aGolden/aGoldenMeme/Files` (mèmes sauvegardés). Pendant une mise à jour que vous choisissez : le nouveau `.AppImage` est téléchargé à côté de celui que vous exécutez et le remplace. |
| **Changes to your system** | Uniquement si vous activez *Démarrer à la connexion* : un fichier dans `~/.config/autostart`, supprimé lorsque vous le désactivez. |
| **Administrator rights** | Jamais demandé. |

### Android
| | |
|---|---|
| **Lit** | Les images que vous ouvrez, collez ou partagez avec l'application. |
| **Écrit** | `Documents/aGoldenApps/aGoldenMeme` (mèmes sauvegardés) et son propre stockage privé. |
| **Permissions** | Internet ; installer ses propres mises à jour (Android vous le demande). |

## Ce qu'il envoie sur Internet

**Par lui-même :** rien. Il ne vérifie les mises à jour que lorsque vous appuyez sur *Vérifier les mises à jour* (Windows et Linux ; ou en tirant vers le bas sur Android), ou à chaque ouverture si vous activez *Vérifier les mises à jour à l'ouverture de l'application*. Il ne s'installe jamais seul : vous appuyez sur Mettre à jour, à moins que vous n'activiez *Installer immédiatement lorsque j'appuie sur Vérifier les mises à jour* (dans ce cas, une vérification que vous lancez installe ce qu'elle trouve).

- **Sur Windows,** le correcteur orthographique intégré est désactivé, donc aucun dictionnaire orthographique n'est téléchargé à l'ouverture de l'application.

Tout le reste ne se produit que lorsque vous utilisez la fonctionnalité :

- **Modèles (désactivés jusqu'à ce que vous les activiez) :** `api.imgflip.com`, `i.imgflip.com`, `imgflip.com` : la liste populaire et les images avec *Afficher les modèles populaires*, et les modèles associés dans l'éditeur avec *Afficher les modèles associés dans l'éditeur*. Rien de ce qui vous appartient n'est envoyé.
- **✨ Demander à Claude, "Plus comme ceci" (facultatif, désactivé par défaut) :** ce que vous avez tapé et de petites copies d'images de modèles vers `api.anthropic.com`, avec votre propre clé API Claude.
- **✂️ Effacer et découper :** la première fois, l'application vous demande *"Cela télécharge environ 72 Mo une fois, depuis huggingface.co. Continuer ?"*. Uniquement après **Télécharger** obtient-elle le suppresseur d'arrière-plan *briaai/RMBG-1.4* (environ 44 Mo) et l'effaceur *MI-GAN* (environ 28 Mo) depuis `huggingface.co` (servi depuis son hébergeur de fichiers `us.aws.cdn.hf.co`), les conserve et ne redemande plus. **Annuler** ne télécharge rien. Le moteur d'IA lui-même (ONNX Runtime Web) est intégré à l'application. Vos images restent sur votre appareil.
- **🔍 Copie plus nette :** uniquement lorsque vous appuyez dessus : **votre image** (une copie jusqu'à 1400 px) est envoyée uniquement aux moteurs de recherche que vous avez cochés dans les Paramètres (Yandex, Google Lens, Bing, TinEye (via son adresse de résultats, `tineye.com/api/v1/result_json/`), SauceNAO, IQDB ; aucun n'est coché au départ). Les pages et les images qu'ils trouvent sont ensuite ouvertes et téléchargées pour être comparées à la vôtre.
- **Vérifications de mise à jour :** `github.com` : où pointe l'adresse du "dernier lancement" de ce dépôt (c'est-à-dire la dernière version), et le lien de téléchargement simple du fichier lorsque vous appuyez sur Mettre à jour. GitHub ne compte ni l'un ni l'autre par rapport à sa limite horaire ; s'il indique un jour "trop de requêtes", l'application vous indique l'heure à laquelle réessayer.

- **La carte et la barre aGoldenHub** (Paramètres → aGoldenHub) : la carte affiche l'une des autres applications publiques aGolden, avec un lien vers
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) ; **Afficher la barre aGoldenHub en bas de l'application** (désactivée par défaut) ajoute une barre qui parcourt les applications. Les deux sont
  de simples liens : rien n'est chargé ou envoyé tant que vous n'en cliquez pas sur un.

C'est la liste complète des adresses dans le code. Il n'y a pas de compte, pas de publicités, pas d'analyses et pas de serveur de journaux. Une clé API Claude, si vous en ajoutez une, reste sur votre appareil et est envoyée uniquement à `api.anthropic.com` (chaque réponse coûte quelques centimes sur votre propre compte Claude Console). 🚀

## Fenêtres contextuelles et fenêtres de commande

Chaque question et message est une fenêtre contextuelle propre à l'application, avec son propre aspect. Une fenêtre de commande n'apparaît que dans deux cas, et une fenêtre contextuelle intégrée l'indique d'abord, avec ce qu'elle fait : lors de l'installation d'une mise à jour (**Mise à jour vers v…**, **Forcer la mise à jour**, ou **Installer immédiatement lorsque je clique sur Vérifier les mises à jour** : l'invite de commande de Windows attend que l'application se ferme, place la nouvelle version à la place de l'ancien .exe, rouvre l'application et se ferme), et pour **Réinitialiser l'application** / **Désinstaller** dans la Zone de danger (elle termine le travail une fois que l'application a fermé).

**Forcer la fermeture** (proposée lorsque vous ouvrez une deuxième copie alors qu'une autre est déjà ouverte) : si la copie ouverte s'exécute en tant qu'administrateur et que Windows refuse de la fermer, une fenêtre contextuelle l'indique et demande confirmation. Ce n'est qu'après avoir cliqué sur **Oui** que l'application démarre Windows PowerShell une seule fois, sans fenêtre, pour demander à Windows les droits d'administrateur (Windows affiche sa propre question) et fermer cette copie ; rien d'autre n'est exécuté. **Non** laisse tout tel quel.

La question **Quitter … ?** (affichée lorsque **Demander avant de quitter** est activée) comporte une case à cocher **Ne plus demander** : la cocher et cliquer sur **Quitter** désactive **Demander avant de quitter**, et les Paramètres permettent de le réactiver. Aucune autre fenêtre contextuelle ne comporte une telle case ; la Zone de danger et tout ce qui déplace ou supprime des fichiers demandent confirmation à chaque fois.

## Vérifiez par vous-même

- **Le code:** tout ce que l'application exécute se trouve dans ce dépôt (`desktop/` et `web/` pour Windows et Linux, `android/` pour Android).
- **Construit par GitHub:** chaque version est créée par GitHub Actions à partir de ce code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sur les propres machines de GitHub ; rien n'est téléchargé manuellement. Chaque version indique le commit et renvoie vers la construction exacte.
- **Attestations signées:** GitHub signe un enregistrement de la construction qui a créé chaque fichier. Avec l'[GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenMeme.exe -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.apk -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.AppImage -R SirGoldenTaco/agoldenmeme-public
  ```

- **SHA-256 et VirusTotal :** chaque version liste le SHA-256 de chaque fichier et renvoie vers l'analyse VirusTotal (environ 70 moteurs antivirus).
- **Pas de serveur de logs :** l'application n'a aucune adresse vers laquelle envoyer des logs ou des rapports.
- **La clé de signature Android** appartient uniquement aux éditions publiques aGolden ; le nom de son certificat ne contient pas de nom de personne (`CN=aGolden public edition`).
- **Compilez-le vous-même :** bifurquez le dépôt et exécutez le workflow *Build apps*, ou sur votre PC :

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

## Removing it

> ⚠️ **Réinitialiser l'application** et **Désinstaller** ne peuvent pas être annulés : ils suppriment vos brouillons, **Mes mèmes**, **Mes modèles**, favoris, les modèles d'IA téléchargés et ses paramètres, avec votre clé Claude. **Les fichiers que vous avez sauvegardés restent** à moins que vous ne cochiez la case ci-dessous.

**Depuis l'application :** Paramètres → **Zone de danger** (rouge foncé, repliée jusqu'à ce que vous l'ouvriez). Appuyez sur un bouton 3 fois, puis l'application
vous demande une fois de plus et montre exactement ce qui part et ce qui reste ; rien ne se passe tant que vous ne dites pas Oui.

- **Réinitialiser l'application** vide son dossier `Settings` et l'ouvre à nouveau.
- **Désinstaller** supprime ses dossiers `Settings` et `bin`, ses raccourcis et au démarrage avec Windows (Linux : à la connexion), puis vous indique
  où se trouve le .exe (il est également supprimé uniquement s'il se trouve à l'intérieur du dossier de l'application ; sinon, supprimez-le vous-même).
  **Les mèmes que vous avez sauvegardés restent**, à moins que vous ne cochiez **Supprimer également mes fichiers sauvegardés (N fichiers, X Mo)** (non coché par défaut). Un dossier que
  vous avez choisi vous-même reste toujours. Le dossier de l'application ne disparaît que s'il n'y a plus rien dedans.

**Manuellement :**

**Windows :** Fermez-le (également depuis la barre d'état système) et supprimez `aGoldenMeme.exe` où vous l'avez placé, puis `C:\Users\<you>\aGolden\aGoldenMeme`
(son dossier `Files` contient ce que vous avez sauvegardé : conservez-le si vous le souhaitez). Si vous avez activé *Démarrer avec Windows*, désactivez-le d'abord.

**Linux :** Fermez-le (également depuis la barre d'état système) et supprimez `aGoldenMeme.AppImage`, puis `~/aGolden/aGoldenMeme`. Si vous avez activé *Démarrer à la connexion*,
désactivez-le d'abord (ou supprimez son fichier dans `~/.config/autostart`). Une clé conservée dans votre trousseau système y reste jusqu'à ce que vous la supprimiez
avec l'application de trousseau de votre bureau.

**Android :** Paramètres → Zone de danger → **Désinstaller** (avec la même case : lorsqu'elle est cochée, vos fichiers sauvegardés dans
`Documents/aGoldenApps/aGoldenMeme` sont supprimés immédiatement, même si vous annulez ensuite la désinstallation propre d'Android), ou désinstallez-le
comme n'importe quelle application (appuyez longuement sur son icône → Désinstaller) : ses paramètres et ses clés disparaissent avec lui ; les fichiers que vous avez sauvegardés dans
`Documents/aGoldenApps/aGoldenMeme` restent.

## Notes

- Windows 10 / 11 (64 bits), Linux (64 bits) et Android 10 ou plus récent.
- Les modèles populaires sont des images d'autres personnes, affichées depuis imgflip.com ; respectez leurs droits lorsque vous les partagez.
- Les polices dans `web/fonts` sont des polices libres (licence SIL Open Font, voir `web/fonts/LICENSES.txt`).
- Le moteur d'IA dans `web/ort` est ONNX Runtime Web (licence MIT, voir [ONNXRUNTIME-LICENSE.txt](ONNXRUNTIME-LICENSE.txt)).
- Projet personnel, fourni tel quel, sans garantie.
- Vous avez trouvé un bug ? [Ouvrez un problème](../../issues/new/choose) (évitez d'y inclure des informations personnelles). Un problème de sécurité ? Consultez [SECURITY.md](.github/SECURITY.md).

## Ce qui a changé

Voir [CHANGELOG.md](CHANGELOG.md). Chaque version liste également les fichiers modifiés depuis la précédente, avec un lien vers la comparaison ligne par ligne.

## Licence

[MIT](LICENSE).

## About

Crée des mèmes sur Windows, Linux et Android, dans le style du générateur imgflip : modèles, texte, images, dessin. Pas de compte, pas de suivi.
