<!-- source-sha256: b27367153dd1f5dca47d83ebcba23bef2948785e5b0d5a867fd521d37c8d4fdc -->
> Ta strona została przetłumaczona maszynowo i może zawierać błędy. Wersją odniesienia jest strona po angielsku: [README.md](README.md).

# aGoldenMeme

Tworzy memy na Windows, Linux i Android, w stylu generatora imgflip.

Darmowy i otwarty kod źródłowy. Pliki do pobrania są budowane z kodu w tym repozytorium przez GitHub, możesz to sprawdzić sam (zobacz [Sprawdź to sam](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 języków: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 i 繁體中文. Wszystkie poza angielskim zostały przetłumaczone za pomocą lokalnego modelu AI, a następnie sprawdzone: kilka linii może pozostać w języku angielskim lub brzmieć nieco sztywno. Poprawki mile widziane (utwórz zgłoszenie).

Aplikacja otwiera się w języku urządzenia, jeśli go posiada, w przeciwnym razie w języku angielskim. **Ustawienia → Język** pozwala zmienić go w dowolnym momencie: menu, które można zwinąć, z polem wyszukiwania, gdzie każdy język jest zapisany własną nazwą. Każdy tekst znajduje się w samej aplikacji (`web/lang/`): nic nie jest tłumaczone online i nic nie jest pobierane.

## Specjalne podziękowania

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): mózg, testy i pomysły
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): mózg, testy i pomysły
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): mózg, testy i pomysły
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): mózg, testy i pomysły

## Podgląd

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-editor-dark.png"><img src="docs/screenshots/meme-editor-dark.png" width="420" alt="The editor"></a><br><b>Edytor</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-editor-light.png"><img src="docs/screenshots/meme-editor-light.png" width="420" alt="Light theme"></a><br><b>Tryb jasny</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-settings-dark.png"><img src="docs/screenshots/meme-settings-dark.png" width="420" alt="Settings (every option)"></a><br><b>Ustawienia (wszystkie opcje)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-phone-amoled.png"><img src="docs/screenshots/meme-phone-amoled.png" width="220" alt="On Android (AMOLED)"></a><br><b>Na Androidzie (AMOLED)</b></td></tr>
</table>

<sub>Zrzuty ekranu przedstawiają interfejs aplikacji stworzony z tego kodu (mała etykieta *Web* / *Android* obok nazwy wskazuje tryb podglądu, w którym zostały wykonane). Zamiast popularnego szablonu wyświetlane jest puste płótno, ponieważ te obrazy należą do innych osób.</sub>

## Pierwsze uruchomienie

Za pierwszym uruchomieniem (i raz po aktualizacji) krótki **Start setup** przeprowadzi Cię przez każde ustawienie, po jednym ekranie na raz. Nic się nie zmieni, chyba że sam to zmienisz; **Pomiń start setup** pozostawi wszystko bez zmian, a Ustawienia → Start setup → **Uruchom start setup ponownie** wyświetli go ponownie. **Zapytaj przed zamknięciem** (Ustawienia, wyłączone) spowoduje, że X i Zamknij najpierw poproszą o potwierdzenie.

## Co to robi

- **Zacznij od czegokolwiek:** popularny szablon (lub 🎲 Losowy; popularne szablony pochodzą z imgflip.com i są wyłączone, dopóki nie włączysz *Pokaż popularne szablony*), własne zdjęcie, wklejone lub udostępnione zdjęcie, puste płótno (kwadratowe, szerokie, wysokie lub w formacie story, białe lub czarne) lub **Kolaż**. Zachowaj każde zdjęcie jako jeden z **Moich szablonów**; ★ ulubione.
- **Znajdź szablony:** wyszukaj po nazwie lub opisz mema i **✨ Zapytaj Claude** (opcjonalnie, z własnym kluczem API Claude).
- **AI pozostaje niewidoczne, dopóki go nie chcesz.** Ustawienia → **Pokaż funkcje AI** jest domyślnie wyłączone: dopóki go nie włączysz, nigdzie w aplikacji nie pojawia się nic o AI, każde ustawienie AI jest wyłączone i nic nigdy nie jest wysyłane do AI.
- **Pola tekstowe:** przeciągnij, aby przenieść, przeciągnij róg lub bok, aby zmienić rozmiar, okrągły uchwyt, aby obrócić; tekst zmniejsza się, aby pasował. Dla każdego pola: czcionka, kolor, obrys, WIELKIE LITERY, cień, wyrównanie, przezroczystość.
- **Więcej narzędzi:** **+ Obraz**, **Rysuj**, **Odstęp** (pusty pasek wokół obrazu), **Obróć** i odbij lustrzanie, cofaj / powtarzaj, zoom.
- **✂️ Usuń & wytnij:** usuń tło lub wymaż elementy, korzystając z dwóch małych modeli AI, które działają **na Twoim urządzeniu**. Za pierwszym razem aplikacja pyta przed pobraniem ich (patrz *Co wysyła*); **Anuluj** nie pobiera nic.
- **🔍 Wyraźniejsza kopia:** znajduje największą, najostrzejszą kopię Twojego zdjęcia w sieci, za pomocą wyszukiwarek obrazów odwrotnych, które wybierzesz. Żadna nie jest zaznaczona, dopóki jej nie wybierzesz (patrz *Co wysyła*). Jeśli wyszukiwarka odrzuca wyszukiwanie, wymaga sprawdzenia robotem lub jest niedostępna, aplikacja to informuje (np. *"TinEye odrzucił wyszukiwanie (błąd 405)"*), nigdy nie "nic nie znaleziono".
- **Wyjście:** **⧉ Nowa wersja**, **Zapisz** (PNG lub JPG), **Kopiuj** (Windows i Linux), **Udostępnij** (Android).
- **Szkice:** każdy zmiany są zapisywane, więc niedokończony mem wraca po zamknięciu. Zapisane memy pozostają w **Moje memy**, gotowe do ponownej edycji.
- **Aktualizacje:** *Sprawdź aktualizacje* (Android: przeciągnij w dół); instalowane tylko po naciśnięciu Aktualizuj. *Sprawdzaj aktualizacje przy uruchomieniu aplikacji* jest opcjonalne. *Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje* (Ustawienia → Aktualizacje, wyłączone) instaluje wersję, którą sprawdzanie, które rozpocząłeś, znajduje.
- **Twój wygląd:** Jasny, Ciemny i AMOLED motywy, rozmiar tekstu, opcje tacy systemowej i *Uruchom z Windowsem* (Linux: *Uruchom przy logowaniu*), wszystkie wyłączone. Na Linuksie ikona na tacy systemowej wymaga obsługi AppIndicator (na GNOME, rozszerzenie).

**Na początek.** Wszystkie przełączniki w Ustawieniach są domyślnie wyłączone przy pierwszym uruchomieniu aplikacji, a aplikacja nie łączy się z Internetem, dopóki nie naciśniesz czegokolwiek. Motyw domyślnie podąża za ustawieniami jasnego/ciemnego trybu Twojego urządzenia, dopóki nie wybierzesz własnego.
Style pól tekstowych (WIELKIE LITERY, obrys, cień), zapisywanie jako JPG, ostrzejsze małe memy i sugestie szablonów również są domyślnie włączone.

## Pobierz i uruchom

### Windows 10 / 11 (64-bit)
1. Pobierz **`aGoldenMeme.exe`** z [najnowszej wersji](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Uruchom go. Nic nie trzeba instalować.
3. Plik nie jest podpisany cyfrowo (to kosztuje pieniądze co roku), więc Windows może wyświetlić komunikat *"Windows chroni twój komputer"*: kliknij **Więcej informacji → Uruchom mimo wszystko**. Aby upewnić się, że plik został rzeczywiście zbudowany z tego kodu, zobacz [Sprawdź samodzielnie](#checking-it-yourself).

### Linux (64-bit)
1. Pobierz **`aGoldenMeme.AppImage`** z [najnowszej wersji](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Uczyń go wykonywalnym: prawy przycisk myszy → Właściwości → *Zezwól na uruchamianie pliku jako programu*, lub `chmod +x aGoldenMeme.AppImage`.
3. Otwórz go. Nic nie trzeba instalować, nie są wymagane uprawnienia administratora. Jeśli się nie otwiera, uruchom go z terminala, aby zobaczyć przyczynę; niektóre systemy wymagają FUSE 2 dla AppImages (Ubuntu 24.04 lub nowsze: `sudo apt install libfuse2t64`).

### Android 10 lub nowszy
1. Pobierz plik **`aGoldenMeme.apk`** z [najnowszej wersji](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) na swój telefon.
2. Otwórz go i pozwól przeglądarce zainstalować aplikacje, gdy Android o to zapyta.
3. Zainstaluj. Aktualizacje pochodzą tylko z tego repozytorium.

Lub zainstaluj go z [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), który instaluje i aktualizuje każdą aplikację aGolden.

Plik .exe i AppImage uruchamiają się z dowolnego folderu, w którym je umieścisz, i możesz je przenosić w dowolnym momencie: aplikacja przechowuje dane w
swoim własnym folderze (zobacz [Gdzie przechowuje dane](#where-it-keeps-things)), nigdy obok niego.

## Gdzie przechowuje dane

- **Windows:** wszystko, co aplikacja przechowuje, znajduje się w jednym folderze w Twoim koncie Windows, `C:\Users\<you>\aGolden\aGoldenMeme`:
  `Settings` (szkice, Moje memy, Moje szablony, ulubione, jej ustawienia, modele AI po pobraniu, Twój klucz Claude, jeśli go dodasz), `Files` (Twoje zapisane memy, chyba że wybierzesz inny folder) i, jeśli aplikacja potrzebuje programu pomocniczego, `bin` (sprawdzany pod kątem jego
  SHA-256 przed każdym uruchomieniem; nic nie jest uruchamiane z folderu tymczasowego). Tylko Twoje konto może go otworzyć, więc każde konto
  na współdzielonym komputerze ma swój własny.
- **Linux:** to samo, w `~/aGolden/aGoldenMeme`.
- **Android:** ustawienia i klucze pozostają w aplikacji; zapisane pliki trafiają do `Documents/aGoldenApps/aGoldenMeme` (starsze foldery są tam przenoszone raz; plik, którego Android nie pozwoli przenieść, pozostaje w miejscu).
- **Plik .exe (lub AppImage) może znajdować się w dowolnym folderze** i możesz go przenieść w dowolnym momencie: nic od tego nie zależy. Nigdy
  nie przesuwa się samodzielnie.
- **Przechodząc z wcześniejszej wersji:** jej ustawienia są przenoszone tutaj raz z `%APPDATA%\aGoldenMeme` (Linux `~/.config/aGoldenMeme`);
  stary folder jest usuwany dopiero po sprawdzeniu kopiowania. Folder z plikami, którego używała wcześniejsza wersja i który nadal zawiera
  pliki, pozostaje używany (nic nie przesuwa się samodzielnie).
- **Klucze (Twój klucz API Claude) są przechowywane w postaci zaszyfrowanej:** w systemie Windows za pomocą wbudowanej ochrony konta Windows (DPAPI), w systemie Linux w
  systemowym keyringu (bez keyringu: tylko podczas działania aplikacji, więc wpisujesz go ponownie następnym razem), na Androidzie w Android Keystore.
  Klucz przechowywany w postaci jawnej w starszej wersji jest szyfrowany za pierwszym razem, gdy jest odczytywany.

**Ustawienia → Zapisywanie → Zmień…** wybiera inny folder; **Użyj domyślnego** wraca do poprzedniego. Po zmianie aplikacja pyta, czy przenieść już zapisane dane: nic nie jest przenoszone z folderu, który wybrałeś (tylko z jej własnego folderu Files); wszystko inne w tym folderze pozostaje, a jeśli nie ma tam nic jej własnego, nic nie jest pytane. Ustawienia → **Folder aplikacji** → **Otwórz** pokazuje, gdzie znajduje się sama aplikacja.

## Co modyfikuje na Twoim komputerze

### Windows
| | |
|---|---|
| **Odwiedzane** | Obrazy, które otwierasz, wklejasz lub przeciągasz. |
| **Notatki z aGoldenHub** | Podczas działania aplikacji, około dwa razy na sekundę szuka w swoim folderze `Settings` dwóch małych plików notatek: `quit.txt`, pozostawianego przez [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) przed aktualizacją, odinstalowaniem lub zamknięciem aplikacji, lub przez drugą kopię tej aplikacji, gdy wybierzesz **Wymuś zamknięcie** (otwarta kopia wtedy zamyka się normalnie), oraz `raise.txt`, pozostawianego przez aGoldenHub, gdy klikniesz aplikację tam, gdy jest już otwarta (przechodzi na wierzch). Aplikacja usuwa notatkę i nic z niej nie odczytuje; usuwa również pozostałą przy starcie. Nic nie jest wysyłane online. |
| **Zapisywane** | `C:\Users\<you>\aGolden\aGoldenMeme\Files` (zapisane memy) i `C:\Users\<you>\aGolden\aGoldenMeme\Settings` (szkice, Moje memy, Moje szablony, ulubione, ustawienia, modele AI po pobraniu, twój klucz Claude, jeśli go dodasz, zaszyfrowane). |
| **Zmiany w Windows** | Tylko jeśli włączysz *Uruchom z Windowsem*: jeden wpis na liście uruchamiania użytkownika (Menedżer zadań → Aplikacje uruchamiane przy starcie), usuwany po wyłączeniu. |
| **Uprawnienia administratora** | Nigdy nie są wymagane. |

### Linux
| | |
|---|---|
| **Odczytuje** | Obrazy, które otwierasz, wklejasz lub przeciągasz. |
| **Zapisuje** | `~/aGolden/aGoldenMeme/Settings` (szkice, Moje memy, Moje szablony, ulubione, ustawienia, pobrane modele AI, Twój klucz Claude jeśli go dodasz, zaszyfrowane) oraz `~/aGolden/aGoldenMeme/Files` (zapisane memy). Podczas wybranej aktualizacji: nowy plik `.AppImage` jest pobierany obok uruchomionego i go nadpisuje. |
| **Zmiany w systemie** | Tylko jeśli włączysz *Uruchom przy logowaniu*: jeden plik w `~/.config/autostart`, usuwany po wyłączeniu. |
| **Uprawnienia administratora** | Nigdy nie wymagane. |

### Android
| | |
|---|---|
| **Odczytuje** | Zdjęcia, które otwierasz, wklejasz lub udostępniasz aplikacji. |
| **Zapisuje** | `Documents/aGoldenApps/aGoldenMeme` (zapisane memy) oraz własne prywatne miejsce przechowywania. |
| **Uprawnienia** | Internet; instalacja własnych aktualizacji (Android pyta). |

## Co wysyła przez internet

**Samo w sobie:** nic. Sprawdza aktualizacje tylko wtedy, gdy naciśniesz *Sprawdź aktualizacje* (Windows i Linux; lub przeciągniesz w dół na Androidzie) lub za każdym razem, gdy się otworzy, jeśli włączysz *Sprawdź aktualizacje przy uruchomieniu aplikacji*. Nigdy nie instaluje się samodzielnie: naciskasz Aktualizuj, chyba że włączysz *Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje* (wtedy sprawdzenie, które uruchomisz, zainstaluje to, co znajdzie).

- **Na Windows,** wbudowana korekta pisowni jest wyłączona, więc żaden słownik nie jest pobierany podczas uruchamiania aplikacji.

Wszystko inne dzieje się tylko wtedy, gdy korzystasz z funkcji:

- **Szablony (wyłączone, dopóki ich nie włączysz):** `api.imgflip.com`, `i.imgflip.com`, `imgflip.com`: popularna lista i obrazy z *Pokaż popularne szablony* oraz powiązane szablony w edytorze z *Pokaż powiązane szablony w edytorze*. Nic twojego nie jest wysyłane.
- **✨ Zapytaj Claude, "Bardziej podobne" (opcjonalne, domyślnie wyłączone):** to, co wpisałeś i małe kopie obrazów szablonów do `api.anthropic.com`, z twoim własnym kluczem API Claude.
- **✂️ Usuń i wytnij:** za pierwszym razem aplikacja pyta *"Pobieranie około 72 MB z huggingface.co. Kontynuować?"*. Dopiero po naciśnięciu **Pobierz** pobiera usuwacz tła *briaai/RMBG-1.4* (około 44 MB) i gumkę *MI-GAN* (około 28 MB) z `huggingface.co` (obsługiwane z jego hosta plików `us.aws.cdn.hf.co`), przechowuje je i nigdy więcej o to nie pyta. **Anuluj** nic nie pobiera. Silnik AI (ONNX Runtime Web) jest wbudowany w aplikację. Twoje obrazy pozostają na twoim urządzeniu.
- **🔍 Wyostrz kopię:** tylko wtedy, gdy naciśniesz: **twój obraz** (kopia do 1400 pikseli) trafia tylko do wyszukiwarek, które zaznaczyłeś w Ustawieniach (Yandex, Google Lens, Bing, TinEye (przez adres jego wyników, `tineye.com/api/v1/result_json/`), SauceNAO, IQDB; żadna nie jest zaznaczona na początku). Następnie otwierane są strony i obrazy, które znajdują, aby porównać je z twoim.
- **Sprawdzanie aktualizacji:** `github.com`: gdzie wskazuje adres „najnowszego wydania” tego repozytorium (czyli najnowsza wersja) oraz bezpośredni link do pobrania pliku po naciśnięciu Aktualizuj. GitHub nie liczy żadnego z nich do swojego limitu godzinowego; jeśli kiedykolwiek wyświetli się „za dużo”, aplikacja poinformuje cię, kiedy spróbować ponownie.

- **Karta i pasek aGoldenHub** (Ustawienia → aGoldenHub): karta wyświetla jedną z innych publicznych aplikacji aGolden, z linkiem do
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Pokaż pasek aGoldenHub na dole aplikacji** (domyślnie wyłączony) dodaje pasek, który przechodzi przez nie. Obydwa to
  zwykłe linki: nic nie jest ładowane ani wysyłane, dopóki nie klikniesz jednego.

To kompletna lista adresów w kodzie. Nie ma konta, reklam, analityki ani serwera logów. Klucz API Claude, jeśli go dodasz, pozostaje na Twoim urządzeniu i trafia tylko do `api.anthropic.com` (każda odpowiedź kosztuje kilka centów na Twoim koncie w konsoli Claude). 🚀

## Okna wyskakujące i okna poleceń

Każde pytanie i wiadomość to własne okno wyskakujące aplikacji, o jej własnym wyglądzie. Okno poleceń pojawia się tylko w dwóch przypadkach, a okno wyskakujące w aplikacji informuje o tym wcześniej, co robi: podczas instalacji aktualizacji (**Aktualizuj do v…**, **Wymuś aktualizację** lub **Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje**: własne okno poleceń Windows czeka na zamknięcie aplikacji, umieszcza nową wersję w miejscu starego .exe, otwiera aplikację ponownie i zamyka się), oraz dla **Zresetuj aplikację** / **Odinstaluj** w Strefie Zagrożenia (kończy zadanie po zamknięciu aplikacji).

**Wymuś zamknięcie** (oferowane po otwarciu drugiej kopii, gdy jedna już działa): jeśli otwarta kopia działa jako administrator i Windows odmawia jej zamknięcia, pojawia się okno wyskakujące z informacją i prośbą o potwierdzenie. Dopiero po naciśnięciu **Tak** aplikacja uruchamia Windows PowerShell raz, bez okna, aby poprosić Windows o uprawnienia administratora (Windows wyświetla własne pytanie) i zamknąć tę kopię; nic innego nie jest uruchamiane. **Nie** pozostawia wszystko bez zmian.

Pytanie **Czy na pewno zamknąć…?** (wyświetlane, gdy włączona jest opcja **Zapytaj przed zamknięciem**) ma pole wyboru **Nie pytaj ponownie**: zaznaczenie go i naciśnięcie **Zamknij** wyłącza opcję **Zapytaj przed zamknięciem**, a Ustawienia pozwalają ją ponownie włączyć. Żadne inne okno wyskakujące nie ma takiego pola wyboru; Strefa Zagrożenia i wszystko, co przenosi lub usuwa pliki, pyta za każdym razem.

## Sprawdzenie samodzielnie

- **Kod:** wszystko, co uruchamia aplikacja, znajduje się w tym repozytorium (`desktop/` i `web/` dla Windows i Linux, `android/` dla Androida).
- **Zbudowane przez GitHub:** każda wersja jest tworzona przez GitHub Actions z tego kodu ([`.github/workflows/build.yml`](.github/workflows/build.yml)), na maszynach samego GitHuba; nic nie jest przesyłane ręcznie. Każda wersja podaje nazwę commita i linkuje do dokładnego procesu budowania.
- **Podpisane potwierdzenia:** GitHub podpisuje rekord, który plik został zbudowany z którego procesu. Za pomocą [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenMeme.exe -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.apk -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.AppImage -R SirGoldenTaco/agoldenmeme-public
  ```

- **SHA-256 i VirusTotal:** każda wersja zawiera sumę SHA-256 każdego pliku oraz link do skanu VirusTotal (około 70 silników antywirusowych).
- **Brak serwera logów:** aplikacja nie posiada adresu do wysyłania logów ani raportów.
- **Klucz podpisu Android** należy wyłącznie do publicznych edycji aGolden; nazwa jego certyfikatu nie zawiera imienia osoby (`CN=aGolden public edition`).
- **Skompiluj samodzielnie:** rozwidl repozytorium i uruchom workflow *Build apps*, lub na swoim komputerze:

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

> ⚠️ **Zresetuj aplikację** i **Odinstaluj** są nieodwracalne: usuwają twoje szkice, **Moje memy**, **Moje szablony**, ulubione, pobrane modele AI i jej ustawienia, wraz z twoim kluczem Claude. **Pliki, które zapisałeś, pozostają** chyba że zaznaczysz pole poniżej.

**Z poziomu aplikacji:** Ustawienia → **Strefa zagrożenia** (ciemnoczerwona, zwinięta, dopóki jej nie otworzysz). Naciśnij przycisk 3 razy, a następnie aplikacja
zapyta jeszcze raz i pokaże dokładnie, co zostanie usunięte, a co pozostanie; nic się nie stanie, dopóki nie powiesz Tak.

- **Zresetuj aplikację** opróżnia jej folder `Settings` i otwiera go ponownie.
- **Odinstaluj** usuwa jej foldery `Settings` i `bin`, skróty i uruchamianie wraz z Windows (Linux: przy logowaniu), a następnie informuje
  cię, gdzie znajduje się .exe (zostanie usunięty tylko wtedy, gdy znajduje się w folderze aplikacji; w przeciwnym razie usuń go samodzielnie).
  **Memy, które zapisałeś, pozostają**, chyba że zaznaczysz **Usuń również moje zapisane pliki (N plików, X MB)** (domyślnie odznaczone). Folder, który
  wybrałeś samodzielnie, zawsze pozostaje. Folder aplikacji zostanie usunięty tylko wtedy, gdy nic w nim nie zostanie.

**Ręcznie:**

**Windows:** Zamknij ją (również z zasobnika systemowego) i usuń `aGoldenMeme.exe` gdziekolwiek go umieściłeś, a następnie `C:\Users\<you>\aGolden\aGoldenMeme`
(jej folder `Files` zawiera to, co zapisałeś: zachowaj go, jeśli chcesz). Jeśli włączyłeś *Uruchom z Windows*, wyłącz go najpierw.

**Linux:** Zamknij ją (również z zasobnika systemowego) i usuń `aGoldenMeme.AppImage`, a następnie `~/aGolden/aGoldenMeme`. Jeśli włączyłeś *Uruchamiaj przy logowaniu*,
wyłącz go najpierw (lub usuń jego plik w `~/.config/autostart`). Klucz przechowywany w systemowym keyringu pozostanie tam, dopóki nie usuniesz
go za pomocą aplikacji keyringu twojego pulpitu.

**Android:** Ustawienia → Strefa zagrożenia → **Odinstaluj** (z tym samym polem: po zaznaczeniu twoje zapisane pliki w
`Documents/aGoldenApps/aGoldenMeme` zostaną usunięte od razu, nawet jeśli następnie anulujesz odinstalowanie Androida), lub odinstaluj ją
jak każdą inną aplikację (długie naciśnięcie ikony → Odinstaluj): jej ustawienia i klucze zostaną z nią usunięte; pliki, które zapisałeś w
`Documents/aGoldenApps/aGoldenMeme` pozostaną.

## Uwagi

- Windows 10 / 11 (64-bit), Linux (64-bit) i Android 10 lub nowszy.
- Popularne szablony to zdjęcia innych osób, wyświetlane z imgflip.com; szanuj ich prawa podczas udostępniania.
- Czcionki w `web/fonts` są otwartymi czcionkami (licencja SIL Open Font, zobacz `web/fonts/LICENSES.txt`).
- Silnik AI w `web/ort` to ONNX Runtime Web (licencja MIT, zobacz [ONNXRUNTIME-LICENSE.txt](ONNXRUNTIME-LICENSE.txt)).
- Projekt hobbystyczny, dostarczany w takim stanie, w jakim jest, bez gwarancji.
- Znalazłeś błąd? [Zgłoś problem](../../issues/new/choose) (nie podawaj w nim danych osobowych). Problem z bezpieczeństwem? Zobacz [SECURITY.md](.github/SECURITY.md).

## Co się zmieniło

Zobacz [CHANGELOG.md](CHANGELOG.md). Każda wersja zawiera również listę plików zmienionych od poprzedniej, z linkiem do porównania linia po linii.

## Licence

[MIT](LICENSE).

## About

Tworzy memy na Windows, Linux i Android, w stylu generatora imgflip: szablony, tekst, zdjęcia, rysowanie. Bez konta, bez śledzenia. 🖼️
