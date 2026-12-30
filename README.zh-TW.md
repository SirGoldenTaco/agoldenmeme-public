<!-- source-sha256: c1add89e77b8ad08a844bc9ac0256113990db242ca3660656a09ca005f8ba61f -->
> 本頁面為機器翻譯，可能有錯誤。以英文頁面為準：[README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenMeme" width="100%"></p>

# aGoldenMeme

在 Windows、Linux 和 Android 上製作迷因，風格類似 imgflip 的生成器。

自由且開源。下載版本由 GitHub 從本儲存庫的程式碼建置而成，您可以自行驗證（請參閱 [自行檢查](#checking-it-yourself)）。

## 語言

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 種語言：English、Français、Español、Deutsch、Português (Brasil)、Italiano、Nederlands、Polski、Русский、Українська、Türkçe、日本語、한국어、简体中文 和 繁體中文。除 English 外的其他語言均由本地 AI 模型翻譯，並經過檢查：少數行可能仍保留為 English 或讀起來略顯生硬。歡迎提出修正建議（開啟一個 issue）。

應用程式會以裝置的語言開啟（若該語言可用），否則則以英文開啟。**設定 → 語言** 隨時可變更：這是一個可摺疊的選單，內含搜尋框，每種語言皆以其自身名稱顯示。所有文字皆位於應用程式內部（`web/lang/`）：不會進行線上翻譯，也不會下載任何內容。

## 特別感謝

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): 人類大腦、測試與點子
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人類大腦、測試與點子
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人類大腦、測試與點子
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人類大腦、測試與點子

## 預覽

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-editor-dark.png"><img src="docs/screenshots/meme-editor-dark.png" width="420" alt="編輯器"></a><br><b>編輯器</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-editor-light.png"><img src="docs/screenshots/meme-editor-light.png" width="420" alt="淺色主題"></a><br><b>淺色主題</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-settings-dark.png"><img src="docs/screenshots/meme-settings-dark.png" width="420" alt="設定 （所有選項）"></a><br><b>設定 （所有選項）</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-phone-amoled.png"><img src="docs/screenshots/meme-phone-amoled.png" width="220" alt="在 Android（AMOLED）上"></a><br><b>在 Android（AMOLED）上</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-gif-dark.png"><img src="docs/screenshots/meme-gif-dark.png" width="420" alt="動態迷因（GIF）"></a><br><b>動態迷因（GIF）</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-lists-dark.png"><img src="docs/screenshots/meme-lists-dark.png" width="420" alt="清單"></a><br><b>清單</b></td></tr>
</table>

<sub>這些截圖是應用程式自身的介面，由這段程式碼生成（名稱旁邊的小字 *Web* / *Android* 標籤表示截圖時的預覽模式）。畫面中顯示的是空白畫布，而非熱門範本，因為那些圖片屬於他人。</sub>

## 首次啟動

第一次開啟應用程式時（以及更新後的一次），會執行一段簡短的**開始設定**流程，涵蓋所有設定項目：這是一條可自由跳轉的步驟路徑，每個步驟的設定都以大型卡片呈現，顯示您所做的變更，並提供**復原**功能，「上一個」與「下一個」按鈕則始終可見。除非您主動變更，否則不會有任何改變；**略過開始設定**會維持所有現狀，而透過「設定」→「開始設定」→**再次執行開始設定**可重新顯示此流程。**結束前詢問**（位於「設定」中，預設為關閉）會讓關閉按鈕（X）與「結束」操作在執行前先進行詢問。

## 功能說明

- **從任何地方開始：** 熱門範本（或 🎲 隨機；熱門範本來自 imgflip.com，在開啟 *顯示熱門範本* 之前是關閉的）、您自己的圖片、貼上或分享的圖片、空白畫布（正方形、寬幅、長幅或故事格式，白色或黑色）或 **拼貼**。將任何圖片儲存為 **我的範本** 之一；★ 收藏。
- **尋找範本：** 按名稱搜尋，或描述迷因並使用 **✨ 詢問 AI**（選填，使用您在 設定 → AI/網際網路 中選擇的 AI）。
- **AI 和網際網路在您想要之前保持關閉。** 設定 → **AI/網際網路**：**誰來回答 ✨** 預設為 **關閉**（任何地方都沒有 ✨ 按鈕，永遠不會將任何內容發送給 AI），且 **網際網路** 預設為關閉（當它關閉時，熱門範本、imgflip 搜尋和相關範本、🔍 更清晰的複製以及橡皮擦和背景移除工具的首次下載都不會連線到網路，且應用程式會說明原因；更新檢查有各自的開關）。AI 選項：**Claude**（您自己的金鑰）、**OpenRouter**（您自己的金鑰）、**其他服務**（您輸入的 OpenAI 相容位址和金鑰）或 **在此電腦上 (Ollama)**，在此情況下沒有任何內容離開您的電腦。勾選多個選項，每個 ✨ 都會詢問由哪一個來回答。
- **文字框：** 拖曳以移動，拖曳角落或側邊以調整大小，圓形手柄以旋轉；文字會縮小以適應。每個框可設定：字型、顏色、輪廓、全部大寫、陰影、對齊方式、透明度。
- **更多工具：** **+ 圖片**、**繪圖**、**間距**（圖片周圍的空白條）、**旋轉** 和鏡像、**✂ 裁剪**（拖曳框選，或選擇自由、1:1、4:3、16:9 或 9:16；**切掉純色邊緣** 會修剪空白邊界）、復原 / 重做、縮放。
- **動態迷因：** GIF（以及動態 WebP 和 PNG）在編輯器中會繼續播放，可以作為圖片本身，也可以疊加在上面。**GIF** 中有播放、開始與結束、速度、大小（**小於 10 MB** 適合 Discord）以及 **變成靜止圖片**；文字可以只在一段時間內顯示。**儲存 GIF** 在你的裝置上產生檔案。**複製**會把它放到剪貼簿，可直接貼到聊天中（Windows；Linux 需要 `wl-clipboard` 或 `xclip`）。
- **✂️ 擦除與剪切：** 移除背景或擦除物件，使用兩個在 **您的裝置上** 運行的小型開放 AI 模型。第一次時，應用程式會在下載前詢問（見 *它發送什麼*）；**取消** 不會下載任何內容。
- **🔍 更清晰的複製：** 透過您選擇的反向圖片搜尋引擎，在網路上找到您圖片最大、最清晰的複製版本。在您選擇之前不會勾選任何引擎（見 *它發送什麼*）。如果引擎拒絕搜尋、要求機器人檢查或無法連線，應用程式會說明（例如 *"TinEye 拒絕了搜尋 (錯誤 405)"*），而不是「未找到」。
- **清單：** 把清單變成適合聊天的小而清晰的圖片。輸入各行，或使用 **貼上…**（每行一個名稱，或整篇貼文：會讀取標題、小標題、名稱、小字、數量、順序和備註）。各區段可以上下排列或並排，每個區段有自己的符號和顏色。選擇版面（單行、兩行、卡片、標籤、僅名稱）、1 到 4 欄、字型、顏色和外框，或按 **🎲 給我驚喜** 使用 100 種現成設計之一（不用 AI，不連網）。**複製圖片**、**儲存** 或 **複製為文字**；**復原** 也能找回已刪除的清單，**保留此外觀** 會把樣式留給下一個清單。選擇了 AI 後，**✨ 產生外觀** 和 **✨ AI 驚喜** 會為您設計。**+ 行**、**+ 子行** 和 **+ 區段** 可以手動建立清單，拖曳 ⋮⋮ 可以把任何內容移到別處，**每行長度** 決定何時換行。
- **輸出：** **⧉ 新版本**、**儲存**（PNG、JPG 或 GIF）、**複製**（Windows 和 Linux）、**分享**（Android）。
- **草稿：** 每個變更都會保留，因此未完成的迷因在關閉後會回來。已儲存的迷因保留在 **我的迷因** 中（在電腦上：帶有大型預覽的表格），隨時可以再次修改。按圖片預覽以放大查看。
- **從外部開啟圖片：** 使用 aGoldenMeme 開啟圖片（或將其拖曳到 .exe 上），即使應用程式已經開啟也可以。
- **在電腦上：** 範本在左側，迷因在中間，文字框在右側。分頁位於頂部列，設定和應用程式開啟時檢查更新在右側；當文字較大時，頂部列保持為一行（應用程式自有的項目會先縮短，然後應用程式開啟時檢查更新和設定變成圖示）。
- **設定：** 在寬視窗中，每個群組都是一張卡片，分為 2 或 3 欄，頂部有一個搜尋框（它也能找到近似匹配），底部橫跨更新和危險區。**應用程式位置** 顯示 .exe（AppImage），並帶有 **顯示** 和 **移動…**（使用 Windows 啟動，快捷方式會跟隨）。
- **備份（選填，關閉）：** 設定旁邊的儲存圖示。應用程式設定的副本（您的金鑰僅在密碼鎖定的副本中）會傳送到您選擇的位置：**資料夾**（OneDrive、Google Drive 或 Dropbox 資料夾也可用）、**USB 隨身碟**（插入時複製）或 **WebDAV / Nextcloud**（僅在網際網路開啟時），每次變更、每天一次或僅在您按下時。**用密碼鎖定** 會加密副本（AES-256-GCM，金鑰來自您的密碼，使用 scrypt）；**比較** 顯示差異，而恢復副本僅寫入應用程式自有的設定名稱。在 Android 上：您選擇的資料夾或 WebDAV / Nextcloud，每份副本也會保存在應用程式內。
- **記錄：** 應用程式僅在本機保留一份簡短的自身錯誤清單（`Settings\logs\errors.txt`，最多 512 KB，保留一個較舊的檔案；重設會清空它）。不會發送任何內容。**匯出我的記錄** 會先移除個人詳細資訊（您的使用者名稱、此電腦的名稱、您的主資料夾、電子郵件和網際網路位址、金鑰）後儲存副本，並在儲存前顯示它。
- **觸控螢幕：** 向左或向右滑動以切換分頁（在 Android 上也可沿著底部的分頁列滑動）。
- **更新：** *應用程式開啟時檢查更新*（Android：向下拉）；僅在您按下更新時安裝。*應用程式開啟時檢查更新* 是選填的。*當我按下應用程式開啟時檢查更新時立即安裝*（設定 → 更新，關閉）會安裝您啟動的檢查所找到的版本。
- **您的外觀：** 淺色、深色和 AMOLED 主題、文字大小、動態效果、系統匣選項和 *使用 Windows 啟動*（Linux：*登入時啟動*），全部關閉。在 Linux 上，系統匣圖示需要 AppIndicator 支援（在 GNOME 上，需要擴充功能）。

**一切預設為關閉。** 設定中的每個開關在您首次開啟應用程式時皆為關閉狀態，且除非您按下某個項目，否則應用程式不會連線至網路。主題會遵循您裝置的淺色／深色設定，直到您自行選擇為止。
文字框樣式（全部大寫、外框、陰影）、儲存為 JPG、更銳利的小迷因、範本建議以及「Made with」連結也預設為關閉。**設定 → AI/網際網路：** **網際網路** 預設為關閉，而 **誰來回答 ✨** 預設為 **關閉**。**備份** 為關閉。日誌僅儲存於此電腦上。

## 下載並執行

### Windows 10 / 11 (64-bit)
1. 從 [latest release](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) 下載 **`aGoldenMeme.exe`**。
2. 執行它。無需安裝。
3. 該檔案未進行程式碼簽章（這每年都需要費用），因此 Windows 可能會顯示 *"Windows protected your PC"*：請點擊 **More info → Run anyway**。若要確認該檔案確實是由此程式碼建置而成，請參閱 [Checking it yourself](#checking-it-yourself)。

### Linux (64-bit)
1. 從[最新發布版本](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest)下載 **`aGoldenMeme.AppImage`**。
2. 使其可執行：右鍵 → 屬性 → *允許將檔案執行為程式*，或執行 `chmod +x aGoldenMeme.AppImage`。
3. 開啟它。無需安裝，也無需管理員權限。如果無法開啟，請從終端機啟動以查看原因；某些系統需要 FUSE 2 才能執行 AppImage（Ubuntu 24.04 或更新版本：`sudo apt install libfuse2t64`）。

### Android 10 或更新版本
1. 在您的手機上，從[最新發布版本](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest)下載 **`aGoldenMeme.apk`**。
2. 開啟檔案，並在 Android 詢問時允許您的瀏覽器安裝應用程式。
3. 安裝。更新僅來自此儲存庫。

或者，您可以從 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 安裝，該工具會安裝並更新所有 aGolden 應用程式。

.exe 和 AppImage 可從您放置它們的任何資料夾執行，且您可以隨時移動它們：應用程式保留的內容位於其自身的資料夾中（請參閱[它存放資料的位置](#where-it-keeps-things)），絕不會放在其旁邊。

## 資料存放位置

- **Windows：** 應用程式保留的所有內容都位於您 Windows 帳戶中的單一資料夾 `C:\Users\<you>\aGolden\aGoldenMeme`：
  `Settings`（草稿、我的迷因、我的範本、最愛、其設定、下載後的 AI 模型、若您添加的任何 AI 金鑰、包含應用程式自身錯誤清單的 `logs`）、`Files`（您儲存的迷因，除非您選擇其他資料夾），以及若應用程式需要輔助程式，則為 `bin`（每次啟動前都會針對其
  SHA-256 進行檢查；不會從任何暫存資料夾執行任何內容）。只有您的帳戶可以開啟它，因此共用電腦上的每個帳戶都有其專屬資料夾。
- **Linux：** 相同，位於 `~/aGolden/aGoldenMeme`。
- **Android：** 設定與金鑰保留在應用程式內部；您儲存的檔案會放入 `Documents/aGoldenApps/aGoldenMeme`（舊資料夾會一次性移至該處；若 Android 不允許移動的檔案則保留在原位）。
- **.exe（或 AppImage）可放在任何資料夾**，且您可以隨時移動它：沒有任何內容依賴其所在位置。它絕不會自行移動。
- **來自較早版本：** 其設定會一次性從 `%APPDATA%\aGoldenMeme`（Linux 為 `~/.config/aGoldenMeme`）移至此處；
  只有在複製經過檢查後，舊資料夾才會被移除。若較早版本使用的檔案資料夾仍包含檔案，則會繼續使用該資料夾（沒有任何內容會自行移動）。
- **金鑰與密碼（您的 AI 金鑰，以及 WebDAV 與備份密碼）會以加密方式保存：** 在 Windows 上使用 Windows 針對您帳戶的自身保護機制（DPAPI），在 Linux 上使用系統金鑰環（若無金鑰環：僅在應用程式執行期間有效，因此您下次需重新輸入），在 Android 上使用 Android Keystore。
  較早版本以純文字保存的金鑰，會在首次讀取時被加密。

**設定 → 儲存中 → 變更…** 可選擇其他資料夾；**使用預設值** 可返回預設設定。當您變更時，應用程式會詢問是否要移動已儲存的內容：不會從您選擇的資料夾移動任何內容（僅從其自身的 Files 資料夾移動）；該資料夾中的其他內容會保留，且若其中沒有其自身的內容，則不會詢問。設定 → **應用程式位置** 會顯示應用程式本身的位置，並提供 **顯示** 與 **移動…** 選項。

## 它會存取您電腦上的哪些內容

### Windows
| | |
|---|---|
| **讀取** | 您開啟、貼上或拖曳放入的圖片。 |
| **來自 aGoldenHub 的備註** | 當應用程式執行時，它會大約每秒檢查兩次其自身 `Settings` 資料夾中的兩個小型備註檔案：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、解除安裝或關閉應用程式之前留下，或由此應用程式的第二個副本在您選擇其 **強制關閉** 時留下（已開啟的副本則以正常方式結束），以及 `raise.txt`，由 aGoldenHub 在您於該處點擊應用程式且其已開啟時留下（它會切換到前景）。應用程式會刪除該備註且不從中讀取任何內容；它也會在啟動時刪除殘留的備註。沒有任何內容會上傳至網路。 |
| **寫入** | `C:\Users\<you>\aGolden\aGoldenMeme\Files`（已儲存的迷因）和 `C:\Users\<you>\aGolden\aGoldenMeme\Settings`（草稿、我的迷因、我的範本、收藏、設定、一旦下載的 AI 模型、如果您添加的任何 AI 金鑰，已加密，以及 `logs`：應用程式自身的錯誤清單）。 |
| **對 Windows 的變更** | 僅當您開啟 *隨 Windows 啟動* 時：使用者啟動清單中的一個項目（工作管理員 → 啟動應用程式），關閉時會移除。 |
| **管理員權限** | 從不要求。 |

### Linux
| | |
|---|---|
| **Reads** | 您開啟、貼上或拖曳放入的圖片。 |
| **Writes** | `~/aGolden/aGoldenMeme/Settings`（草稿、我的迷因、我的範本、收藏、設定、下載後的 AI 模型、若您添加的任何 AI 金鑰（已加密），以及 `logs`：應用程式自身的錯誤清單），以及 `~/aGolden/aGoldenMeme/Files`（已儲存的迷因）。當您選擇的更新正在安裝時：新的 `.AppImage` 會下載到您正在執行的檔案旁邊，並覆蓋重命名。 |
| **Changes to your system** | 僅當您開啟 *Start when I sign in* 時：`~/.config/autostart` 中會有一個檔案，關閉時會移除。 |
| **Administrator rights** | 從不要求。 |

### Android
| | |
|---|---|
| **讀取** | 您開啟、貼上或分享給它的圖片。 |
| **寫入** | `Documents/aGoldenApps/aGoldenMeme`（已儲存的迷因）及其自身的私人儲存空間。僅在開啟備份時：在您選擇的資料夾中保存設定副本。 |
| **權限** | 網路；安裝其自身的更新（Android 會詢問）。 |

## 它透過網路傳送什麼

**本身：** 什麼都不傳送。它只會在您按下 *Check for updates*（Windows 和 Linux；或在 Android 上向下滑動）時檢查更新，或者如果您開啟 *應用程式開啟時檢查更新*，則每次開啟時都會檢查。它從不自動安裝：您需要按下 更新，除非您開啟 *按下 Check for updates 時立即安裝*（這樣您啟動的檢查就會安裝它找到的內容）。

- **在 Windows 上，** 內建拼字檢查器是關閉的，因此應用程式開啟時不會下載任何拼字字典。

其他所有操作僅在您使用該功能時發生：

- **範本（在開啟之前為關閉狀態）：** `api.imgflip.com`、`i.imgflip.com`、`imgflip.com`：透過 *顯示熱門範本* 顯示的熱門清單與圖片，以及透過 *在編輯器中顯示相關範本* 顯示的編輯器內相關範本。不會傳送任何您的資料。
- **您選擇的 AI**（設定 → AI/網際網路，預設為關閉），僅用於 **✨ 詢問 AI**、「更多類似項目」以及 *使用 AI 進行「更多類似項目」和相關範本*：您輸入的內容以及範本圖片的小尺寸副本，並附上您的金鑰。**Claude：** `api.anthropic.com`；**OpenRouter：** `openrouter.ai`；**其他服務：** 您輸入的地址；**在此電腦上 (Ollama)：** `127.0.0.1:11434`，這永遠不會離開您的電腦。在 **清單** 中，✨ 產生外觀和 ✨ AI 驚喜會傳送您描述的外觀、清單目前的外觀、行數和文字長度；絕不傳送名稱、小字或標題。
- **WebDAV / Nextcloud**，僅當您開啟了使用 WebDAV 位置的備份且網際網路已開啟時：備份副本，傳送至您輸入的地址。
- **✂️ 擦除與剪切：** 第一次時，應用程式會詢問 *「這會從 huggingface.co 下載約 72 MB，僅需一次。繼續嗎？」*。只有在按下 **下載** 後，它才會從 `huggingface.co`（由其檔案主機 `us.aws.cdn.hf.co` 提供）取得背景移除工具 *briaai/RMBG-1.4*（約 44 MB）和橡皮擦 *MI-GAN*（約 28 MB），並保留它們，之後不再詢問。**取消** 不會下載任何內容。AI 引擎本身（ONNX Runtime Web）已內建於應用程式中。您的圖片會保留在您的裝置上。
- **🔍 更清晰的複製：** 僅在您按下時：**您的圖片**（最多 1400 px 的副本）只會傳送至您在設定中勾選的搜尋引擎（Yandex、Google Lens、Bing、TinEye（透過其結果地址，`tineye.com/api/v1/result_json/`）、SauceNAO、IQDB；最初未勾選任何項目）。然後會開啟並下載它們找到的頁面和圖片，以與您的進行比較。
- **網頁上的 GIF：** 當你貼上或拖入在瀏覽器中複製的 GIF 或其連結，並且網際網路已開啟時，圖片會從該網頁的位址取得。不會傳送你的任何內容。
- **更新檢查：** `github.com`：此儲存庫的「最新發布」地址指向的位置（即最新版本），以及當您按下更新時的檔案純下載連結。GitHub 不會將這兩者計入其每小時限制；如果它顯示「過多」，應用程式會告訴您何時可以重試。

- **aGoldenHub 卡片和列**（設定 → aGoldenHub）：卡片顯示另一個公開的 aGolden 應用程式，並附有一個連結至
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)；**在應用程式底部顯示 aGoldenHub 列**（最初為關閉）會新增一個可瀏覽它們的列。兩者都是
  純連結：在點擊其中一個之前，不會載入或傳送任何內容。

以上就是程式碼中完整的位址清單。沒有帳號、沒有廣告、沒有分析功能，也沒有日誌伺服器。如果您新增了 AI 金鑰，它將保留在您的裝置上，並僅傳送至其對應的 AI 服務。

## 彈出視窗與命令視窗

每個問題與訊息都是應用程式自身的彈出視窗，並具有其獨特的外觀。命令視窗僅在兩種情況下顯示，且應用程式內的彈出視窗會先說明此事及其功能：當更新正在安裝時（**Update to v…**、**Force update**，或**Install right away when I press Check for updates**：Windows 自身的命令提示字元會等待應用程式關閉，將新版本置換舊的 .exe，重新開啟應用程式並自行關閉），以及在危險區域中的 **Reset the app** / **Uninstall**（在應用程式關閉後完成任務）。

**Force close**（當已開啟一份副本時再開啟第二份副本時會提供）：如果已開啟的副本以管理員身份執行且 Windows 拒絕關閉它，彈出視窗會說明此情況並先行詢問。只有在按下 **Yes** 後，應用程式才會啟動一次 Windows PowerShell（無視窗），向 Windows 請求管理員權限（Windows 會顯示其自身的詢問）並關閉該副本；不會執行任何其他操作。**No** 則保持一切不變。

**Quit …?** 詢問（在 **Ask before quitting** 開啟時顯示）有一個 **Don't ask again** 方框：勾選它並按下 **Quit** 會關閉 **Ask before quitting**，而設定會將其重新開啟。其他彈出視窗沒有此類方框；危險區域以及任何移動或刪除檔案的操作都會每次詢問。

## 自行驗證

- **程式碼：** 應用程式執行的所有內容都在此儲存庫中（Windows 和 Linux 使用 `desktop/` 和 `web/`，Android 使用 `android/`）。
- **由 GitHub 建置：** 每個版本都是由 GitHub Actions 從這段程式碼（[`​.github/workflows/build.yml`](.github/workflows/build.yml)）在 GitHub 自己的機器上建置而成；沒有任何內容是手動上傳的。每個版本都會標註 commit 並連結到確切的建置。
- **簽章證明：** GitHub 會為每個檔案是由哪個建置產生的記錄簽章。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenMeme.exe -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.apk -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.AppImage -R SirGoldenTaco/agoldenmeme-public
  ```

- **SHA-256 與 VirusTotal：** 每個版本都會列出每個檔案的 SHA-256，並連結其 VirusTotal 掃描結果（約 70 個防毒引擎）。
- **無日誌伺服器：** 應用程式沒有用於傳送日誌或報告的地址。
- **Android 簽章金鑰** 僅屬於 aGolden 公開版本；其憑證未命名任何個人（`CN=aGolden public edition`）。
- **自行建置：** fork 此儲存庫並執行 *Build apps* 工作流程，或在您的電腦上：

  Windows（Node.js 22）：

  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

  Linux（Node.js 22）：

  ```
  cd desktop
  cp -r ../web web
  npm install
  npm run dist:linux
  ```

  Android（JDK 17、Android SDK、Gradle 8.9）：

  ```
  cd android
  gradle :app:assembleRelease
  ```

## 移除它

> ⚠️ **Reset the app** 和 **Uninstall** 無法復原：它們會刪除您的草稿、**我的迷因**、**我的範本**、收藏項目、已下載的 AI 模型及其設定，包括您的 AI 金鑰和錯誤日誌。**您儲存的檔案會保留**，除非您勾選下方的方框；備份的副本（`Backups` 以及您選擇的儲存位置）也會保留：如果您希望它們消失，請自行刪除。

**從應用程式內：** 設定 → **Danger zone**（深紅色，預設摺疊，需展開）。按三下按鈕後，應用程式會再次詢問，並顯示精確列出哪些內容會被移除、哪些會保留；除非您點選「是」，否則不會有任何動作。

- **Reset the app** 會清空其 `Settings` 資料夾並重新開啟它。
- **Uninstall** 會移除其 `Settings` 和 `bin`、捷徑以及隨 Windows 啟動的設定（Linux：登入時啟動），然後告知您 .exe 的位置（僅當它位於應用程式資料夾內時才會一併刪除；否則請自行刪除）。**您儲存的迷因會保留**，除非您勾選 **Also delete my saved files (N files, X MB)**（預設未勾選）。您自行選擇的資料夾永遠會保留。應用程式資料夾僅在內部沒有剩餘內容時才會被移除。

**手動操作：**

**Windows：** 關閉它（包括從系統匣關閉），然後刪除您放置的 `aGoldenMeme.exe`，接著刪除 `C:\Users\<you>\aGolden\aGoldenMeme`（其 `Files` 資料夾包含您儲存的內容：如果您想保留，請保留它）。如果您啟用了 *Start with Windows*，請先將其關閉。

**Linux：** 關閉它（包括從系統匣關閉），然後刪除 `aGoldenMeme.AppImage`，接著刪除 `~/aGolden/aGoldenMeme`。如果您啟用了 *Start when I sign in*，請先將其關閉（或刪除 `~/.config/autostart` 中的相關檔案）。儲存在系統金鑰圈中的金鑰會一直保留，直到您使用桌面環境的金鑰圈應用程式將其移除為止。

**Android：** 設定 → Danger zone → **Uninstall**（帶有相同的方框：當勾選時，您在 `Documents/aGoldenApps/aGoldenMeme` 中儲存的檔案會立即被刪除，即使您隨後取消 Android 自身的解除安裝），或像任何其他應用程式一樣解除安裝它（長按圖示 → Uninstall）：其設定和金鑰會隨之移除；您在 `Documents/aGoldenApps/aGoldenMeme` 中儲存的檔案會保留。

## 備註

- Windows 10 / 11 (64-bit)、Linux (64-bit) 以及 Android 10 或更新版本。
- 熱門模板是其他人的圖片，顯示自 imgflip.com；分享時請尊重其權利。
- `web/fonts` 中的字體為開放字體（SIL Open Font License，請參閱 `web/fonts/LICENSES.txt`）。
- `web/ort` 中的 AI 引擎為 ONNX Runtime Web（MIT 授權條款，請參閱 [ONNXRUNTIME-LICENSE.txt](ONNXRUNTIME-LICENSE.txt)）。
- 這是一個業餘專案，原樣提供，不附帶任何保證。
- 發現錯誤？[開啟一個 issue](../../issues/new/choose)（請不要包含個人資訊）。有安全問題？請參閱 [SECURITY.md](.github/SECURITY.md)。在應用程式中：**設定 → 提出建議或回報錯誤**（會開啟此頁面；應用程式本身不傳送任何內容）。

## 變更內容

請參閱 [CHANGELOG.md](CHANGELOG.md)。每個版本也會列出自上一個版本以來變更的檔案，並附上逐行比較的連結。

## 授權

[MIT](LICENSE).

## 關於

在 Windows、Linux 和 Android 上製作迷因，風格類似 imgflip 的生成器：模板、文字、圖片、繪圖。無需帳號，無追蹤。
