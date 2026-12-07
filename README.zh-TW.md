<!-- source-sha256: b27367153dd1f5dca47d83ebcba23bef2948785e5b0d5a867fd521d37c8d4fdc -->
> 本頁面為機器翻譯，可能有錯誤。以英文頁面為準：[README.md](README.md)

# aGoldenMeme

在 Windows、Linux 和 Android 上製作迷因，風格類似 imgflip 的產生器。

免費且開源。下載內容由 GitHub 根據此儲存庫中的程式碼建立，您可以自行驗證（請參閱[自行驗證](#checking-it-yourself)）。

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 languages: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. 除了英文之外，所有語言都是使用本地 AI 模型翻譯，然後進行檢查：可能會有幾行文字仍然是英文，或讀起來略顯生硬。歡迎提供更正 (開啟 issue)。

應用程式會以您的裝置語言開啟（如果有的話），否則則以英文開啟。**Settings → Language** 可以隨時更改語言：這是一個可以摺疊的選單，帶有搜尋框，每種語言都以其自身名稱顯示。所有文字都包含在應用程式本身中 (`web/lang/`)：沒有任何內容是在網路上翻譯或下載的。

## 特別感謝

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 人腦、測試與想法
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人腦、測試與想法
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人腦、測試與想法
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人腦、測試與想法

## 預覽

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-editor-dark.png"><img src="docs/screenshots/meme-editor-dark.png" width="420" alt="The editor"></a><br><b>編輯器</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-editor-light.png"><img src="docs/screenshots/meme-editor-light.png" width="420" alt="Light theme"></a><br><b>淺色主題</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-settings-dark.png"><img src="docs/screenshots/meme-settings-dark.png" width="420" alt="Settings (every option)"></a><br><b>設定（所有選項）</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-phone-amoled.png"><img src="docs/screenshots/meme-phone-amoled.png" width="220" alt="On Android (AMOLED)"></a><br><b>在 Android 上 (AMOLED)</b></td></tr>
</table>

<sub>這些螢幕截圖是使用此程式碼製作的應用程式介面（名稱旁邊的小 *Web* / *Android* 標籤是它們被截圖的預覽模式）。顯示的是空白畫布，而不是流行的範本，因為那些圖片屬於其他人。</sub>

## 初次啟動

您第一次開啟 (以及更新後的一次)，一個簡短的 **開始設定** 會逐一瀏覽每個設定。除非您更改，否則不會有任何變更；**跳過開始設定** 會保持所有設定不變，而「設定」→「開始設定」→ **重新執行開始設定** 會再次顯示它。**退出前詢問** (設定，關閉) 會先詢問關閉和退出。

## 它能做什麼

- **從任何地方開始：** 一個熱門範本（或 🎲 隨機；熱門範本來自 imgflip.com，預設關閉 *顯示熱門範本*），您自己的圖片、貼上或分享的圖片、空白畫布（正方形、寬螢幕、高螢幕或故事模式，白色或黑色），或 **拼貼畫**。 將任何圖片儲存為 **我的範本**；★ 收藏夾。
- **尋找範本：** 依名稱搜尋，或描述您的迷因並 **✨ 詢問 Claude**（可選，需要您自己的 Claude API 金鑰）。
- **AI 隱藏起來，直到您需要它。** 設定 → **顯示 AI 功能** 預設關閉：直到您開啟它，應用程式中任何地方都不會顯示關於 AI 的資訊，所有 AI 設定都關閉，且任何內容都不會傳送到 AI。
- **文字方塊：** 拖曳移動，拖曳角落或邊緣調整大小，圓形手柄旋轉；文字會縮小以適應。 每個方塊：字體、顏色、輪廓、全部大寫、陰影、對齊方式、透明度。
- **更多工具：** **+ 圖片**、**繪圖**、**間距**（圖片周圍的空白區域）、**旋轉**和鏡像、復原/重做、縮放。
- **✂️ 擦除與剪切：** 移除背景或擦除內容，使用兩個小型開放式 AI 模型在 **您的裝置** 上執行。 首次使用時，應用程式會詢問是否下載它們（請參閱 *它傳送了什麼*）；**取消** 不會下載任何內容。
- **🔍 更清晰的副本：** 透過您選擇的反向圖片搜尋引擎，在網路上尋找您圖片的最大、最清晰的副本。 在您選擇它們之前，沒有任何引擎會被勾選（請參閱 *它傳送了什麼*）。 如果引擎拒絕搜尋、要求機器人驗證或無法連線，應用程式會告知您（例如 *"TinEye 拒絕搜尋 (錯誤 405)"*），永遠不會顯示“未找到任何內容”。
- **輸出：** **⧉ 新版本**、**儲存**（PNG 或 JPG）、**複製**（Windows 和 Linux）、**分享**（Android）。
- **草稿：** 儲存所有變更，因此未完成的迷因在關閉應用程式後會回到原樣。 儲存的迷因會保留在 **我的迷因** 中，隨時準備好再次編輯。
- **更新：** *檢查更新*（Android：下拉）；僅在按下更新時安裝。 *應用程式開啟時檢查更新* 是可選的。 *按下檢查更新時立即安裝*（設定 → 更新，預設關閉）會安裝您開始檢查找到的版本。
- **您的外觀：** 淺色、深色和 AMOLED 主題、文字大小、托盤選項以及 *開機時啟動*（Linux：*登入時啟動*），全部預設關閉。 在 Linux 上，托盤圖示需要 AppIndicator 支援（在 GNOME 上，需要一個擴充功能）。

**一切從開始。** 首次開啟應用程式時，設定中的所有開關預設關閉，且應用程式在您按下任何按鈕之前不會連線到網路。主題會預設追蹤您裝置的淺色/深色設定，直到您選擇一個為止。
文字方塊樣式（全部大寫、外框、陰影）、另存為 JPG、更清晰的小型迷因以及範本建議也會預設開啟。

## 下載並執行

### Windows 10 / 11 (64 位)
1. 從 [最新版本](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) 下載 **`aGoldenMeme.exe`**。
2. 執行它。無需安裝。
3. 檔案未經過程式碼簽署（每年都需要花錢），因此 Windows 可能會顯示 *"Windows 保護了您的電腦"*：點擊 **更多資訊 → 仍然執行**。 若要確認檔案確實是從此程式碼建構而成，請參閱 [自行檢查](#checking-it-yourself)。

### Linux (64 位)
1. 從 [最新版本](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) 下載 **`aGoldenMeme.AppImage`**。
2. 讓它可執行：右鍵點擊 → 屬性 → 勾選 *允許將檔案作為程式執行*，或 `chmod +x aGoldenMeme.AppImage`。
3. 打開它。無需安裝，不需要管理員權限。如果無法打開，請從終端機啟動以查看原因；某些系統需要 FUSE 2 才能運行 AppImages (Ubuntu 24.04 或更新版本：`sudo apt install libfuse2t64`)。

### Android 10 或更新版本
1. 從您的手機上的 [最新版本](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) 下載 **`aGoldenMeme.apk`**。
2. 打開它，並允許您的瀏覽器在 Android 詢問時安裝應用程式。
3. 安裝。更新僅來自此倉庫。

或者從 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 安裝，它會安裝和更新每個 aGolden 應用程式。

.exe 和 AppImage 可以在您放置它們的任何資料夾中執行，您可以隨時移動它們：應用程式保存的內容在其自己的資料夾中 (請參閱 [儲存位置](#where-it-keeps-things))，永遠不會在其旁邊。

## 檔案儲存位置

- **Windows:** 應用程式儲存的所有內容都在您 Windows 帳戶中的一個資料夾中，`C:\Users\<you>\aGolden\aGoldenMeme`：
  `Settings`（草稿、我的迷因、我的範本、收藏、其設定、下載後的 AI 模型、如果您新增的 Claude 金鑰）、`Files`（您儲存的迷因，除非您選擇另一個資料夾），以及如果應用程式需要輔助程式，`bin`（每次啟動前都會檢查其 SHA-256；沒有任何程式碼會從臨時資料夾執行）。只有您的帳戶才能開啟它，因此共享電腦上的每個帳戶都有自己的資料夾。
- **Linux:** 與 Windows 相同，位於 `~/aGolden/aGoldenMeme`。
- **Android:** 設定和金鑰會保留在應用程式內部；您儲存的檔案會前往 `Documents/aGoldenApps/aGoldenMeme`（較舊的資料夾會移動一次；Android 不允許移動的檔案會保持在原位）。
- **.exe（或 AppImage）可以放在任何資料夾中**，您可以隨時移動它：沒有任何內容取決於它的位置。它永遠不會
  自行移動。
- **從舊版本升級：** 其設定會從 `%APPDATA%\aGoldenMeme`（Linux `~/.config/aGoldenMeme`）移動到這裡一次；
  只有在確認複製後才會移除舊資料夾。舊版本使用的仍然包含檔案的檔案資料夾會繼續使用（沒有任何內容會自行移動）。
- **金鑰（您的 Claude API 金鑰）會加密儲存：** 在 Windows 上使用 Windows 對您帳戶的保護（DPAPI），在 Linux 上使用
  系統金鑰環（沒有金鑰環：僅在應用程式執行期間，因此您下次需要重新輸入），在 Android 上使用 Android 金鑰庫。
  舊版本以明文儲存的金鑰會在第一次讀取時加密。

**設定 → 儲存 → 變更…** 會選擇另一個資料夾；**使用預設值** 會返回。當您變更時，應用程式會詢問是否要移動已儲存的內容：不會從您選擇的資料夾移動任何內容（僅從其自己的 Files 資料夾移動）；該資料夾中的任何其他內容都會保留，如果沒有自己的內容，則不會詢問。設定 → **此應用程式的資料夾** → **開啟** 會顯示應用程式本身的位置。

## 它在您的電腦上觸及的地方

### Windows
| | |
|---|---|
| **讀取** | 您開啟、貼上或拖曳進來的圖片。 |
| **來自 aGoldenHub 的備註** | 當應用程式執行時，它大約每兩秒鐘會在其自己的 `Settings` 資料夾中尋找兩個小備註檔案：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、解除安裝或關閉應用程式之前，或當您選擇其 **強制關閉** 時（開啟的副本會以正常方式退出）留下，以及 `raise.txt`，由 aGoldenHub 在您點擊應用程式時留下（當它已經開啟時，它會移到前景）。應用程式會刪除備註且不從中讀取任何內容；它也會在啟動時刪除剩餘的備註。任何內容都不會上傳到線上。 |
| **寫入** | `C:\Users\<you>\aGolden\aGoldenMeme\Files`（已儲存的迷因）和 `C:\Users\<you>\aGolden\aGoldenMeme\Settings`（草稿、我的迷因、我的範本、收藏夾、設定、下載後的 AI 模型、如果您新增的 Claude 金鑰，已加密）。 |
| **對 Windows 的變更** | 只有當您開啟 *開機時啟動* 時：您使用者帳戶的啟動清單中的一項（工作管理員 → 開啟時執行的應用程式），在您關閉它時會移除。 |
| **管理員權限** | 從未要求。 |

### Linux
| | |
|---|---|
| **讀取** | 您開啟、貼上或拖放的圖片。 |
| **寫入** | `~/aGolden/aGoldenMeme/Settings` (草稿、我的迷因、我的範本、收藏、設定、下載的 AI 模型、如果您新增則為您的 Claude 金鑰，加密)，以及 `~/aGolden/aGoldenMeme/Files` (已儲存的迷因)。在您選擇安裝更新時：新的 `.AppImage` 會下載到您正在執行的檔案旁邊並覆蓋它。 |
| **對您系統的更改** | 只有在您開啟 *登入時自動啟動* 時：`~/.config/autostart` 中的一個檔案，關閉時會移除。 |
| **管理員權限** | 從未要求過。 |

### Android
| | |
|---|---|
| **讀取** | 您開啟、貼上或分享給它的圖片。 |
| **寫入** | `Documents/aGoldenApps/aGoldenMeme`（已儲存的迷因）和其私有儲存空間。 |
| **權限** | 網路；安裝其自身更新（Android 會詢問）。 |

## 它透過網路傳送什麼

**本身而言：**什麼都不傳送。除非您按下 *檢查更新*（Windows 和 Linux；或在 Android 上向下滑動），或每次開啟應用程式且您已開啟 *在應用程式開啟時檢查更新*，否則它僅會檢查更新。它永遠不會自行安裝：您按下更新，除非您開啟 *我按下檢查更新時立即安裝*（然後您啟動的檢查會安裝找到的內容）。

- **在 Windows 上，**內建拼字檢查器已關閉，因此應用程式開啟時不會下載任何拼字字典。

其他所有內容僅在您使用該功能時發生：

- **範本（直到您開啟它們才會啟用）：** `api.imgflip.com`、`i.imgflip.com`、`imgflip.com`：流行的清單和圖片與 *顯示熱門範本*，以及編輯器中的相關範本與 *在編輯器中顯示相關範本*。您的任何內容都不會被傳送。
- **✨ 詢問 Claude，「更多類似的」（可選，預設關閉）：**您輸入的內容和範本圖片的小副本會傳送到 `api.anthropic.com`，以及您自己的 Claude API 金鑰。
- **✂️ 擦除與剪切：**第一次使用時，應用程式會詢問 *"這會從 huggingface.co 下載約 72 MB，是否繼續？"*。只有在按下 **下載** 後，它才會取得背景移除器 *briaai/RMBG-1.4*（約 44 MB）和橡皮擦 *MI-GAN*（約 28 MB）來自 `huggingface.co`（由其檔案主機 `us.aws.cdn.hf.co` 提供），並將它們保留，且不再詢問。**取消** 不會下載任何內容。AI 引擎本身（ONNX Runtime Web）已內建於應用程式中。您的圖片會保留在您的裝置上。
- **🔍 更清晰的複製：**僅在您按下它時：**您的圖片**（最多 1400 px 的副本）僅會傳送到您在設定中勾選的搜尋引擎（Yandex、Google Lens、Bing、TinEye（透過其結果位址 `tineye.com/api/v1/result_json/`）、SauceNAO、IQDB；一開始沒有勾選任何一個）。然後會開啟並下載它們找到的頁面和圖片，以與您的圖片進行比較。
- **更新檢查：** `github.com`：此儲存庫的「最新版本」位址指向的位置（即最新版本），以及您按下更新時的檔案純下載連結。GitHub 不會將這兩個項目計入其每小時限制；如果它曾經顯示「太多」，應用程式會告訴您再次嘗試的時間。

- **aGoldenHub 卡片和欄位** (設定 → aGoldenHub)：卡片會顯示其他公開的 aGolden 應用程式，並提供連結至 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)；**在應用程式底部顯示 aGoldenHub 欄位** (預設關閉) 會新增一個貫穿所有應用程式的欄位。兩者都是
  純粹的連結：只有在您點擊其中一個連結時，才會載入或傳送任何內容。

這是程式碼中所有位址的完整列表。沒有帳戶、廣告、分析或日誌伺服器。如果您新增 Claude API 金鑰，它會停留在您的裝置上，並且僅傳送到 `api.anthropic.com` (每個回答在您自己的 Claude Console 帳戶中花費幾美分)。

## 彈出視窗和命令視窗

每個問題和訊息都是應用程式自己的彈出視窗，具有獨特的外觀。命令視窗僅在兩種情況下顯示，且應用程式內彈出視窗會先告知其作用：在更新安裝時（**更新至 v…**、**強制更新** 或 **按下「檢查更新」時立即安裝**：Windows 自己的命令提示字元會等待應用程式關閉，將新版本置換舊 .exe，重新開啟應用程式並自行關閉），以及在「危險區域」中執行 **重置應用程式** / **解除安裝**（在應用程式關閉後完成任務）。

**強制關閉**（當您開啟第二個副本時，而第一個副本已開啟時提供）：如果開啟的副本以系統管理員身分執行，且 Windows 拒絕關閉它，則會顯示彈出視窗並先詢問。只有在按下 **是** 後，應用程式才會一次性啟動 Windows PowerShell，且不顯示視窗，以向 Windows 請求系統管理員權限（Windows 會顯示自己的問題）並關閉該副本；不會執行任何其他操作。**否** 將保持所有設定不變。

**確認退出…?** 提示（當 **退出前詢問** 已開啟時）有一個 **不再詢問** 核取方塊：勾選它並按下 **退出** 會關閉 **退出前詢問**，而「設定」則會將其重新開啟。沒有其他彈出視窗具有此核取方塊；「危險區域」以及任何移動或刪除檔案的操作都會每次詢問。

## 親自檢查

- **程式碼：** 應用程式執行的所有內容都位於此儲存庫中（Windows 和 Linux 的 `desktop/` 和 `web/`，Android 的 `android/`）。
- **由 GitHub 建置：** 每個版本都是由 GitHub Actions 從此程式碼建置而成 ([`.github/workflows/build.yml`](.github/workflows/build.yml)），在 GitHub 自己的機器上；沒有手動上傳任何內容。每個版本都會命名提交並連結到確切的建置。
- **簽署證明：** GitHub 會簽署記錄，指出哪個建置產生了每個檔案。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenMeme.exe -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.apk -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.AppImage -R SirGoldenTaco/agoldenmeme-public
  ```

- **SHA-256 和 VirusTotal：** 每次發布都會列出每個文件的 SHA-256 並鏈接到其 VirusTotal 掃描（約 70 個防病毒引擎）。
- **沒有日誌伺服器：** 此應用程式沒有任何地址可以發送日誌或報告。
- **Android 簽名金鑰** 僅屬於 aGolden 公開版本；其憑證名稱沒有指定任何人 (`CN=aGolden public edition`)。
- **自行構建：** 分支此倉庫並運行 *Build apps* 工作流程，或在您的電腦上：

  Windows (Node.js 22)：

  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

Linux (Node.js 22)：

  ```
  cd desktop
  cp -r ../web web
  npm install
  npm run dist:linux
  ```

Android (JDK 17、Android SDK、Gradle 8.9)：

  ```
  cd android
  gradle :app:assembleRelease
  ```

## Removing it

> ⚠️ **重置應用程式** 和 **解除安裝** 無法撤銷：它們會刪除您的草稿、**我的迷因**、**我的範本**、收藏、下載的 AI 模型以及其設定，包括您的 Claude 金鑰。**您保存的檔案會保留**，除非您勾選下方方塊。

**從應用程式中：** 設定 → **危險區域**（深紅色，摺疊直到您展開它）。按下按鈕 3 次，然後應用程式會再次詢問並顯示哪些會被刪除以及哪些會保留；除非您說「是」，否則不會發生任何情況。

- **重置應用程式** 會清空其 `Settings` 資料夾並重新開啟它。
- **解除安裝** 會移除其 `Settings` 和 `bin`、其捷徑以及與 Windows 一起啟動（Linux：登入時），然後會告訴您
  `.exe` 檔案的位置（它也只會在位於應用程式資料夾內時被刪除；否則請自行刪除）。
  **您保存的迷因會保留**，除非您勾選 **同時刪除我保存的檔案 (N 個檔案，X MB)**（預設未勾選）。您自行選擇的資料夾永遠會保留。應用程式的資料夾只有在其中沒有任何內容時才會被刪除。

**手動移除：**

**Windows：** 關閉它（包括從工作列），然後刪除您放置的 `aGoldenMeme.exe`，然後刪除 `C:\Users\<you>\aGolden\aGoldenMeme`
（其 `Files` 資料夾包含您保存的內容：如果您想要保留，請保留它）。如果您開啟了 *開機時自動啟動*，請先關閉它。

**Linux：** 關閉它（包括從工作列），然後刪除 `aGoldenMeme.AppImage`，然後刪除 `~/aGolden/aGoldenMeme`。如果您開啟了 *登入時自動啟動*，
請先關閉它（或刪除其在 `~/.config/autostart` 中的檔案）。儲存在您系統金鑰圈中的金鑰將保留在那裡，直到您使用桌面金鑰圈應用程式移除它。

**Android：** 設定 → 危險區域 → **解除安裝**（與相同的方塊：勾選時，您在
`Documents/aGoldenApps/aGoldenMeme` 中保存的檔案會立即刪除，即使您之後取消 Android 自己的解除安裝），或者像解除安裝任何應用程式一樣解除安裝它（長按其圖示 → 解除安裝）：其設定和金鑰會隨之消失；您在
`Documents/aGoldenApps/aGoldenMeme` 中保存的檔案會保留。

## Notes

- Windows 10 / 11 (64 位元), Linux (64 位元) 和 Android 10 或更新版本。
- 熱門範本來自 imgflip.com 的其他使用者圖片，分享時請尊重他們的權利。
- `web/fonts` 中的字體是開放字體 (SIL Open Font License，詳見 `web/fonts/LICENSES.txt`)。
- `web/ort` 中的 AI 引擎是 ONNX Runtime Web (MIT 授權，詳見 [ONNXRUNTIME-LICENSE.txt](ONNXRUNTIME-LICENSE.txt))。
- 這是一個業餘專案，按原樣提供，不提供任何保證。
- 發現錯誤了嗎？[開啟一個 issue](../../issues/new/choose) (請勿包含個人資訊)。 發現安全問題了嗎？請參閱 [SECURITY.md](.github/SECURITY.md)。

## 更新內容

參見 [CHANGELOG.md](CHANGELOG.md)。 每次發布也會列出自前一個版本以來已更改的文件，並提供指向逐行比較的連結。

## Licence

[MIT](LICENSE)。

## About

在 Windows、Linux 和 Android 上製作迷因，風格與 imgflip 的生成器相似：範本、文字、圖片、繪圖。 無需帳戶，無追蹤。
