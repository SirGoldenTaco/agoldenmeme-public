<!-- source-sha256: c1add89e77b8ad08a844bc9ac0256113990db242ca3660656a09ca005f8ba61f -->
> Ta strona została przetłumaczona maszynowo i może zawierać błędy. Wersją odniesienia jest strona po angielsku: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenMeme" width="100%"></p>

# aGoldenMeme

Tworzy memy na Windows, Linux i Android, w stylu generatora imgflip.

Darmowy i open source. Pobrania są budowane z kodu w tym repozytorium przez GitHub, a możesz to sam sprawdzić (zobacz [Sprawdź to samodzielnie](#checking-it-yourself)).

## Języki

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 języków: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Wszystkie oprócz angielskiego zostały przetłumaczone za pomocą lokalnego modelu AI, a następnie
sprawdzone: kilka linijek może pozostać po angielsku lub brzmieć nieco sztywno. Poprawki są mile widziane (otwórz problem).

Aplikacja otwiera się w języku Twojego urządzenia, jeśli go obsługuje, w przeciwnym razie w języku angielskim. **Ustawienia → Język** pozwala go zmienić w dowolnym momencie: to menu, które można zwijać, z polem wyszukiwania, gdzie każdy język jest zapisany własną nazwą. Wszystkie teksty znajdują się w samej aplikacji (`web/lang/`): nic nie jest tłumaczone online i nic nie jest pobierane.

## Szczególne podziękowania

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): ludzki mózg, testy i pomysły
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): ludzki mózg, testy i pomysły
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): ludzki mózg, testy i pomysły
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): ludzki mózg, testy i pomysły

## Podgląd

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-editor-dark.png"><img src="docs/screenshots/meme-editor-dark.png" width="420" alt="Edytor"></a><br><b>Edytor</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-editor-light.png"><img src="docs/screenshots/meme-editor-light.png" width="420" alt="Jasny motyw"></a><br><b>Jasny motyw</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-settings-dark.png"><img src="docs/screenshots/meme-settings-dark.png" width="420" alt="Ustawienia (każda opcja)"></a><br><b>Ustawienia (każda opcja)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-phone-amoled.png"><img src="docs/screenshots/meme-phone-amoled.png" width="220" alt="Na Androidzie (AMOLED)"></a><br><b>Na Androidzie (AMOLED)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-gif-dark.png"><img src="docs/screenshots/meme-gif-dark.png" width="420" alt="Ruchome memy (GIF)"></a><br><b>Ruchome memy (GIF)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-lists-dark.png"><img src="docs/screenshots/meme-lists-dark.png" width="420" alt="Listy"></a><br><b>Listy</b></td></tr>
</table>

<sub>Zrzuty ekranu przedstawiają interfejs aplikacji stworzony na podstawie tego kodu (mała etykieta *Web* / *Android* obok nazwy wskazuje tryb podglądu, w którym zostały wykonane). Zamiast popularnego szablonu wyświetlany jest pusty płótno, ponieważ te obrazy należą do innych osób.</sub>

## Pierwsze uruchomienie

Pierwszy raz, gdy je otworzysz (oraz raz po aktualizacji), krótkie **Start setup** przeprowadzi Cię przez wszystkie ustawienia: ścieżka kroków, po której możesz się przemieszczać, ustawienia każdego kroku jako duże karty z informacją o tym, co zmieniłeś, oraz przyciskami **Undo**, Back i Next zawsze widocznymi. Nic się nie zmienia, dopóki tego nie zmienisz; **Skip the start setup** pozostawia wszystko bez zmian, a Ustawienia → Start setup → **Run the start setup again** pokaże je ponownie. **Ask before quitting** (Ustawienia, wyłączony) sprawia, że X i Quit najpierw pytają.

## Co robi

- **Zacznij od czegokolwiek:** popularny szablon (lub 🎲 Losowy; popularne szablony pochodzą z imgflip.com i są wyłączone, dopóki nie włączysz *Pokaż popularne szablony*), własny obrazek, wklejony lub udostępniony obrazek, pusta płótno (kwadratowe, szerokie, wysokie lub story, białe lub czarne) lub **Kolaż**. Zachowaj dowolny obrazek jako jeden z **Moje szablony**; ★ ulubione.
- **Znajdź szablony:** szukaj po nazwie lub opisz mema i użyj **✨ Zapytaj AI** (opcjonalnie, z AI wybranym w Ustawienia → AI/Internet).
- **AI i Internet pozostają wyłączone, dopóki ich nie chcesz.** Ustawienia → **AI/Internet**: **Kto odpowiada ✨** zaczyna od **Wyłączone** (brak przycisku ✨ gdziekolwiek, nic nie jest wysyłane do AI), a **Internet** zaczyna od wyłączenia (gdy jest wyłączony, popularne szablony, wyszukiwanie imgflip i powiązane szablony, 🔍 Wyostrz kopię oraz pierwsze pobranie gumki i usuwacza tła nie łączą się z internetem, a aplikacja wyjaśnia dlaczego; sprawdzanie aktualizacji ma własne przełączniki). Opcje AI: **Claude** (własny klucz), **OpenRouter** (własny klucz), **Inna usługa** (adres i klucz zgodne z OpenAI, które wpisujesz) lub **Na tym komputerze (Ollama)**, gdzie nic nie opuszcza Twojego komputera. Zaznacz kilka i każde ✨ zapyta, które z nich odpowiada.
- **Pola tekstowe:** przeciągnij, aby przesunąć, przeciągnij róg lub bok, aby zmienić rozmiar, okrągłą uchwyt, aby obrócić; tekst zmniejsza się, aby się zmieścić. Dla każdego pola: czcionka, kolor, obrys, WIELKIE LITERY, cień, wyrównanie, przezroczystość.
- **Więcej narzędzi:** **+ Obrazek**, **Rysuj**, **Odstęp** (pusta pasma wokół obrazka), **Obróć** i lustrzane odbicie, **✂️ Wytnij** (przeciągnij ramkę lub wybierz Wolne, 1:1, 4:3, 16:9 lub 9:16; **Odetnij puste krawędzie** przycina puste obramowania), cofnij / ponów, zoom.
- **Ruchome memy:** GIF (także animowane WebP i PNG) rusza się w edytorze, jako sam obraz lub dodany na wierzchu. **GIF** ma odtwarzanie, początek i koniec, prędkość, rozmiar (**Poniżej 10 MB** mieści się na Discordzie) i **Zamień na nieruchomy obraz**; tekst może być widoczny tylko przez część czasu. **Zapisz GIF** tworzy plik na twoim urządzeniu. **Kopiuj** umieszcza go w schowku, gotowego do wklejenia na czacie (Windows; Linux wymaga `wl-clipboard` lub `xclip`).
- **✂️ Wymaż i wytnij:** usuń tło lub wymaż rzeczy, używając dwóch małych otwartych modeli AI działających **na Twoim urządzeniu**. Za pierwszym razem aplikacja pyta przed pobraniem (zobacz *Co wysyła*); **Anuluj** niczego nie pobiera.
- **🔍 Wyostrz kopię:** znajduje największą, najostrzejszą kopię Twojego obrazka w internecie, przez wybrane przez Ciebie wyszukiwarki odwróconego obrazu. Żadna nie jest zaznaczona, dopóki ich nie wybierzesz (zobacz *Co wysyła*). Jeśli wyszukiwarka odrzuci wyszukiwanie, poprosi o weryfikację robota lub będzie niedostępna, aplikacja to powie (na przykład *„TinEye odrzucił wyszukiwanie (błąd 405)”*), nigdy „nic nie znaleziono”.
- **Listy:** zamienia listę w mały, ostry obraz na czat. Wpisz wiersze albo użyj **Wklej…** (jedna nazwa w wierszu lub cały wpis: odczytywane są tytuł, nagłówki, nazwy, mały tekst, liczby, kolejność i notatka). Sekcje stoją jedna pod drugą albo obok siebie, każda z własnym znakiem i kolorem. Wybierz układ (jeden wiersz, dwa wiersze, karty, etykiety, same nazwy), od 1 do 4 kolumn, czcionkę, kolory i ramkę albo naciśnij **🎲 Zaskocz mnie**, aby dostać jeden ze 100 gotowych wyglądów (bez AI, nic online). **Kopiuj obraz**, **Zapisz** lub **Kopiuj jako tekst**; **Cofnij** przywraca także usuniętą listę, a **Zachowaj ten wygląd** zapamiętuje styl na następną listę. Gdy AI jest wybrana, **✨ Stwórz wygląd** i **✨ Niespodzianka AI** projektują go za Ciebie. **+ Wiersz**, **+ Podwiersz** i **+ Sekcja** budują ją ręcznie, ⋮⋮ przeciąga dowolny element w inne miejsce, a **Długość wiersza** określa, kiedy wiersz się zawija.
- **Wyjście:** **⧉ Nowa wersja**, **Zapisz** (PNG, JPG lub GIF), **Kopiuj** (Windows i Linux), **Udostępnij** (Android).
- **Szkice:** każda zmiana jest zachowywana, więc niedokończony mem wraca po zamknięciu. Zapisane memy pozostają w **Moje memy** (na komputerze: tabela z dużym podglądem), gotowe do ponownej edycji. Naciśnij podgląd obrazka, aby zobaczyć go większego.
- **Otwórz obrazek z zewnątrz:** otwórz obrazek za pomocą aGoldenMeme (lub upuść go na .exe), nawet gdy aplikacja jest już otwarta.
- **Na komputerze:** szablony po lewej, mem w środku, pola tekstowe po prawej. Zakładki znajdują się w górnym wierszu, z Ustawienia i Sprawdzaj aktualizacje po prawej; przy dużym tekście górny wiersz pozostaje jednym wierszem (własne elementy aplikacji skracają się najpierw, a następnie Sprawdzaj aktualizacje i Ustawienia stają się ikonami).
- **Ustawienia:** w szerokim oknie każda grupa jest kartą, w 2 lub 3 kolumnach, z jednym polem wyszukiwania na górze (znajduje też podobne dopasowania), a Aktualizacje i Strefa niebezpieczna na dole. **Gdzie jest aplikacja** pokazuje .exe (AppImage) z **Pokaż** i **Przenieś…** (Uruchamiaj z Windows i skróty podążają za nim).
- **Kopia zapasowa (opcjonalnie, wyłączone):** ikona zapisu obok Ustawienia. Kopia ustawień aplikacji (Twoje klucze tylko w kopii zablokowanej hasłem) trafia w miejsca, które wybierzesz: **folder** (działają też foldery OneDrive, Google Drive lub Dropbox), **klucz USB** (kopiowany, gdy jest podłączony) lub **WebDAV / Nextcloud** (tylko gdy Internet jest włączony), przy każdej zmianie, raz dziennie lub tylko, gdy naciśniesz. **Zablokuj hasłem** szyfruje kopię (AES-256-GCM, klucz z Twojego hasła za pomocą scrypt); **Porównaj** pokazuje różnice, a przywracanie kopii zapisuje tylko własne nazwy ustawień aplikacji. Na Androidzie: wybrany folder lub WebDAV / Nextcloud, a każda kopia jest też trzymana w samej aplikacji.
- **Dzienniki:** aplikacja przechowuje krótką listę własnych błędów tylko na tym komputerze (`Settings\logs\errors.txt`, maksymalnie 512 KB, zachowywany jeden starszy plik; Reset czyści go). Nic nie jest wysyłane. **Eksportuj moje dzienniki** zapisuje kopię z wcześniej usuniętymi danymi osobowymi (Twoja nazwa użytkownika, nazwa tego komputera, Twój folder domowy, adresy e-mail i internetowe, klucze) i pokazuje ją przed zapisaniem.
- **Ekrany dotykowe:** przesuwaj w lewo lub w prawo, aby zmieniać zakładki (na Androidzie również wzdłuż paska zakładek na dole).
- **Aktualizacje:** *Sprawdzaj aktualizacje* (Android: pociągnij w dół); instalowane tylko, gdy naciśniesz Aktualizuj. *Sprawdzaj aktualizacje przy uruchomieniu aplikacji* jest opcjonalne. *Instaluj od razu, gdy naciśnę Sprawdzaj aktualizacje* (Ustawienia → Aktualizacje, wyłączone) instaluje wersję, którą znajdzie sprawdzenie, które rozpocząłeś.
- **Twój wygląd:** motywy Jasny, Ciemny i AMOLED, rozmiar tekstu, ruch, opcje zasobnika i *Uruchamiaj z Windows* (Linux: *Uruchamiaj, gdy się zaloguję*), wszystko wyłączone. Na Linuxie ikona zasobnika wymaga wsparcia AppIndicator (w GNOME, rozszerzenie).

**Wszystko zaczyna się w stanie wyłączonym.** Każdy przełącznik w Ustawieniach jest wyłączony przy pierwszym otwarciu, a aplikacja nie łączy się z internetem, dopóki nie naciśniesz czegoś. Motyw podąża za ustawieniem jasnego / ciemnego trybu Twojego urządzenia, dopóki nie wybierzesz własnego.
Style pól tekstowych (WIELKIE LITERY, obrys, cień), Zapisz jako JPG, Wyostrz małe memy, sugestie szablonów oraz link „Made with” również zaczynają się w stanie wyłączonym. **Ustawienia → AI/Internet:** **Internet** zaczyna się w stanie wyłączonym, a **Who answers ✨** zaczyna od **Wyłączone**. **Backup** jest wyłączony. Dzienniki są przechowywane wyłącznie na tym komputerze.

## Pobierz i uruchom

### Windows 10 / 11 (64-bit)
1. Pobierz **`aGoldenMeme.exe`** z [najnowszej wersji](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Uruchom go. Nie wymaga instalacji.
3. Plik nie jest podpisany cyfrowo (co wiąże się z rocznymi kosztami), więc Windows może wyświetlić komunikat *„Windows chroni Twój komputer"*: kliknij **Więcej informacji → Uruchom mimo to**. Aby upewnić się, że plik został naprawdę skompilowany z tego kodu, zobacz [Sprawdź to samodzielnie](#checking-it-yourself).

### Linux (64-bit)
1. Pobierz **`aGoldenMeme.AppImage`** z [najnowszej wersji](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Uprawnij do uruchomienia: kliknij prawym przyciskiem → Właściwości → *Zezwól na wykonywanie pliku jako programu*, lub `chmod +x aGoldenMeme.AppImage`.
3. Otwórz go. Nie ma nic do instalacji, nie są wymagane uprawnienia administratora. Jeśli się nie otworzy, uruchom go z terminala, aby zobaczyć powód; niektóre systemy wymagają FUSE 2 dla AppImages (Ubuntu 24.04 lub nowszy: `sudo apt install libfuse2t64`).

### Android 10 lub nowszy
1. Pobierz **`aGoldenMeme.apk`** z [najnowszej wersji](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) na swój telefon.
2. Otwórz go i zezwól przeglądarce na instalowanie aplikacji, gdy Android o to poprosi.
3. Zainstaluj. Aktualizacje pochodzą wyłącznie z tego repozytorium.

Albo zainstaluj go z [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), który instaluje i aktualizuje każdą aplikację aGolden.

Plik .exe i AppImage działają z dowolnego folderu, w którym je umieścisz, i możesz je przenosić w dowolnym momencie: to, co aplikacja przechowuje, znajduje się
w jej własnym folderze (patrz [Gdzie przechowuje dane](#where-it-keeps-things)), nigdy obok niego.

## Gdzie przechowuje dane

- **Windows:** wszystko, co aplikacja przechowuje, znajduje się w jednym folderze Twojego konta Windows, `C:\Users\<you>\aGolden\aGoldenMeme`:
  `Settings` (szkice, Moje memy, Moje szablony, ulubione, ustawienia aplikacji, pobrane modele AI, Twoje klucze AI, jeśli je dodasz, `logs` z własną listą błędów aplikacji), `Files` (Twoje zapisane memy, chyba że wybierzesz inny folder) oraz, jeśli aplikacja potrzebuje programu pomocniczego, `bin` (weryfikowany pod kątem SHA-256 przed każdym uruchomieniem; nic nie jest uruchamiane z folderu tymczasowego). Tylko Twoje konto może go otworzyć, więc każde konto
  na wspólnym komputerze ma własny.
- **Linux:** to samo, w `~/aGolden/aGoldenMeme`.
- **Android:** ustawienia i klucze pozostają wewnątrz aplikacji; pliki, które zapisujesz, trafiają do `Documents/aGoldenApps/aGoldenMeme` (starsze foldery są przenoszone tam jednorazowo; plik, którego Android nie pozwala przenieść, pozostaje w miejscu, w którym się znajduje).
- **Plik .exe (lub AppImage) może znajdować się w dowolnym folderze** i możesz go przenosić w dowolnym momencie: nic nie zależy od jego lokalizacji. Nigdy
  nie przesuwa się sam.
- **Przechodzenie z wcześniejszej wersji:** jej ustawienia są przenoszone tutaj jednorazowo z `%APPDATA%\aGoldenMeme` (Linux `~/.config/aGoldenMeme`);
  stary folder jest usuwany dopiero po sprawdzeniu kopii. Folder plików używany przez wcześniejszą wersję, który nadal zawiera
  pliki, nadal jest używany (nic nie przesuwa się samo).
- **Klucze i hasła (Twoje klucze AI oraz hasła WebDAV i Backup) są przechowywane w formie zaszyfrowanej:** na Windows z własną ochroną konta Windows (DPAPI), na Linux w
  systemowym sejfie kluczy (bez sejfu kluczy: tylko podczas działania aplikacji, więc wpiszesz je ponownie za następnym razem), na Android w Android Keystore.
  Jeden, który wcześniejsza wersja przechowywała w postaci zwykłego tekstu, jest zaszyfrowany przy pierwszym odczycie.

**Ustawienia → Zapisywanie → Zmień…** wybiera inny folder; **Użyj domyślnego** wraca do poprzedniego. Gdy zmienisz lokalizację, aplikacja zapyta, czy przenieść to, co już zostało zapisane: nic nie jest przenoszone z folderu, który wybrałeś (tylko z własnego folderu Files aplikacji); wszystko inne w tym folderze pozostaje, a jeśli nie ma niczego własnego, nie zadaje się pytania. Ustawienia → **Gdzie znajduje się aplikacja** pokazuje, gdzie sama aplikacja się znajduje, z opcjami **Pokaż** i **Przenieś…**.

## Co dotyka na Twoim PC

### Windows
| | |
|---|---|
| **Reads** | Obrazy, które otwierasz, wklejasz lub upuszczasz. |
| **Notes from aGoldenHub** | Podczas działania aplikacji co około pół sekundy sprawdza dwa małe pliki notatek w swoim folderze `Settings`: `quit.txt`, pozostawiony przez [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) przed aktualizacją, odinstalowaniem lub zamknięciem aplikacji, lub przez drugą kopię tej aplikacji, gdy wybierzesz **Force close** (otwarta kopia zamyka się wtedy w normalny sposób), oraz `raise.txt`, pozostawiony przez aGoldenHub, gdy klikniesz aplikację tam, gdy jest już otwarta (przechodzi na pierwszy plan). Aplikacja usuwa notatkę i nic z niej nie odczytuje; usuwa również pozostałą notatkę przy starcie. Nic nie jest wysyłane do sieci. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenMeme\Files` (zapisane memy) i `C:\Users\<you>\aGolden\aGoldenMeme\Settings` (szkice, Moje memy, Moje szablony, ulubione, Ustawienia, modele AI po pobraniu, Twoje klucze AI, jeśli je dodasz, zaszyfrowane, oraz `logs`: własna lista błędów aplikacji). |
| **Changes to Windows** | Tylko jeśli włączysz *Start with Windows*: jeden wpis na liście autostartu użytkownika (Menedżer zadań → Aplikacje uruchamiane przy starcie), usuwany po wyłączeniu. |
| **Administrator rights** | Nigdy nie są wymagane. |

### Linux
| | |
|---|---|
| **Reads** | Obrazy, które otwierasz, wklejasz lub upuszczasz. |
| **Writes** | `~/aGolden/aGoldenMeme/Settings` (szkice, Moje memy, Moje szablony, ulubione, Ustawienia, modele AI po pobraniu, Twoje klucze AI, jeśli je dodasz, zaszyfrowane, oraz `logs`: własna lista błędów aplikacji) oraz `~/aGolden/aGoldenMeme/Files` (zapisane memy). Podczas instalacji wybranej aktualizacji: nowy plik `.AppImage` jest pobierany obok uruchamianego i nadpisywany nad nim. |
| **Changes to your system** | Tylko jeśli włączysz *Start when I sign in*: jeden plik w `~/.config/autostart`, usuwany po wyłączeniu. |
| **Administrator rights** | Nigdy nie są wymagane. |

### Android
| | |
|---|---|
| **Odczyt** | Obrazy, które otwierasz, wklejasz lub udostępniasz aplikacji. |
| **Zapis** | `Documents/aGoldenApps/aGoldenMeme` (zapisane memy) oraz własna pamięć prywatna. Tylko przy włączonej Kopii zapasowej: kopie ustawień w wybranym folderze. |
| **Uprawnienia** | Internet; instalowanie własnych aktualizacji (Android o to pyta). |

## Co wysyła przez internet

**Samo z siebie:** nic. Sprawdza aktualizacje tylko wtedy, gdy naciśniesz *Sprawdzaj aktualizacje* (Windows i Linux; lub pociągniesz w dół na Androidzie), lub za każdym razem przy uruchomieniu, jeśli włączysz *Sprawdzaj aktualizacje przy uruchomieniu aplikacji*. Nigdy nie instaluje się sam: naciśniesz Aktualizuj, chyba że włączysz *Instaluj od razu, gdy naciśniesz Sprawdź aktualizacje* (wtedy sprawdzanie, które uruchomisz, instaluje to, co znajdzie).

- **Na Windows,** wbudowany korektor pisowni jest wyłączony, więc przy uruchamianiu aplikacji nie pobiera się słownika ortograficznego.

Wszystko inne dzieje się tylko wtedy, gdy używasz funkcji:

- **Szablony (wyłączone, dopóki ich nie włączysz):** `api.imgflip.com`, `i.imgflip.com`, `imgflip.com`: popularna lista i obrazki z *Pokaż popularne szablony*, oraz powiązane szablony w edytorze z *Pokaż powiązane szablony w edytorze*. Nic z Twoich danych nie jest wysyłane.
- **Wybrana przez Ciebie AI** (Ustawienia → AI/Internet, domyślnie Wyłączone), wyłącznie dla **✨ Zapytaj AI**, „Więcej podobnych” i *Użyj AI dla „Więcej podobnych” i powiązanych szablonów*: to, co wpisałeś, oraz małe kopie obrazków szablonów, z Twoim kluczem. **Claude:** `api.anthropic.com`; **OpenRouter:** `openrouter.ai`; **Inna usługa:** adres, który wpisałeś; **Na tym komputerze (Ollama):** `127.0.0.1:11434`, co nigdy nie opuszcza Twojego komputera. W **Listach** ✨ Stwórz wygląd i ✨ Niespodzianka AI wysyłają opisany wygląd, obecny wygląd listy, liczbę wierszy i długość tekstów; nigdy nazwy, małe teksty ani tytuł.
- **WebDAV / Nextcloud**, tylko jeśli włączyłeś Kopię zapasową z miejscem WebDAV i Internet jest włączony: kopia zapasowa, na adres, który wpisałeś.
- **✂️ Wymaż i wytnij:** za pierwszym razem aplikacja pyta *„To pobierze około 72 MB jednorazowo z huggingface.co. Kontynuować?”*. Dopiero po **Pobierz** pobiera usuwacz tła *briaai/RMBG-1.4* (około 44 MB) i gumkę *MI-GAN* (około 28 MB) z `huggingface.co` (serwowane z jego hosta plików `us.aws.cdn.hf.co`), zachowuje je i nigdy więcej nie pyta. **Anuluj** niczego nie pobiera. Sam silnik AI (ONNX Runtime Web) jest wbudowany w aplikację. Twoje obrazki pozostają na Twoim urządzeniu.
- **🔍 Wyostrz kopię:** tylko gdy to naciśniesz: **Twój obrazek** (kopia do 1400 px) trafia wyłącznie do wyszukiwarek, które zaznaczyłeś w Ustawieniach (Yandex, Google Lens, Bing, TinEye (przez jego adres wyników, `tineye.com/api/v1/result_json/`), SauceNAO, IQDB; początkowo żadna nie jest zaznaczona). Strony i obrazki, które znajdą, są następnie otwierane i pobierane, aby porównać je z Twoim.
- **GIF ze strony internetowej:** gdy wkleisz lub upuścisz GIF skopiowany w przeglądarce albo link do niego, a Internet jest włączony, obraz jest pobierany z adresu tej strony. Nic twojego nie jest wysyłane.
- **Sprawdzanie aktualizacji:** `github.com`: tam, gdzie adres „najnowszej wersji” tego repozytorium wskazuje (czyli najnowsza wersja), oraz zwykły link do pobrania pliku, gdy naciśniesz Aktualizuj. GitHub nie liczy żadnego z nich w ramach godzinowego limitu; jeśli kiedykolwiek wyświetli „za dużo”, aplikacja powie Ci, kiedy spróbować ponownie.

- **Karta i pasek aGoldenHub** (Ustawienia → aGoldenHub): karta pokazuje jedną z innych publicznych aplikacji aGolden, z linkiem do
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Pokaż pasek aGoldenHub na dole aplikacji** (domyślnie wyłączone) dodaje pasek, który przechodzi przez nie. Oba to
  zwykłe linki: nic nie jest ładowane ani wysyłane, dopóki nie klikniesz jednego z nich.

To pełna lista adresów w kodzie. Nie ma konta, reklam, analityki ani serwera logów. Klucz AI, jeśli go dodasz, pozostaje na Twoim urządzeniu i jest wysyłany wyłącznie do AI, do którego należy.

## Okna wyskakujące i okna poleceń

Każde pytanie i komunikat to własne okno wyskakujące aplikacji, w jej własnym stylu. Okno poleceń pojawia się tylko w dwóch przypadkach, a okno wyskakujące w aplikacji najpierw o tym informuje, podając, co ono robi: podczas instalowania aktualizacji (**Aktualizuj do v…**, **Wymuś aktualizację** lub **Zainstaluj od razu, gdy naciśnięsz Sprawdź aktualizacje**: własny wiersz poleceń systemu Windows czeka na zamknięcie aplikacji, zastępuje starą wersję .exe nową, ponownie otwiera aplikację i zamyka się) oraz dla **Resetuj aplikację** / **Odinstaluj** w strefie zagrożenia (zadanie kończy się, gdy aplikacja zostanie zamknięta).

**Wymuś zamknięcie** (oferowane, gdy otwierasz drugi egzemplarz, podczas gdy jeden jest już otwarty): jeśli otwarty egzemplarz działa jako administrator, a Windows odmawia jego zamknięcia, okno wyskakujące o tym informuje i najpierw pyta. Dopiero po naciśnięciu **Tak** aplikacja uruchamia Windows PowerShell raz, bez okna, aby poprosić Windows o uprawnienia administratora (Windows wyświetla własne pytanie) i zamknąć ten egzemplarz; nic innego nie jest uruchamiane. **Nie** pozostawia wszystko bez zmian.

Pytanie **Wyjść …?** (wyświetlane, gdy **Pytaj przed wyjściem** jest włączone) ma pole **Nie pytaj ponownie**: zaznaczenie go i naciśnięcie **Wyjdź** wyłącza **Pytaj przed wyjściem**, a Ustawienia włączają je ponownie. Żadne inne okno wyskakujące nie ma takiego pola; strefa zagrożenia oraz wszystko, co przenosi lub usuwa pliki, pyta za każdym razem.

## Sprawdź to samodzielnie

- **Kod:** wszystko, co uruchamia aplikacja, znajduje się w tym repozytorium (`desktop/` i `web/` dla Windows i Linux, `android/` dla Androida).
- **Budowane przez GitHub:** każda wersja jest tworzona przez GitHub Actions z tego kodu ([`.github/workflows/build.yml`](.github/workflows/build.yml)), na własnych maszynach GitHub; nic nie jest przesyłane ręcznie. Każda wersja podaje nazwę commita i zawiera link do dokładnego buildu.
- **Podpisane poświadczenia:** GitHub podpisuje rekord, który build utworzył każdy plik. Za pomocą [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenMeme.exe -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.apk -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.AppImage -R SirGoldenTaco/agoldenmeme-public
  ```

- **SHA-256 and VirusTotal:** każda wersja zawiera listę sum kontrolnych SHA-256 dla każdego pliku oraz link do skanu VirusTotal (ok. 70 silników antywirusowych).
- **Brak serwera logów:** aplikacja nie posiada adresu, na który wysyłałaby logi lub raporty.
- **Klucz podpisu Android** należy wyłącznie do publicznych edycji aGolden; jego certyfikat nie wskazuje żadnej osoby (`CN=aGolden public edition`).
- **Zbuduj sam:** forkuj repozytorium i uruchom workflow *Build apps*, lub na swoim komputerze:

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

## Usuwanie

> ⚠️ **Reset the app** i **Uninstall** nie można cofnąć: usuwają one Twoje szkice, **Moje memy**, **Moje szablony**, ulubione, pobrane modele AI oraz ich ustawienia, wraz z Twoimi kluczami AI i dziennikiem błędów. **Pliki, które zapisałeś, pozostają**, chyba że zaznaczysz pole wyboru poniżej, tak samo jak kopie z Backup (`Backups` oraz miejsca, które wybrałeś): usuń je samodzielnie, jeśli chcesz, by zniknęły.

**Z aplikacji:** Ustawienia → **Danger zone** (ciemnoczerwona, zwinięta, dopóki jej nie rozwiniesz). Naciśnij przycisk 3 razy, a następnie aplikacja
zapyta jeszcze raz i pokaże dokładnie, co zostanie usunięte, a co pozostanie; nic się nie stanie, dopóki nie powiesz Tak.

- **Reset the app** opróżnia folder `Settings` i otwiera go ponownie.
- **Uninstall** usuwa foldery `Settings` i `bin`, skróty oraz uruchamianie przy starcie systemu (Linux: przy logowaniu), a następnie informuje Cię,
  gdzie znajduje się plik .exe (jest on usuwany tylko wtedy, gdy znajduje się w folderze aplikacji; w przeciwnym razie usuń go samodzielnie).
  **Zapisane memy pozostają**, chyba że zaznaczysz **Also delete my saved files (N files, X MB)** (domyślnie niezaznaczone). Folder, który
  wybrałeś samodzielnie, zawsze pozostaje. Folder aplikacji jest usuwany tylko wtedy, gdy nie ma w nim niczego innego.

**Ręcznie:**

**Windows:** Zamknij aplikację (także z zasobnika systemowego) i usuń `aGoldenMeme.exe`, gdziekolwiek go umieściłeś, a następnie `C:\Users\<you>\aGolden\aGoldenMeme`
(jego folder `Files` zawiera to, co zapisałeś: zachowaj go, jeśli chcesz). Jeśli włączyłeś *Start with Windows*, najpierw go wyłącz.

**Linux:** Zamknij aplikację (także z zasobnika systemowego) i usuń `aGoldenMeme.AppImage`, a następnie `~/aGolden/aGoldenMeme`. Jeśli włączyłeś *Start when I sign in*,
najpierw go wyłącz (lub usuń jego plik w `~/.config/autostart`). Klucz przechowywany w systemowym sejfie kluczy pozostanie tam, dopóki nie usuniesz
go za pomocą aplikacji do sejfów kluczy Twojego pulpitu.

**Android:** Ustawienia → Danger zone → **Uninstall** (z tym samym polem wyboru: gdy jest zaznaczone, Twoje zapisane pliki w
`Documents/aGoldenApps/aGoldenMeme` zostaną natychmiast usunięte, nawet jeśli następnie anulujesz własne odinstalowanie Androida), lub odinstaluj ją
jak każdą inną aplikację (przytrzymaj jej ikonę → Uninstall): jej ustawienia i klucze zostaną usunięte razem z nią; pliki, które zapisałeś w
`Documents/aGoldenApps/aGoldenMeme`, pozostaną.

## Uwagi

- Windows 10 / 11 (64-bit), Linux (64-bit) oraz Android 10 lub nowszy.
- Popularne szablony to zdjęcia innych osób, wyświetlane z imgflip.com; szanuj ich prawa przy udostępnianiu.
- Czcionki w `web/fonts` to otwarte czcionki (SIL Open Font License, patrz `web/fonts/LICENSES.txt`).
- Silnik AI w `web/ort` to ONNX Runtime Web (licencja MIT, patrz [ONNXRUNTIME-LICENSE.txt](ONNXRUNTIME-LICENSE.txt)).
- Projekt hobbystyczny, dostarczany „jaki jest”, bez gwarancji.
- Znalazłeś błąd? [Otwórz zgłoszenie](../../issues/new/choose) (nie umieszczaj w nim danych osobowych). Problem bezpieczeństwa? Patrz [SECURITY.md](.github/SECURITY.md). W aplikacji: **Ustawienia → Zaproponuj pomysł lub zgłoś błąd** (otwiera tę stronę; sama aplikacja niczego nie wysyła).

## Co się zmieniło

Zobacz [CHANGELOG.md](CHANGELOG.md). Każde wydanie zawiera również listę plików zmienionych od poprzedniego wydania, wraz z linkiem do porównania wiersz po wierszu.

## Licencja

[MIT](LICENSE).

## O aplikacji

Tworzy memy na systemach Windows, Linux i Android, w stylu generatora imgflip: szablony, tekst, obrazy, rysowanie. Bez konta, bez śledzenia.
