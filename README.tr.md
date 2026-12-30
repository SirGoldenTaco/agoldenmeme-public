<!-- source-sha256: c1add89e77b8ad08a844bc9ac0256113990db242ca3660656a09ca005f8ba61f -->
> Bu sayfa makine çevirisidir ve hatalar içerebilir. Esas alınan sayfa İngilizce olandır: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenMeme" width="100%"></p>

# aGoldenMeme

Windows, Linux ve Android'de, imgflip'in oluşturucusunun tarzında meme oluşturur.

Serbest ve açık kaynak. İndirmeler, bu depodaki kodlardan GitHub tarafından derlenir ve bunu kendiniz kontrol edebilirsiniz (bkz. [Kendiniz kontrol edin](#checking-it-yourself)).

## Diller

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 dil: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 ve 繁體中文. İngilizce dışındaki tüm diller yerel bir yapay zeka modeliyle çevrilmiş ve ardından
kontrol edilmiştir: birkaç satır İngilizce kalabilir veya biraz sert okunabilir. Düzeltmeler memnuniyetle karşılanır (bir sorun açın).

Uygulama, cihazınızın diline sahipse o dilde, yoksa İngilizce olarak açılır. **Ayarlar → Dil** bunu her zaman değiştirir: katlanabilir bir menü, bir arama kutusu ve her dil kendi adıyla yazılmış. Tüm metinler uygulamanın kendisinde (`web/lang/`): çevrimiçi olarak hiçbir şey çevrilmez ve hiçbir şey indirilmez.

## Özel teşekkürler

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): insan beyni, test ve fikirler
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): insan beyni, test ve fikirler
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): insan beyni, test ve fikirler
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): insan beyni, test ve fikirler

## Önizleme

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-editor-dark.png"><img src="docs/screenshots/meme-editor-dark.png" width="420" alt="Düzenleyici"></a><br><b>Düzenleyici</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-editor-light.png"><img src="docs/screenshots/meme-editor-light.png" width="420" alt="Açık tema"></a><br><b>Açık tema</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-settings-dark.png"><img src="docs/screenshots/meme-settings-dark.png" width="420" alt="Ayarlar (her seçenek)"></a><br><b>Ayarlar (her seçenek)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-phone-amoled.png"><img src="docs/screenshots/meme-phone-amoled.png" width="220" alt="Android'da (AMOLED)"></a><br><b>Android'da (AMOLED)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-gif-dark.png"><img src="docs/screenshots/meme-gif-dark.png" width="420" alt="Hareketli meme'ler (GIF)"></a><br><b>Hareketli meme'ler (GIF)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-lists-dark.png"><img src="docs/screenshots/meme-lists-dark.png" width="420" alt="Listeler"></a><br><b>Listeler</b></td></tr>
</table>

<sub>Ekran görüntüleri, bu kodla oluşturulan uygulamanın kendi arayüzüdür (adının yanındaki küçük *Web* / *Android* etiketi, görüntülerin alındığı önizleme modudur). Popüler bir şablon yerine boş bir tuval gösterilmiştir, çünkü o görseller başka insanlara aittir.</sub>

## İlk başlatma

İlk kez açtığınızda (ve bir güncellemeden sonra bir kez), kısa bir **Başlangıç kurulumu** her ayarı ele alır: üzerinde ileri geri gidebileceğiniz bir adım yolu, her adımın ayarları büyük kartlar halinde, yaptığınız değişiklikler ve **Geri al**, Geri ve İleri her zaman görünür durumda. Değiştirmedikçe hiçbir şey değişmez; **Başlangıç kurulumunu atla** her şeyi olduğu gibi bırakır ve Ayarlar → Başlangıç kurulumu → **Başlangıç kurulumunu tekrar çalıştır** onu tekrar gösterir. **Çıkıştan önce sor** (Ayarlar, kapalı) X ve Çıkış'a önce sormasını sağlar.

## Ne işe yarar

- **Her şeyden başla:** popüler bir şablon (veya 🎲 Rastgele; popüler şablonlar imgflip.com'dan gelir ve *Popüler şablonları göster* seçeneğini açana kadar kapalıdır), kendi resmin, yapıştırılan veya paylaşılan bir resim, boş bir tuval (kare, geniş, dikey veya hikaye, beyaz veya siyah) veya bir **Kolaj**. Herhangi bir resmi **Şablonlarım** içindeki şablonlardan biri olarak saklayabilirsin; ★ favoriler.
- **Şablonları bul:** isimle ara veya memeyi tanımla ve **✨ AI'dan iste** (isteğe bağlı, Ayarlar → AI/İnternet'te seçtiğin AI ile).
- **AI ve İnternet istemediğin sürece kapalı kalır.** Ayarlar → **AI/İnternet**: **Kim cevap verir ✨** başlangıçta **Kapalı**dır (hiçbir yerde ✨ düğmesi yoktur, hiçbir şey bir AI'a gönderilmez) ve **İnternet** kapalı başlar (kapalıyken, popüler şablonlar, imgflip araması ve ilgili şablonlar, 🔍 Daha net kopya ve silgi ile arka plan kaldırıcısının ilk indirmesi çevrimdışı kalır ve uygulama nedenini belirtir; güncelleme kontrollerinin kendi anahtarları vardır). AI seçenekleri: **Claude** (kendi anahtarın), **OpenRouter** (kendi anahtarın), **Diğer hizmet** (girdiğin bir OpenAI uyumlu adres ve anahtar) veya **Bu PC'de (Ollama)**, burada hiçbir şey bilgisayarından dışarı çıkmaz. Birkaçını işaretle ve her ✨ sorusu hangisinin cevap vereceğini sorar.
- **Metin kutuları:** taşımak için sürükle, yeniden boyutlandırmak için bir köşeyi veya kenarı sürükle, döndürmek için yuvarlak tutamacı kullan; metin sığacak şekilde küçülür. Kutu başına: yazı tipi, renk, kontur, TAM BÜYÜK HARF, gölge, hizalama, şeffaflık.
- **Daha fazla araç:** **+ Resim**, **Çiz**, **Boşluk** (resmin etrafındaki boş şerit), **Döndür** ve ayna, **✂ Kırp** (bir çerçeve sürükle veya Serbest, 1:1, 4:3, 16:9 veya 9:16 seç; **Düz kenarları kes** boş kenarları budar), geri al / yinele, yakınlaştır.
- **Hareketli meme'ler:** bir GIF (hareketli WebP ve PNG de) düzenleyicide hareket etmeye devam eder; ana resim olarak ya da üste eklenmiş olarak. **GIF** içinde oynatma, başlangıç ve bitiş, hız, boyut (**10 MB altında** Discord'a sığar) ve **Sabit resme dönüştür** vardır; bir yazı yalnızca bir bölümde görünebilir. **GIF'i kaydet** dosyayı cihazınızda oluşturur. **Kopyala** onu panoya koyar, sohbete yapıştırmaya hazırdır (Windows; Linux için `wl-clipboard` veya `xclip` gerekir).
- **✂️ Sil & Kes:** arka planı kaldır veya şeyleri sil, **cihazında** çalışan iki küçük açık AI modeliyle. İlk seferinde, uygulama onları indirmeden önce sorar (bkz. *Ne gönderir*); **İptal** hiçbir şey indirmez.
- **🔍 Daha net kopya:** web'deki resmin en büyük, en net kopyasını, seçtiğin tersine görsel arama motorları aracılığıyla bulur. Seçene kadar hiçbir işaretli değil (bkz. *Ne gönderir*). Bir motor aramayı reddederse, robot kontrolü isterse veya ulaşılamıyorsa, uygulama bunu belirtir (örneğin *"TinEye aramayı reddetti (hata 405)"*), asla "hiçbir şey bulunamadı" demez.
- **Listeler:** bir listeyi sohbet için küçük, net bir resme çevirir. Satırları yazın ya da **Yapıştır…**'ı kullanın (her satıra bir ad veya bütün bir gönderi: başlık, ara başlıklar, adlar, küçük metin, sayılar, sıra ve not okunur). Bölümler alt alta veya yan yana durur, her birinin kendi işareti ve rengi vardır. Düzeni (tek satır, iki satır, kartlar, etiketler, yalnızca adlar), 1 ile 4 arası sütunu, yazı tipini, renkleri ve çerçeveyi seçin ya da 100 hazır tasarımdan biri için **🎲 Şaşırt beni**'ye basın (yapay zeka yok, çevrimiçi hiçbir şey yok). **Resmi kopyala**, **Kaydet** veya **Metin olarak kopyala**; **Geri al** silinen bir listeyi de geri getirir, **Bu görünümü sakla** ise bir stili sonraki liste için saklar. Bir yapay zeka seçiliyse **✨ Görünüm oluştur** ve **✨ Yapay zeka sürprizi** sizin için bir tane tasarlar. **+ Satır**, **+ Alt satır** ve **+ Bölüm** listeyi elle kurar, ⋮⋮ her şeyi başka bir yere sürükler ve **Satır uzunluğu** bir satırın ne zaman alta geçeceğini belirler.
- **Çıkış:** **⧉ Yeni sürüm**, **Kaydet** (PNG, JPG veya GIF), **Kopyala** (Windows ve Linux), **Paylaş** (Android).
- **Taslaklar:** her değişiklik saklanır, böylece bitmemiş bir meme kapatıldıktan sonra geri gelir. Kaydedilen memeler **Meme'lerim** içinde kalır (bilgisayarda: büyük önizlemeli bir tablo), tekrar değiştirilmeye hazır. Bir resim önizlemesine basarak daha büyük görmeye bak.
- **Dışarıdan bir resim aç:** aGoldenMeme ile bir resim aç (veya .exe üzerine bırak), uygulama zaten açıkken bile.
- **Bilgisayarda:** şablonlar solda, meme ortada, metin kutuları sağda. Sekmeler üst sıradadır, sağda Ayarlar ve Uygulama açıldığında güncellemeleri kontrol et ile; büyük metinle üst sıra tek sıra kalır (uygulamanın kendi öğeleri önce kısalır, sonra Uygulama açıldığında güncellemeleri kontrol et ve Ayarlar simge olur).
- **Ayarlar:** geniş bir pencerede her grup bir karttır, 2 veya 3 sütunda, üstte tek bir arama ile (yakın eşleşmeleri de bulur) ve altta Güncellemeler ve Tehlike bölgesi boyunca. **Uygulamanın yeri** .exe'yi (AppImage) **Göster** ve **Taşı…** ile gösterir (Windows ile başlat ve kısayollar onu takip eder).
- **Yedekleme (isteğe bağlı, kapalı):** Ayarlar'ın yanındaki kayıt simgesi. Uygulamanın ayarlarının bir kopyası (anahtarların yalnızca şifreyle kilitli bir kopyada) seçtiğin yerlere gider: **bir klasör** (OneDrive, Google Drive veya Dropbox klasörleri de çalışır), **bir USB anahtar** (takıldığında kopyalanır) veya **WebDAV / Nextcloud** (yalnızca İnternet açıkken), her değişiklikte, günde bir kez veya yalnızca bastığında. **Şifreyle kilitle** kopyayı şifreler (AES-256-GCM, anahtar şifrenden scrypt ile); **Karşılaştır** neyin farklı olduğunu gösterir ve bir kopyayı geri getirmek yalnızca uygulamanın kendi ayar adlarını yazar. Android'de: seçtiğiniz bir klasör veya WebDAV / Nextcloud; her kopya uygulamanın içinde de tutulur.
- **Kayıtlar:** uygulama, kendi hatalarının kısa bir listesini yalnızca bu bilgisayarda tutar (`Settings\logs\errors.txt`, en fazla 512 KB, bir eski dosya saklanır; Sıfırla onu boşaltır). Hiçbir şey gönderilmez. **Kayıtlarımı dışa aktar** önce kişisel ayrıntılar çıkarılmış bir kopyayı kaydeder (kullanıcı adın, bu bilgisayarın adı, ana klasörün, e-posta ve internet adresleri, anahtarlar) ve kaydetmeden önce gösterir.
- **Dokunmatik ekranlar:** sekmeleri değiştirmek için sola veya sağa kaydır (Android'de alttaki sekme çubuğu boyunca da).
- **Güncellemeler:** *Uygulama açıldığında güncellemeleri kontrol et* (Android: aşağı çek); yalnızca Güncelle'ye bastığında yüklenir. *Uygulama açıldığında güncellemeleri kontrol et* isteğe bağlıdır. *Uygulama açıldığında güncellemeleri kontrol et'e bastığımda hemen yükle* (Ayarlar → Güncellemeler, kapalı) bir kontrolün bulduğu sürümü yükler.
- **Görünümün:** Açık, Koyu ve AMOLED temaları, metin boyutu, hareket, tepsisi seçenekleri ve *Windows ile başlat* (Linux: *Giriş yaptığımda başlat*), hepsi kapalı. Linux'ta tepsi simgesi AppIndicator desteğine ihtiyaç duyar (GNOME'da, bir eklenti).

**Her şey kapalı başlar.** Ayarlar'daki her anahtar, uygulamayı ilk açtığınızda kapalıdır ve bir şeye basmadığınız sürece uygulama çevrimiçi olmaz. Tema, siz bir seçim yapana kadar cihazınızın açık / koyu ayarını takip eder.
Metin kutusu stilleri (TAM BÜYÜK HARF, kontur, gölge), JPG olarak kaydet, Daha net küçük memler, şablon önerileri ve "Made with" bağlantısı da kapalı başlar. **Ayarlar → AI/İnternet:** **İnternet** kapalı başlar ve **Kim yanıtlıyor ✨** **Kapalı** olarak başlar. **Yedekleme** kapalıdır. Kayıtlar yalnızca bu bilgisayarda tutulur.

## İndir ve çalıştır

### Windows 10 / 11 (64-bit)
1. [En son sürüm](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) adresinden **`aGoldenMeme.exe`** dosyasını indirin.
2. Çalıştırın. Kurulacak bir şey yok.
3. Dosya kod imzalı değildir (bu her yıl para maliyeti gerektirir), bu nedenle Windows *"Windows bilgisayarınızı korudu"* diyebilir: **Daha fazla bilgi → Yine de çalıştır** seçeneğine tıklayın. Dosyanın gerçekten bu koddan derlendiğinden emin olmak için [Kendiniz kontrol edin](#checking-it-yourself) bölümüne bakın.

### Linux (64-bit)
1. [En son sürüm](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) adresinden **`aGoldenMeme.AppImage`** dosyasını indirin.
2. Çalıştırılabilir hale getirin: sağ tıklayın → Özellikler → *Dosyayı program olarak çalıştırmaya izin ver*, veya `chmod +x aGoldenMeme.AppImage` komutunu çalıştırın.
3. Dosyayı açın. Kurulacak bir şey yok, yönetici yetkisi gerekmez. Açmıyorsa, nedenini görmek için terminalden başlatın; bazı sistemlerde AppImage dosyaları için FUSE 2 gereklidir (Ubuntu 24.04 veya daha yeni: `sudo apt install libfuse2t64`).

### Android 10 veya üzeri
1. Telefonunuzda [en son sürüm](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) üzerinden **`aGoldenMeme.apk`** dosyasını indirin.
2. Dosyayı açın ve Android istediğinde tarayıcınızın uygulama kurmasına izin verin.
3. Kurun. Güncellemeler yalnızca bu repodan gelir.

Veya her aGolden uygulamasını kuran ve güncelleyen [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) üzerinden kurun.

.exe ve AppImage, bunları koyduğunuz herhangi bir klasörden çalışır ve istediğiniz zaman taşıyabilirsiniz: uygulamanın sakladığı şeyler kendi klasöründedir (bkz. [Nerede saklar](#where-it-keeps-things)), asla yanında değil.

## Nerede saklar

- **Windows:** uygulamanın sakladığı her şey, kendi Windows hesabınızın tek bir klasöründe bulunur: `C:\Users\<you>\aGolden\aGoldenMeme`:
  `Settings` (taslaklar, Meme'lerim, Şablonlarım, favoriler, ayarları, indirilen yapay zeka modelleri, eklerseniz yapay zeka anahtarlarınız, uygulamanın kendi hata listesini içeren `logs`), `Files` (başka bir klasör seçmediyseniz kaydedilen meme'leriniz) ve uygulama bir yardımcı programa ihtiyaç duyarsa `bin` (her başlatmadan önce SHA-256 ile kontrol edilir; geçici bir klasörden hiçbir şey çalıştırılmaz). Sadece hesabınız açabilir, bu nedenle paylaşılan bir PC'deki her hesabın kendine ait olanı vardır.
- **Linux:** aynı şey, `~/aGolden/aGoldenMeme` içinde.
- **Android:** ayarlar ve anahtarlar uygulamanın içinde kalır; kaydettiğiniz dosyalar `Documents/aGoldenApps/aGoldenMeme` konumuna gider (eski klasörler bir kez oraya taşınır; Android'in taşımasına izin vermediği bir dosya olduğu yerde kalır).
- **.exe (veya AppImage) herhangi bir klasörde durabilir** ve istediğiniz zaman taşıyabilirsiniz: hiçbir şey nerede olduğuyla ilgili değildir. Kendiliğinden asla taşınmaz.
- **Daha önceki bir sürümden geliyorsanız:** ayarları bir kez `%APPDATA%\aGoldenMeme` (Linux `~/.config/aGoldenMeme`) konumundan buraya taşınır;
  eski klasör, kopya kontrol edilmeden sonra kaldırılır. Daha önceki bir sürümün kullandığı ve hâlâ dosyalar içeren bir dosya klasörü kullanılmaya devam eder (hiçbir şey kendiliğinden taşınmaz).
- **Anahtarlar ve şifreler (yapay zeka anahtarlarınız ve WebDAV ile Yedekleme şifreleri) şifreli olarak saklanır:** Windows'ta hesabınız için Windows'un kendi korumasıyla (DPAPI), Linux'ta sistem anahtarlığında (anahtarlık yoksa: sadece uygulama çalışırken, bu yüzden bir sonraki seferde yeniden girmeniz gerekir), Android'de Android Keystore içinde.
  Daha önceki bir sürümün düz metin olarak sakladığı bir anahtar, ilk okunduğunda şifrelenir.

**Ayarlar → Kaydediliyor → Değiştir…** başka bir klasör seçer; **Varsayılanı kullan** geri döner. Değiştirdiğinizde, uygulama zaten kaydedilenlerin taşınmasını isteyip istemediğinizi sorar: seçtiğiniz bir klasörden hiçbir şey taşınmaz (sadece kendi Files klasöründen); o klasördeki diğer her şey kalır ve kendi dosyaları yoksa hiçbir şey sorulmaz. Ayarlar → **Uygulamanın nerede olduğu** uygulamanın kendisinin nerede olduğunu, **Göster** ve **Taşı…** ile birlikte gösterir.

## Bilgisayarınızda nelerle etkileşime girer

### Windows
| | |
|---|---|
| **Okuduğu** | Açtığınız, yapıştırdığınız veya sürükleyip bıraktığınız resimler. |
| **aGoldenHub'dan Notlar** | Uygulama çalışırken, kendi `Ayarlar` klasöründe iki küçük not dosyasını yaklaşık saniyede iki kez kontrol eder: `quit.txt`, [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)'ın uygulamayı güncellemesi, kaldırması veya kapatması ya da **Zorla kapat** seçeneğini seçtiğinizde bu uygulamanın ikinci bir kopyası tarafından bırakılır (açık kopya o zaman normal yoldan kapanır) ve `raise.txt`, aGoldenHub'ın uygulama zaten açıkken orada uygulamanın üzerine tıkladığınızda bırakılır (ön plana gelir). Uygulama notu siler ve içinden hiçbir şey okumaz; başlatırken kalan bir notu da siler. Hiçbir şey çevrimiçi gitmez. |
| **Yazdıkları** | `C:\Users\<you>\aGolden\aGoldenMeme\Files` (kaydedilen meme'ler) ve `C:\Users\<you>\aGolden\aGoldenMeme\Settings` (taslaklar, Meme'lerim, Şablonlarım, favoriler, ayarlar, indirildiğinde yapay zeka modelleri, eklerseniz şifrelenmiş yapay zeka anahtarlarınız ve `logs`: uygulamanın kendi hata listesi). |
| **Windows'a Değişiklikler** | Yalnızca *Windows ile başlat* seçeneğini açarsanız: kullanıcı başlangıç listenizde bir giriş (Görev Yöneticisi → Başlangıç uygulamaları), kapattığınızda kaldırılır. |
| **Yönetici yetkileri** | Hiçbir zaman istenmez. |

### Linux
| | |
|---|---|
| **Okuma** | Açtığınız, yapıştırdığınız veya sürükleyip bıraktığınız resimler. |
| **Yazma** | `~/aGolden/aGoldenMeme/Settings` (taslaklar, Meme'lerim, Şablonlarım, favoriler, ayarlar, indirildikten sonra yapay zeka modelleri, eklerseniz şifrelenmiş yapay zeka anahtarlarınız ve `logs`: uygulamanın kendi hata listesi) ve `~/aGolden/aGoldenMeme/Files` (kaydedilen meme'ler). Seçtiğiniz bir güncelleme yüklenirken: yeni `.AppImage`, çalıştırdığınızın yanına indirilir ve üzerine yeniden adlandırılır. |
| **Sisteminize yapılan değişiklikler** | Yalnızca *Giriş yaptığımda başlat* seçeneğini açarsanız: `~/.config/autostart` içinde bir dosya, kapattığınızda kaldırılır. |
| **Yönetici yetkileri** | Hiçbir zaman istenmez. |

### Android
| | |
|---|---|
| **Okur** | Açtığınız, yapıştırdığınız veya paylaştığınız resimler. |
| **Yazar** | `Documents/aGoldenApps/aGoldenMeme` (kaydedilen memeler) ve kendi özel depolama alanı. Yalnızca Yedekleme açıkken: ayarlarının kopyaları seçtiğiniz klasöre. |
| **İzinler** | İnternet; kendi güncellemelerini yükleme (Android sorar). |

## İnternet üzerinden ne gönderir

**Kendi başına:** Hiçbir şey. Sadece *Güncellemeleri kontrol et* düğmesine bastığınızda (Windows ve Linux; veya Android'de aşağı çektiğinizde) ya da *Uygulama açıldığında güncellemeleri kontrol et* seçeneğini açtıysanız her açılışta güncelleme kontrolü yapar. Kendi kendine asla kurulum yapmaz: *Güncellemeleri kontrol et'e bastığımda hemen kur* seçeneğini açmadığınız sürece siz Güncelle düğmesine basarsınız (bu seçeneği açarsanız, başlattığınız bir kontrol, buldukları şeyi kurar).

- **Windows'ta,** yerleşik yazım denetimi kapalıdır, bu nedenle uygulama açıldığında herhangi bir yazım sözlüğü indirilmez.

Diğer her şey, yalnızca özelliği kullandığınızda gerçekleşir:

- **Şablonlar (açana kadar kapalı):** `api.imgflip.com`, `i.imgflip.com`, `imgflip.com`: *Popüler şablonları göster* ile popüler liste ve resimler, *Düzenleyicide ilgili şablonları göster* ile düzenleyicideki ilgili şablonlar. Sizin hiçbir veriniz gönderilmez.
- **Seçtiğiniz AI** (Ayarlar → AI/İnternet, Kapalı ile başlar), yalnızca **✨ AI'ye sor**, "Buna benzer" ve *"Buna benzer" ve ilgili şablonlar için AI kullan* için: yazdıklarınız ve şablon resimlerinin küçük kopyaları, anahtarınızla. **Claude:** `api.anthropic.com`; **OpenRouter:** `openrouter.ai`; **Diğer hizmet:** yazdığınız adres; **Bu PC'de (Ollama):** `127.0.0.1:11434`, bu asla bilgisayarınızdan ayrılmaz. **Listeler**'de ✨ Görünüm oluştur ve ✨ Yapay zeka sürprizi, tarif ettiğiniz görünümü, listenin şimdiki görünümünü, kaç satır olduğunu ve metinlerin uzunluğunu gönderir; adları, küçük metinleri veya başlığı asla.
- **WebDAV / Nextcloud**, yalnızca WebDAV yeri ve İnternet açıkken Yedeklemeyi açtıysanız: yedek kopyası, yazdığınız adrese.
- **✂️ Sil & Kes:** ilk seferinde uygulama *"Bu, huggingface.co'dan bir kez yaklaşık 72 MB indirir. Devam edilsin?"* diye sorar. Yalnızca **İndir** ile arka plan silici *briaai/RMBG-1.4* (yaklaşık 44 MB) ve silgi *MI-GAN* (yaklaşık 28 MB) `huggingface.co`'dan (dosya sunucusu `us.aws.cdn.hf.co` üzerinden) alınır, saklanır ve bir daha sorulmaz. **İptal** hiçbir şey indirmez. AI motorunun kendisi (ONNX Runtime Web) uygulamanın içine gömülüdür. Resimleriniz cihazınızda kalır.
- **🔍 Daha net kopya:** yalnızca bastığınızda: **resminiz** (1400 px'e kadar bir kopya) yalnızca Ayarlar'da işaretlediğiniz arama motorlarına gider (Yandex, Google Lens, Bing, TinEye (sonuç adresi üzerinden, `tineye.com/api/v1/result_json/`), SauceNAO, IQDB; başlangıçta hiçbiri işaretli değil). Buldukları sayfalar ve resimler daha sonra sizinle karşılaştırmak için açılır ve indirilir.
- **Bir web sayfasından GIF:** tarayıcıda kopyalanan bir GIF'i ya da bağlantısını yapıştırdığınızda veya bıraktığınızda ve İnternet açıkken, resim o sayfanın adresinden alınır. Size ait hiçbir şey gönderilmez.
- **Güncelleme kontrolleri:** `github.com`: bu repo'nun "en yeni sürüm" adresinin işaret ettiği yer (bu en yeni sürümdür) ve Güncelle'ye bastığınızda dosyanın düz indirme bağlantısı. GitHub, bunların hiçbirini saatlik limitine saymaz; eğer bir gün "çok fazla" derse, uygulama tekrar denemek için saati bildirir.

- **aGoldenHub kartı ve çubuğu** (Ayarlar → aGoldenHub): kart, diğer halka açık aGolden uygulamalarından birini, [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) bağlantısıyla gösterir; **Uygulamanın alt kısmında aGoldenHub çubuğunu göster** (başlangıçta kapalı) bunlar arasında gezinen bir çubuk ekler. İkisi de düz bağlantılardır: birine tıklayana kadar hiçbir şey yüklenmez veya gönderilmez.

Bu, koddaki adreslerin tam listesi. Hesap yok, reklam yok, analitik yok ve günlük sunucusu yok. Eklerseniz bir yapay zeka anahtarı, cihazınızda kalır ve yalnızca ait olduğu yapay zekaya gider.

## Açılır pencereler ve komut pencereleri

Her soru ve mesaj, uygulamanın kendi açılır penceresidir ve kendi görünümüne sahiptir. Bir komut penceresi yalnızca iki durumda görünür ve uygulama içi bir açılır pencere, ne yaptığını belirterek bunu önceden bildirir: bir güncelleme yüklenirken (**Güncelle v…'ye**, **Zorla güncelle** veya **Güncellemeleri Kontrol Et'e bastığımda hemen yükle**: Windows'un kendi komut istemcisi uygulamanın kapanmasını bekler, yeni sürümü eski .exe'nin yerine koyar, uygulamayı yeniden açar ve kendini kapatır) ve Tehlike bölgesindeki **Uygulamayı sıfırla** / **Kaldır** için (işlem, uygulama kapandıktan sonra tamamlanır).

**Zorla kapat** (zaten açık bir kopya varken ikinci bir kopya açtığınızda önerilir): açık kopya yönetici olarak çalışıyorsa ve Windows kapatmayı reddediyorsa, bir açılır pencere bunu bildirir ve önce sorar. Yalnızca **Evet** seçildikten sonra uygulama, Windows PowerShell'i bir kez, pencere olmadan başlatır; Windows'tan yönetici hakları ister (Windows kendi sorusunu gösterir) ve o kopyayı kapatır; başka hiçbir şey çalıştırılmaz. **Hayır** her şeyi olduğu gibi bırakır.

**Çıkış yapılsın mı?** sorusu (**Çıkıştan önce sor** açıyken gösterilir) bir **Bir daha sorma** kutusu içerir: bu kutuyu işaretleyip **Çıkış**'a bastığınızda **Çıkıştan önce sor** kapatılır ve Ayarlar bunu yeniden açar. Başka hiçbir açılır pencerede böyle bir kutu yoktur; Tehlike bölgesi ve dosyaları taşıyan veya silen her şey her seferinde sorar.

## Kendiniz kontrol edin

- **Kod:** uygulamanın çalıştırdığı her şey bu repoda (`desktop/` ve `web/` Windows ve Linux için, `android/` Android için).
- **GitHub tarafından derlendi:** her sürüm, bu koddan GitHub Actions tarafından ([`.github/workflows/build.yml`](.github/workflows/build.yml)) GitHub'ın kendi makinelerinde oluşturulur; hiçbir şey elle yüklenmez. Her sürüm, commit'i adlandırır ve tam derlemeye bağlantı verir.
- **İmzalı belgeler:** GitHub, hangi derlemenin her dosyayı oluşturduğunun kaydını imzalar. [GitHub CLI](https://cli.github.com) ile:

  ```
  gh attestation verify aGoldenMeme.exe -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.apk -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.AppImage -R SirGoldenTaco/agoldenmeme-public
  ```

- **SHA-256 and VirusTotal:** her sürüm, her dosyanın SHA-256 değerini listeler ve VirusTotal taramasına bağlantı verir (yaklaşık 70 antivirüs motoru).
- **Günlük sunucusu yok:** uygulamanın, günlükleri veya raporları göndereceği bir adresi yoktur.
- **Android imzalama anahtarı** yalnızca aGolden halka açık sürümlerine aittir; sertifikası hiçbir kişiyi belirtmez (`CN=aGolden public edition`).
- **Kendiniz derleyin:** repoyu fork'layın ve *Build apps* iş akışını çalıştırın veya bilgisayarınızda:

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

## Kaldırma

> ⚠️ **Uygulamayı sıfırla** ve **Kaldır** işlemleri geri alınamaz: taslaklarınızı, **Meme'lerim**, **Şablonlarım**, favorilerinizi, indirilen yapay zeka modellerini ve ayarlarını, yapay zeka anahtarlarınızı ve hata kaydını siler. Aşağıdaki kutuyu işaretlememeniz koşuluyla **kaydettiğiniz dosyalar kalır**; yedeklemelerin kopyaları da (`Backups` ve seçtiğiniz konumlar) kalır: bunları da silmek istiyorsanız kendiniz silin.

**Uygulamadan:** Ayarlar → **Tehlike bölgesi** (koyu kırmızı, açana kadar katlı). Bir düğmeye 3 kez basın, ardından uygulama bir kez daha sorar ve tam olarak neyin gideceğini neyin kalacağını gösterir; Evet demeniz dışında hiçbir şey olmaz.

- **Uygulamayı sıfırla**, `Settings` klasörünü boşaltır ve yeniden açar.
- **Kaldır**, `Settings` ve `bin` klasörlerini, kısayollarını ve Windows ile başlatma özelliğini (Linux: oturum açarken) kaldırır, ardından .exe dosyasının nerede olduğunu söyler (yalnızca uygulama klasörünün içindeyse o da silinir; değilse kendiniz silin).
  **Kaydettiğiniz meme'ler kalır**, **Kaydettiğim dosyaları da sil (N dosya, X MB)** kutusunu işaretlememeniz koşuluyla (ilk açılışta işaretli değildir). Kendiniz seçtiğiniz bir klasör her zaman kalır. Uygulama klasörü yalnızca içinde hiçbir şey kalmadıysa gider.

**Manuel olarak:**

**Windows:** Kapatın (görev çubuğundan da) ve `aGoldenMeme.exe` dosyasını nereye koyduysanız oradan silin, ardından `C:\Users\<you>\aGolden\aGoldenMeme` klasörünü silin
(`Files` klasörü kaydettiğiniz içerikleri barındırır: isterseniz saklayın). *Windows ile başlat* özelliğini açtıysanız, önce kapatın.

**Linux:** Kapatın (görev çubuğundan da) ve `aGoldenMeme.AppImage` dosyasını silin, ardından `~/aGolden/aGoldenMeme` klasörünü silin. *Oturum açtığımda başlat* özelliğini açtıysanız,
önce kapatın (veya `~/.config/autostart` içindeki dosyasını silin). Sistem anahtar halkanızda (keyring) saklanan bir anahtar, masaüstünüzün anahtar halkası uygulamasıyla kaldırana kadar orada kalır.

**Android:** Ayarlar → Tehlike bölgesi → **Kaldır** (aynı kutuyla: işaretlendiğinde,
`Documents/aGoldenApps/aGoldenMeme` içindeki kaydettiğiniz dosyalar hemen silinir, ardından Android'in kendi kaldırma işlemini iptal etseniz bile) veya herhangi bir uygulama gibi kaldırın
(ikonuna uzun basın → Kaldır): ayarları ve anahtarları onunla gider;
`Documents/aGoldenApps/aGoldenMeme` içinde kaydettiğiniz dosyalar kalır.

## Notlar

- Windows 10 / 11 (64-bit), Linux (64-bit) ve Android 10 veya daha yeni.
- Popüler şablonlar, imgflip.com'dan gösterilen diğer insanların fotoğraflarıdır; paylaşırken haklarına saygı gösterin.
- `web/fonts` içindeki yazı tipleri açık yazı tipleridir (SIL Open Font License, bkz. `web/fonts/LICENSES.txt`).
- `web/ort` içindeki yapay zeka motoru ONNX Runtime Web'dir (MIT lisansı, bkz. [ONNXRUNTIME-LICENSE.txt](ONNXRUNTIME-LICENSE.txt)).
- Bir hobi projesidir, olduğu gibi sunulur, garanti verilmemektedir.
- Bir hata mı buldunuz? [Bir sorun açın](../../issues/new/choose) (kişisel bilgileri içerisine dahil etmeyin). Bir güvenlik sorunu mu var? [SECURITY.md](.github/SECURITY.md) dosyasına bakın. Uygulamada: **Ayarlar → Fikir öner veya hata bildir** (bu sayfayı açar; uygulamanın kendisi hiçbir şey göndermez).

## Ne değişti

[CHANGELOG.md](CHANGELOG.md) dosyasına bakın. Her sürüm, bir önceki sürümden bu yana değiştirilen dosyaları satır satır karşılaştırma bağlantısıyla birlikte listeler.

## Lisans

[MIT](LICENSE).

## Hakkında

Windows, Linux ve Android'de, imgflip'in oluşturucusunun tarzında meme üretir: şablonlar, metin, resimler, çizim. Hesap yok, takip yok.
