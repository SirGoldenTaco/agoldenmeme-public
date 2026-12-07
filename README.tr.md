<!-- source-sha256: b27367153dd1f5dca47d83ebcba23bef2948785e5b0d5a867fd521d37c8d4fdc -->
> Bu sayfa makine çevirisidir ve hatalar içerebilir. Esas alınan sayfa İngilizce olandır: [README.md](README.md).

# aGoldenMeme

Windows, Linux ve Android'de imgflip'in oluşturucusuna benzer şekilde memler oluşturur.

Ücretsiz ve açık kaynaklıdır. İndirmeler, bu depodaki koddan GitHub tarafından oluşturulmuştur ve bunu kendiniz kontrol edebilirsiniz (bkz. [Kendiniz Kontrol Etme](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 dil: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 ve 繁體中文. English dışındaki tüm diller yerel bir yapay zeka modeliyle çevrildi ve ardından
kontrol edildi: birkaç satır İngilizce kalabilir veya biraz sert okunabilir. Düzeltmeler bekliyoruz (bir sorun açın).

Uygulama, cihazınızda mevcutsa kendi dilinde açılır, aksi takdirde İngilizce olarak açılır. **Ayarlar → Dil** istediğiniz zaman değiştirmenizi sağlar: bir arama kutusu içeren, katlanabilir bir menü, her dil kendi adıyla yazılmıştır. Tüm metin uygulamanın kendisindedir (`web/lang/`): hiçbir şey çevrimiçi olarak çevrilmez ve hiçbir şey indirilmez.

## Özel Teşekkürler

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): insan beyni, testler ve fikirler
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): insan beyni, testler ve fikirler
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): insan beyni, testler ve fikirler
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): insan beyni, testler ve fikirler

## Önizleme

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-editor-dark.png"><img src="docs/screenshots/meme-editor-dark.png" width="420" alt="The editor"></a><br><b>Düzenleyici</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-editor-light.png"><img src="docs/screenshots/meme-editor-light.png" width="420" alt="Light theme"></a><br><b>Açık Tema</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-settings-dark.png"><img src="docs/screenshots/meme-settings-dark.png" width="420" alt="Settings (every option)"></a><br><b>Ayarlar (tüm seçenekler)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-phone-amoled.png"><img src="docs/screenshots/meme-phone-amoled.png" width="220" alt="On Android (AMOLED)"></a><br><b>Android'de (AMOLED)</b></td></tr>
</table>

<sub>Ekran görüntüleri, bu koddan oluşturulan uygulamanın kendi arayüzüdür (adının yanındaki küçük *Web* / *Android* etiketi, çekildikleri önizleme modunu gösterir). Popüler bir şablon yerine boş bir tuval gösterilir, çünkü bu resimler başka kişilere aittir.</sub>

## İlk Başlatma

Uygulamayı ilk açtığınızda (ve bir güncellemeden sonra bir kez), kısa bir **Başlangıç Ayarı** tüm ayarları tek tek ekranlarda gözden geçirir. Değişiklik yapmadığınız sürece hiçbir şey değişmez; **Başlangıç Ayarını Atla** her şeyi olduğu gibi bırakır ve Ayarlar → Başlangıç Ayarı → **Başlangıç Ayarını Tekrar Çalıştır** tekrar gösterir. **Çıkışta Onayla** (Ayarlar, kapalı) X ve Çıkış'ın önce sormasını sağlar.

## Ne İşe Yarar

- **Her şeyden başlayın:** popüler bir şablon (veya 🎲 Rastgele; popüler şablonlar imgflip.com'dan gelir ve *Popüler şablonları göster* ayarını açana kadar kapalıdır), kendi resminiz, yapıştırılmış veya paylaşılan bir resim, boş bir tuval (kare, geniş, yüksek veya hikaye, beyaz veya siyah) veya bir **Kolaj**. Herhangi bir resmi **Şablonlarım**'dan biri olarak saklayın; ★ favoriler.
- **Şablonları bulun:** ada göre arayın veya memi tanımlayın ve **✨ Claude'ye Sor** (isteğe bağlı, kendi Claude API anahtarınızla).
- **AI, istediğinizde kadar görünmez kalır.** Ayarlar → **AI özelliklerini göster** kapalı başlar: açana kadar, uygulamada hiçbir yerde AI ile ilgili hiçbir şey görünmez, her AI ayarı kapalıdır ve hiçbir şey asla bir AI'ye gönderilmez.
- **Metin kutuları:** taşımak için sürükleyin, yeniden boyutlandırmak için bir köşe veya kenarı sürükleyin, döndürmek için yuvarlak tutamaç; metin sığacak şekilde küçülür. Kutu başına: yazı tipi, renk, ana hat, TÜM BÜYÜK HARFLER, gölge, hizalama, şeffaflık.
- **Daha fazla araç:** **+ Resim**, **Çiz**, **Boşluk** (resmin etrafındaki boş şerit), **Döndür** ve yansıt, geri al / tekrar et, yakınlaştır.
- **✂️ Sil & Kes:** arka planı kaldırın veya şeyleri silin, cihazınızda çalışan iki küçük açık AI modeliyle. İlk seferinde uygulama indirmeden önce sorar ( *Gönderilenler* bölümüne bakın); **İptal** hiçbir şey indirmez.
- **🔍 Daha keskin kopya:** seçtiğiniz tersine görsel arama motorları aracılığıyla web'de resminizin en büyük, en keskin kopyasını bulur. Hiçbiri, seçeneği işaretleyene kadar işaretlenmez ( *Gönderilenler* bölümüne bakın). Bir motor aramayı reddederse, robot kontrolü isterse veya ulaşılamazsa, uygulama bunu söyler (örneğin *"TinEye aramayı reddetti (hata 405)"*), asla "hiçbir şey bulunamadı" demez.
- **Dışa Aktar:** **⧉ Yeni sürüm**, **Kaydet** (PNG veya JPG), **Kopyala** (Windows ve Linux), **Paylaş** (Android).
- **Taslaklar:** her değişiklik korunur, böylece bitmemiş bir mem kapanıştan sonra geri gelir. Kaydedilen memler **Memlerim**'de, tekrar değiştirmeye hazır olarak kalır.
- **Güncellemeler:** *Güncellemeleri kontrol et* (Android: aşağı çekin); yalnızca Güncelle'ye bastığınızda yüklenir. *Uygulama açıldığında güncellemeleri kontrol et* isteğe bağlıdır. *Güncellemeleri kontrol ettiğimde hemen yükle* (Ayarlar → Güncellemeler, kapalı) başlattığınız bir kontrolün bulduğu bir sürümü yükler.
- **Görünümünüz:** Açık, Koyu ve AMOLED temaları, metin boyutu, tepsi seçenekleri ve *Windows ile Başlat* (Linux: *Oturum açtığımda başlat*), hepsi kapalıdır. Linux'ta tepsi simgesi AppIndicator desteği gerektirir (GNOME'da bir uzantı).

**Her şey başlangıçta sıfır.** Ayarlar içindeki her anahtar, uygulamayı ilk açtığınızda kapalıdır ve bir şeye tıklayana kadar uygulama çevrimiçi olmaz. Tema, bir seçim yapana kadar cihazınızın açık/koyu mod ayarını takip eder.
Metin kutusu stilleri (TAM BÜYÜK HARF, dış çizgi, gölge), JPG olarak kaydetme, daha keskin küçük memler ve şablon önerileri de başlangıçta kapalıdır.

## İndirin ve çalıştırın

### Windows 10 / 11 (64-bit)
1. En son [sürümü](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) indirerek **`aGoldenMeme.exe`** dosyasını edinin.
2. Çalıştırın. Kurulum gerektirmez.
3. Dosya kod imzalı değil (her yıl para ödemeniz gerekir), bu nedenle Windows *"Windows bilgisayarınızı korudu"* uyarısı gösterebilir*: **Diğer Bilgiler → Yine de Çalıştır**'a tıklayın. Dosyanın gerçekten bu koddan oluşturulduğundan emin olmak için [kendiniz kontrol edin](#checking-it-yourself).

### Linux (64-bit)
1. **`aGoldenMeme.AppImage`** dosyasını [en son sürümden](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) indirin.
2. Çalıştırma izni verin: sağ tıklayın → Özellikler → *Dosyanın program olarak çalışmasına izin ver*, veya `chmod +x aGoldenMeme.AppImage`.
3. Açın. Kurulum gerektirmez, yönetici hakları gerekmez. Açılmazsa, nedeni görmek için bir terminalden başlatın; bazı sistemlerin AppImage'ler için FUSE 2'ye ihtiyacı vardır (Ubuntu 24.04 veya daha yeni: `sudo apt install libfuse2t64`).

### Android 10 veya daha yenisi
1. **`aGoldenMeme.apk`** dosyasını [en son sürümden](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) telefonunuza indirin.
2. Açın ve Android sorunca tarayıcınızın uygulamaları yüklemesine izin verin.
3. Yükleyin. Güncellemeler yalnızca bu depodan gelir.

Veya her aGolden uygulamasını yükleyen ve güncelleyen [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) üzerinden yükleyin.

.exe ve AppImage, koyduğunuz herhangi bir klasörden çalışır ve istediğiniz zaman taşıyabilirsiniz: uygulamanın sakladığı şeyler kendi klasöründe bulunur (bkz. [Nereye saklar](#where-it-keeps-things)), asla yanında değil.

## Neleri Saklar

- **Windows:** Uygulamanın sakladığı her şey, kendi Windows hesabınızdaki tek bir klasörde bulunur: `C:\Users\<you>\aGolden\aGoldenMeme`:
  `Ayarlar` (taslaklar, Benim memlerim, Benim şablonlarım, favoriler, ayarları, indirildikten sonra yapay zeka modelleri, bir tane eklerseniz Claude anahtarınız), `Dosyalar` (kaydettiğiniz memler, başka bir klasör seçmediğiniz sürece) ve uygulama bir yardımcı programa ihtiyaç duyarsa `bin` (her başlatmada SHA-256 ile kontrol edilir; hiçbir şey geçici bir klasörden çalıştırılmaz). Sadece hesabınız onu açabilir, bu nedenle paylaşımlı bir bilgisayardaki her hesabın kendi klasörü vardır.
- **Linux:** Aynı şekilde, `~/aGolden/aGoldenMeme` içinde.
- **Android:** Ayarlar ve anahtarlar uygulamanın içinde kalır; kaydettiğiniz dosyalar `Documents/aGoldenApps/aGoldenMeme` konumuna gider (eski klasörler bir kez oraya taşınır; Android'in taşımasına izin vermediği bir dosya olduğu yerde kalır).
- **.exe (veya AppImage) herhangi bir klasörde bulunabilir** ve istediğiniz zaman taşıyabilirsiniz: hiçbir şey bulunduğu yere bağlı değildir. Kendiliğinden hareket etmez.
- **Daha eski bir sürümden geçiş:** ayarları bir kez `%APPDATA%\aGoldenMeme` (Linux `~/.config/aGoldenMeme`) konumundan buraya taşınır; eski klasör sadece kopyalama kontrol edildikten sonra kaldırılır. Daha eski bir sürümün hala dosya içerdiği bir dosya klasörü kullanılmaya devam eder (hiçbir şey kendiliğinden hareket etmez).
- **Anahtarlar (Claude API anahtarınız) şifrelenmiş olarak saklanır:** Windows'ta hesabınız için Windows'un kendi korumasıyla (DPAPI), Linux'ta sistem anahtar halkasında (anahtar halkası yoksa: sadece uygulama çalışırken, bu yüzden bir sonraki sefer tekrar girersiniz), Android'de Android Keystore'da. Daha eski bir sürümde düz metin olarak saklanan ilk okunduğunda şifrelenir.

**Ayarlar → Kaydetme → Değiştir…** başka bir klasör seçer; **Varsayılanı Kullan** geri döner. Değiştirdiğinizde, uygulama zaten kaydedilmiş olanları taşımayı sorar: seçtiğiniz bir klasörden hiçbir şey hareket ettirilmez (sadece kendi Dosyalar klasöründen); o klasördeki diğer her şey kalır ve kendi klasörü yoksa hiçbir şey sorulmaz. Ayarlar → **Bu Uygulamanın Klasörü** → **Aç** uygulamanın kendisinin nerede olduğunu gösterir.

## Bilgisayarınızda Nereye Erişir

### Windows
| | |
|---|---|
| **Okur** | Açtığınız, yapıştırdığınız veya sürükleyip bıraktığınız resimler. |
| **aGoldenHub'dan Notlar** | Uygulama çalışırken, kendi `Settings` klasöründe iki küçük not dosyası ( `quit.txt` ve `raise.txt`) yaklaşık saniyede iki kez kontrol eder. `quit.txt`, [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) tarafından uygulama güncellenmeden, kaldırılmadan veya kapatılmadan önce veya uygulamanın ikinci bir kopyası tarafından **Zorla Kapat** seçeneğini seçtiğinizde (açık olan kopya daha sonra normal şekilde kapanır) bırakılır. `raise.txt` ise aGoldenHub'da uygulama zaten açıkken uygulamaya tıkladığınızda (öne gelir) bırakılır. Uygulama notu siler ve ondan hiçbir şey okumaz; ayrıca başlatıldığında kalan bir notu da siler. Hiçbir şey çevrimiçi gitmez. |
| **Yazar** | `C:\Users\<you>\aGolden\aGoldenMeme\Files` (kaydedilen memler) ve `C:\Users\<you>\aGolden\aGoldenMeme\Settings` (taslaklar, Benim memlerim, Benim şablonlarım, favoriler, ayarlar, indirildikten sonra AI modelleri, bir Claude anahtarı eklediğinizde şifrelenmiş). |
| **Windows'ta Değişiklikler** | Yalnızca *Windows ile Başlat*'ı açarsanız: Kullanıcınızın başlangıç listesinde bir girdi (Görev Yöneticisi → Başlangıç Uygulamaları), kapattığınızda kaldırılır. |
| **Yönetici Hakları** | Asla istenmez. |

### Linux
| | |
|---|---|
| **Okur** | Açtığınız, yapıştırdığınız veya sürükleyip bıraktığınız resimler. |
| **Yazar** | `~/aGolden/aGoldenMeme/Settings` (taslaklar, Benim memlerim, Benim şablonlarım, favoriler, ayarlar, indirildikten sonra yapay zeka modelleri, bir Claude anahtarı eklerseniz o, şifrelenmiş) ve `~/aGolden/aGoldenMeme/Files` (kaydedilmiş memler). Bir güncelleştirme seçtiğinizde: yeni `.AppImage` çalıştırmakta olduğunuzun yanına indirilir ve onun üzerine yeniden adlandırılır. |
| **Sisteminizdeki değişiklikler** | Yalnızca *Oturum açtığımda başlat* seçeneğini açarsanız: `~/.config/autostart` içinde bir dosya, kapatıldığında kaldırılır. |
| **Yönetici hakları** | Asla istenmez. |

### Android
| | |
|---|---|
| **Okur** | Açtığınız, yapıştırdığınız veya paylaştığınız resimler. |
| **Yazar** | `Documents/aGoldenApps/aGoldenMeme` (kaydedilen memler) ve kendi özel depolama alanı. |
| **İzinler** | İnternet; kendi güncellemelerini yükler (Android sorar). |

## İnternet Üzerinden Ne Gönderir

**Kendi başına:** hiçbir şey. Yalnızca *Güncellemeleri Kontrol Et* (Windows ve Linux; veya Android'de aşağı çekme) tuşuna bastığınızda veya uygulamayı açtığınızda *Uygulama açıldığında güncellemeleri kontrol et* seçeneğini etkinleştirdiğinizde güncelleme kontrolü yapar. Kendi kendine kurulmaz: Güncelle tuşuna basarsınız, *Güncellemeleri Kontrol Et tuşuna bastığımda hemen kur* seçeneğini etkinleştirmediğiniz sürece (o zaman başlattığınız bir kontrol bulduğunu kurar).

- **Windows'ta,** yerleşik yazım denetleyicisi kapalıdır, bu nedenle uygulama açıldığında herhangi bir yazım sözlüğü indirilmez.

Diğer her şey yalnızca özelliği kullandığınızda gerçekleşir:

- **Şablonlar (açık olana kadar kapalı):** `api.imgflip.com`, `i.imgflip.com`, `imgflip.com`: *Popüler şablonları göster* ile popüler liste ve resimler ve düzenleyicide *Düzenleyicide ilgili şablonları göster* ile ilgili şablonlar. Hiçbir şeyiniz gönderilmez.
- **✨ Claude'a "Buna benzer" (isteğe bağlı, varsayılan olarak kapalı):** yazdığınız şey ve şablon resimlerinin küçük kopyaları, kendi Claude API anahtarınızla birlikte `api.anthropic.com` adresine gönderilir.
- **✂️ Sil ve Kes:** ilk seferinde uygulama *"Bu, huggingface.co adresinden yaklaşık 72 MB indirir. Devam et?"* diye sorar. Yalnızca **İndir** tuşuna bastıktan sonra arka plan kaldırıcı *briaai/RMBG-1.4* (yaklaşık 44 MB) ve silgi *MI-GAN* (yaklaşık 28 MB) `huggingface.co` adresinden (dosya ana makinesi `us.aws.cdn.hf.co` aracılığıyla) indirilir, saklanır ve bir daha sorulmaz. **İptal** hiçbir şey indirmez. AI motorunun kendisi (ONNX Runtime Web) uygulamaya yerleşiktir. Resimleriniz cihazınızda kalır.
- **🔍 Daha Keskin Kopyala:** yalnızca tuşa bastığınızda: **resminiz** (en fazla 1400 px'e kadar bir kopya) yalnızca Ayarlar'da işaretlediğiniz arama motorlarına (Yandex, Google Lens, Bing, TinEye (sonuç adresi aracılığıyla, `tineye.com/api/v1/result_json/`), SauceNAO, IQDB; hiçbiri başlangıçta işaretli değildir) gider. Buldukları sayfalar ve resimler daha sonra açılır ve sizinle karşılaştırmak için indirilir.
- **Güncelleme Kontrolleri:** `github.com`: bu deponun "en son sürüm" adresinin işaret ettiği yer (yani en son sürüm) ve Güncelle tuşuna bastığınızda dosyanın düz indirme bağlantısı. GitHub, ikisini de saatlik sınıra dahil etmez; eğer hiç "çok fazla" derse, uygulama size tekrar denemek için zamanı bildirir.

- **aGoldenHub kartı ve çubuğu** (Ayarlar → aGoldenHub): kart, diğer herkese açık aGolden uygulamalarından birini gösterir ve [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) bağlantısını içerir; **Uygulamanın alt kısmında aGoldenHub çubuğunu göster** (başlangıçta kapalı) tüm uygulamalar arasında görünen bir çubuk ekler. Her ikisi de
  düz bağlantıdır: herhangi bir şeye tıklayana kadar hiçbir şey yüklenmez veya gönderilmez.

Kodda yer alan adreslerin tamamı budur. Hesap, reklam, analiz veya günlük sunucusu yoktur. Bir Claude API anahtarı eklerseniz, cihazınızda kalır ve yalnızca `api.anthropic.com` adresine gider (her yanıt kendi Claude Konsol hesabınızda birkaç sent tutar). 🚀✨

## Açılır Pencereler ve Komut Penceresi

Her soru ve mesaj, uygulamanın kendi görünümünde kendi açılır penceresidir. Bir komut penceresi yalnızca iki durumda görünür ve uygulama içi bir açılır pencere önce ne yapacağını belirtir: bir güncelleme yüklenirken (**v…'ye Güncelle**, **Zorla Güncelle** veya **Güncellemeleri Kontrol Et'e bastığımda hemen yükle**: Windows'un kendi komut istemi uygulamanın kapanmasını bekler, yeni sürümü eski .exe dosyasının yerine koyar, uygulamayı yeniden açar ve kendisini kapatır) ve Tehlike Bölgesi'nde **Uygulamayı Sıfırla** / **Kaldır** (işlemi uygulama kapandıktan sonra tamamlar).

**Zorla Kapat** (zaten açık bir tane varken ikinci bir kopya açtığınızda sunulur): açık kopya yönetici olarak çalışıyorsa ve Windows kapatmasına izin vermiyorsa, bir açılır pencere bunu söyler ve önce sorar. Yalnızca **Evet**'e bastıktan sonra uygulama bir kez Windows PowerShell'i penceresiz başlatır, Windows'tan yönetici hakları ister (Windows kendi sorusunu gösterir) ve o kopyayı kapatır; başka bir şey çalıştırılmaz. **Hayır** her şeyi olduğu gibi bırakır.

**Çıkış Yap…?** sorusu (**Çıkış Yapmadan Önce Sor** açık olduğunda gösterilir) bir **Tekrar Sorma** kutusuna sahiptir: kutuyu işaretleyip **Çıkış Yap**'a bastırmak **Çıkış Yapmadan Önce Sor**'u kapatır ve Ayarlar tekrar açar. Başka hiçbir açılır pencerede böyle bir kutu yoktur; Tehlike Bölgesi ve dosyaları taşıyan veya silen her şey her seferinde sorar.

## Kendiniz Kontrol Etme

- **Kod:** uygulamanın çalıştırdığı her şey bu depoda bulunur (`desktop/` ve `web/` Windows ve Linux için, `android/` Android için).
- **GitHub tarafından oluşturuldu:** her sürüm bu koddan ([`.github/workflows/build.yml`](.github/workflows/build.yml)) GitHub Actions tarafından GitHub'ın kendi makinelerinde oluşturulur; hiçbir şey elle yüklenmez. Her sürüm, taahhüdü adlandırır ve tam derlemeye bağlantı verir.
- **İmzalı onaylar:** GitHub, her dosyayı hangi derlemenin oluşturduğunu kaydeden bir kayıt imzalar. [GitHub CLI](https://cli.github.com) ile:

  ```
  gh attestation verify aGoldenMeme.exe -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.apk -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.AppImage -R SirGoldenTaco/agoldenmeme-public
  ```

- **SHA-256 ve VirusTotal:** Her sürüm, her dosyanın SHA-256 değerini listeler ve VirusTotal taramasını (yaklaşık 70 antivirüs motoru) içeren bağlantıları sağlar.
- **Günlük sunucusu yok:** Uygulama, günlük veya rapor göndermek için bir adrese sahip değildir.
- **Android imzalama anahtarı** yalnızca aGolden genel sürümlerine aittir; sertifikası hiçbir kişiyi (`CN=aGolden public edition`) belirtmez.
- **Kendiniz oluşturun:** Depoyu çatallayın ve *Uygulamaları Oluştur* iş akışını çalıştırın veya bilgisayarınızda:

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

> ⚠️ **Uygulamayı Sıfırla** ve **Kaldır** geri alınamaz: taslaklarınızı, **Benim Memlerim**, **Benim Şablonlarım**, favorilerinizi, indirilen yapay zeka modellerini ve ayarlarınızı, Claude anahtarınızla birlikte silerler. **Kaydettiğiniz dosyalar kalır** ancak aşağıdaki kutuyu işaretlemediğiniz sürece.

**Uygulamadan:** Ayarlar → **Tehlike Bölgesi** (koyu kırmızı, açılana kadar katlanmış). Bir düğmeye 3 kez basın, ardından uygulama bir kez daha sorar ve nelerin gideceğini, nelerin kalacağını tam olarak gösterir; Evet demediğiniz sürece hiçbir şey olmaz.

- **Uygulamayı Sıfırla**, `Settings` klasörünü boşaltır ve yeniden açar.
- **Kaldır**, `Settings` ve `bin` klasörlerini, kısayollarını ve Windows ile birlikte başlatılmasını (Linux: oturum açmada) kaldırır, ardından .exe dosyasının nerede olduğunu söyler (o da yalnızca uygulamanın klasörü içindeyse silinir; aksi takdirde kendiniz silin). **Kaydettiğiniz memler kalır** ancak **Kaydedilmiş dosyalarımı da sil (N dosya, X MB)** kutusunu işaretlemediğiniz sürece (başlangıçta işaretli değil). Kendi seçtiğiniz bir klasör her zaman kalır. Uygulamanın klasörü yalnızca içinde hiçbir şey kalmadığında gider.

**Elle:**

**Windows:** Kapatın (tepsiden de) ve nereye koyduysanız `aGoldenMeme.exe` dosyasını silin, ardından `C:\Users\<you>\aGolden\aGoldenMeme` (kaydettiğiniz dosyalar `Files` klasöründe bulunur: isterseniz saklayın). *Windows ile birlikte başlatmayı* etkinleştirdiyseniz, önce kapatın.

**Linux:** Kapatın (tepsiden de) ve `aGoldenMeme.AppImage` dosyasını silin, ardından `~/aGolden/aGoldenMeme`. *Oturum açtığımda başlatmayı* etkinleştirdiyseniz, önce kapatın (veya `~/.config/autostart` içindeki dosyasını silin). Sistem anahtar zincirinizde saklanan bir anahtar, masaüstünüzün anahtar zinciri uygulamasıyla silene kadar orada kalır.

**Android:** Ayarlar → Tehlike Bölgesi → **Kaldır** (aynı kutuyla: işaretlendiğinde, `Documents/aGoldenApps/aGoldenMeme` içindeki kaydedilmiş dosyalarınız hemen silinir, hatta Android'in kendi kaldırma işlemini iptal etseniz bile) veya herhangi bir uygulamayı kaldırdığınız gibi uzunca bir süre simgesine basılı tutun → Kaldır: ayarlarınız ve anahtarlarınız onunla birlikte gider; `Documents/aGoldenApps/aGoldenMeme` içinde kaydettiğiniz dosyalar kalır.

## Notlar

- Windows 10 / 11 (64-bit), Linux (64-bit) ve Android 10 veya daha yeni.
- Popüler şablonlar, imgflip.com'dan alınan diğer kişilerin resimleridir; paylaştığınızda haklarına saygı gösterin.
- `web/fonts` içindeki fontlar açık kaynaklı fontlardır (SIL Open Font License, `web/fonts/LICENSES.txt` içinde).
- `web/ort` içindeki yapay zeka motoru ONNX Runtime Web'dir (MIT lisansı, [ONNXRUNTIME-LICENSE.txt](ONNXRUNTIME-LICENSE.txt) içinde).
- Bir hobi projesi olup, herhangi bir garanti olmaksızın "olduğu gibi" sağlanmaktadır.
- Bir hata buldunuz mu? [Yeni bir sorun açın](../../issues/new/choose) (kişisel bilgilerinizi paylaşmayın). Bir güvenlik sorunu mu? [SECURITY.md](.github/SECURITY.md) bölümüne bakın.

## Ne değişti

[CHANGELOG.md](CHANGELOG.md) adresine bakın. Her sürüm, önceki sürüme göre değişen dosyaları ve satır satır karşılaştırmaya bağlantıyı da listeler.

## Licence

[MIT](LICENSE).

## About

Windows, Linux ve Android'de, imgflip'in oluşturucusunun tarzında memler oluşturur: şablonlar, metin, resimler, çizimler. Hesap gerekmez, izleme yapılmaz.
