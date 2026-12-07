<!-- source-sha256: b27367153dd1f5dca47d83ebcba23bef2948785e5b0d5a867fd521d37c8d4fdc -->
> 本页面为机器翻译，可能存在错误。以英文页面为准：[README.md](README.md)

# aGoldenMeme

在 Windows、Linux 和 Android 上制作表情包，风格类似于 imgflip 的生成器。

免费且开源。 下载内容由 GitHub 从此仓库中的代码构建而成，您可以自行检查（请参阅[自行检查](#checking-it-yourself)）。

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 种语言：英语、法语、西班牙语、德语、葡萄牙语（巴西）、意大利语、荷兰语、波兰语、俄语、
乌克兰语、土耳其语、日语、韩语、简体中文和繁體中文。除了英语之外，所有语言都是使用本地 AI 模型翻译的，然后
进行了检查：少数行可能仍然是英文，或者读起来可能有些生硬。欢迎提交更正（打开 issue）。

该应用会以您设备的语言打开（如果设备有），否则以英文打开。**设置 → 语言** 可以随时更改它：一个可以折叠的菜单，带有搜索框，每种语言都以其自身名称书写。所有文本都在应用本身中 (`web/lang/`)：没有任何内容在线翻译，也没有任何内容被下载。

## 特别感谢

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 人工智能，测试与想法
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人工智能，测试与想法
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人工智能，测试与想法
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人工智能，测试与想法

## 预览

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-editor-dark.png"><img src="docs/screenshots/meme-editor-dark.png" width="420" alt="The editor"></a><br><b>编辑器</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-editor-light.png"><img src="docs/screenshots/meme-editor-light.png" width="420" alt="Light theme"></a><br><b>浅色主题</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-settings-dark.png"><img src="docs/screenshots/meme-settings-dark.png" width="420" alt="Settings (every option)"></a><br><b>设置（所有选项）</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-phone-amoled.png"><img src="docs/screenshots/meme-phone-amoled.png" width="220" alt="On Android (AMOLED)"></a><br><b>在 Android (AMOLED) 上</b></td></tr>
</table>

<sub>这些截图是使用此代码制作的应用界面（名称旁边的 *Web* / *Android* 标签是它们所处的预览模式）。显示的是空白画布，而不是流行的模板，因为那些图片属于其他人。</sub>

## 首次启动

首次打开 (以及更新后的一次)，一个简短的 **开始设置** 将逐屏浏览每个设置。除非您更改它，否则没有任何更改；**跳过开始设置** 会保持所有设置不变，而 设置 → 开始设置 → **重新运行开始设置** 会再次显示它。**退出前询问** (设置，关闭) 会先询问关闭和退出按钮。

## 它能做什么

- **从任何地方开始：** 一个流行的模板（或 🎲 随机；流行的模板来自 imgflip.com，默认关闭，直到你开启 *显示流行的模板*），你自己的图片，粘贴或共享的图片，一个空白画布（正方形、宽屏、高屏或故事模式，白色或黑色），或一个 **Collage**。 将任何图片保存为 **My templates** 中的一个；★ 收藏夹。
- **查找模板：** 按名称搜索，或描述这个梗，然后 **✨ 询问 Claude**（可选，需要你自己的 Claude API 密钥）。
- **AI 默认隐藏，直到你想要它。** 设置 → **显示 AI 功能** 默认关闭：直到你开启它，应用程序的任何地方都不会显示关于 AI 的信息，每个 AI 设置都关闭，并且没有任何内容会被发送到 AI。
- **文本框：** 拖动移动，拖动角或侧面调整大小，圆形手柄旋转；文本缩小以适应。 每个框：字体、颜色、轮廓、全部大写、阴影、对齐方式、透明度。
- **更多工具：** **+ Picture**，**Draw**，**Space**（图片周围的空白条），**Turn** 和镜像，撤销/重做，缩放。
- **✂️ 擦除 & 抠图：** 移除背景或擦除内容，使用两个小型开源 AI 模型在 **你的设备上** 运行。 首次使用时，应用程序会询问是否下载它们（参见 *What it sends*）；**Cancel** 不会下载任何内容。
- **🔍 更清晰的副本：** 通过你选择的反向图像搜索引擎，在网络上找到你图片最大、最清晰的副本。 在你选择它们之前，默认不选中任何一个（参见 *What it sends*）。 如果搜索引擎拒绝搜索、要求机器人验证或无法访问，应用程序会告知你（例如 *"TinEye refused the search (error 405)"*），绝不会显示“未找到任何内容”。
- **输出：** **⧉ New version**，**Save**（PNG 或 JPG），**Copy**（Windows 和 Linux），**Share**（Android）。
- **草稿：** 每次更改都会被保存，因此未完成的梗会在关闭应用程序后返回。 保存的梗会保存在 **My memes** 中，随时可以再次更改。
- **更新：** *检查更新*（Android：下拉）；仅在你按下更新时安装。 *应用程序打开时检查更新* 是可选的。 *当我按下检查更新时立即安装*（设置 → Updates，默认关闭）会安装你启动的检查找到的版本。
- **你的外观：** 浅色、深色和 AMOLED 主题，文本大小，托盘选项和 *Start with Windows*（Linux：*Start when I sign in*），全部默认关闭。 在 Linux 上，托盘图标需要 AppIndicator 支持（在 GNOME 上，一个扩展）。

**一切从开始。** 首次打开时，设置中的所有开关都是关闭的，并且在您按下任何内容之前，该应用不会联网。主题会跟随您设备的浅色/深色设置，直到您选择一个。
文本框样式（全部大写、轮廓、阴影）、保存为 JPG、更清晰的小模因和模板建议也处于关闭状态。

## 下载并运行

### Windows 10 / 11 (64 位)
1. 从 [最新发布](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) 下载 **`aGoldenMeme.exe`**。
2. 运行它。无需安装。
3. 该文件未进行代码签名（每年都需要为此付费），因此 Windows 可能会显示 *"Windows 保护了您的电脑"*：点击 **更多信息 → 仍然运行**。为了确保该文件确实是由此代码构建的，请参阅 [自行检查](#checking-it-yourself)。

### Linux (64 位)
1. 从 [最新发布](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) 下载 **`aGoldenMeme.AppImage`**。
2. 赋予其可执行权限：右键单击 → 属性 → 允许将文件作为程序执行，或 `chmod +x aGoldenMeme.AppImage`。
3. 打开它。无需安装，不需要管理员权限。如果无法打开，请从终端启动以查看原因；某些系统需要 FUSE 2 才能运行 AppImages（Ubuntu 24.04 或更新版本：`sudo apt install libfuse2t64`）。

### Android 10 或更新版本
1. 从您的手机上的 [最新版本](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) 下载 **`aGoldenMeme.apk`**。
2. 打开它，并在 Android 询问时允许您的浏览器安装应用。
3. 安装。更新仅从此仓库获取。

或者从 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 安装，它可以安装和更新所有 aGolden 应用。

`.exe` 和 AppImage 可以在您放置它们的任何文件夹中运行，并且您可以随时移动它们：应用保存的内容在其自身的文件夹中 (请参阅 [它存储位置](#where-it-keeps-things))，绝不在其旁边。

## 它将内容存储在哪里

- **Windows:** 应用存储的所有内容都在您 Windows 帐户的一个文件夹中，`C:\Users\<you>\aGolden\aGoldenMeme`：
  `Settings`（草稿、我的表情包、我的模板、收藏夹、其设置、下载的 AI 模型、如果您添加了 Claude 密钥）、`Files`（您保存的表情包，除非您选择另一个文件夹）以及，如果应用需要辅助程序，`bin`（每次启动前都会检查其
  SHA-256；没有任何内容从临时文件夹运行）。只有您的帐户才能打开它，因此共享电脑上的每个帐户都有自己的文件夹。
- **Linux:** 相同，位于 `~/aGolden/aGoldenMeme`。
- **Android:** 设置和密钥保留在应用内部；您保存的文件将转到 `Documents/aGoldenApps/aGoldenMeme`（旧文件夹将被移动一次；Android 不允许移动的文件将保持在其原始位置）。
- **.exe（或 AppImage）可以位于任何文件夹中**，您可以随时移动它：没有任何内容依赖于它的位置。它永远不会
  自行移动。
- **从早期版本迁移：** 其设置将从 `%APPDATA%\aGoldenMeme`（Linux `~/.config/aGoldenMeme`）移动到此处；
  只有在复制检查通过后才会删除旧文件夹。早期版本使用的仍然包含文件的文件文件夹将继续使用（没有任何内容自行移动）。
- **密钥（您的 Claude API 密钥）以加密方式保存：** 在 Windows 上，使用 Windows 为您的帐户提供的保护（DPAPI），在 Linux 上，使用
  系统密钥环（如果没有密钥环：仅在应用运行时，因此您下次需要重新输入），在 Android 上，使用 Android 密钥库。
  早期版本以明文保存的密钥将在首次读取时进行加密。

**设置 → 保存 → 更改…** 选择另一个文件夹；**使用默认值** 返回。更改后，应用会询问是否要移动已保存的内容：没有任何内容从您选择的文件夹移动（仅从其自身的 Files 文件夹移动）；该文件夹中的任何其他内容都保持不变，如果它没有自己的内容，则不会询问任何内容。设置 → **此应用的文件夹** → **打开** 显示应用本身的位置。

## 它在您的电脑上触及的地方

### Windows
| | |
|---|---|
| **读取内容** | 您打开、粘贴或拖放的图片。 |
| **来自 aGoldenHub 的说明** | 在应用程序运行时，它大约每两秒钟会检查其自身 `Settings` 文件夹中的两个小注释文件：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、卸载或关闭应用程序之前，或当您选择其 **强制关闭** 时（打开的副本然后正常退出）留下，以及 `raise.txt`，由 aGoldenHub 在您点击应用程序时留下（当它已经打开时，它会移到前台）。该应用程序会删除注释并从中不读取任何内容；它也会在启动时删除残留的注释。没有任何内容会上传到网络。 |
| **写入内容** | `C:\Users\<you>\aGolden\aGoldenMeme\Files`（保存的表情包）和 `C:\Users\<you>\aGolden\aGoldenMeme\Settings`（草稿、我的表情包、我的模板、收藏夹、设置、下载的 AI 模型、如果您添加了 Claude 密钥，则为加密的密钥）。 |
| **对 Windows 的更改** | 仅当您开启 *开机启动* 时：用户启动列表中会添加一项（任务管理器 → 启动应用），关闭时会将其移除。 |
| **管理员权限** | 从不要求。 |

### Linux
| | |
|---|---|
| **读取** | 您打开、粘贴或拖放的图片。 |
| **写入** | `~/aGolden/aGoldenMeme/Settings` (草稿、我的表情包、我的模板、收藏夹、设置、下载的 AI 模型、如果您添加了 Claude 密钥，则为加密密钥)，以及 `~/aGolden/aGoldenMeme/Files` (保存的表情包)。在您选择安装更新时：新的 `.AppImage` 会下载到您正在运行的 `.AppImage` 旁边并覆盖它。 |
| **对您系统的更改** | 仅当您启用 *开机自启动* 时：`~/.config/autostart` 中的一个文件，禁用时会被移除。 |
| **管理员权限** | 从未要求。 |

### Android
| | |
|---|---|
| **读取** | 您打开、粘贴或分享给它的图片。 |
| **写入** | `Documents/aGoldenApps/aGoldenMeme`（保存的表情包）和它自己的私有存储空间。 |
| **权限** | 网络；安装它自身的更新（Android 会询问）。 |

## 它通过互联网发送什么

**默认情况下：** 什么都不发送。它仅在你按下 *检查更新* (Windows 和 Linux；或在 Android 上下拉) 时，或者如果你开启 *应用启动时检查更新*，才会检查更新。它绝不会自行安装：你按下更新，除非你开启 *我按下检查更新时立即安装* (这时你启动的检查会安装找到的内容)。

- **在 Windows 上，** 内置拼写检查器已关闭，因此应用启动时不会下载任何拼写词典。

其他所有操作仅在你使用该功能时发生：

- **模板 (默认关闭，直到你开启它)：** `api.imgflip.com`、`i.imgflip.com`、`imgflip.com`：用于 *显示热门模板* 的热门列表和图片，以及在编辑器中使用 *显示编辑器中的相关模板* 的相关模板。不会发送你的任何内容。
- **✨ 询问 Claude，“更多类似” (可选，默认关闭)：** 你输入的内容和模板图片的副本发送到 `api.anthropic.com`，使用你自己的 Claude API 密钥。
- **✂️ 擦除和剪切：** 第一次使用时，应用会询问 *"这将从 huggingface.co 下载大约 72 MB，是否继续？"*。只有在按下 **下载** 后，它才会获取背景移除器 *briaai/RMBG-1.4* (大约 44 MB) 和橡皮擦 *MI-GAN* (大约 28 MB) 来自 `huggingface.co` (通过其文件主机 `us.aws.cdn.hf.co`)，保存它们，并且不再询问。**取消** 不会下载任何内容。AI 引擎本身 (ONNX Runtime Web) 已经内置到应用中。你的图片保留在你的设备上。
- **🔍 更清晰的复制：** 仅在你按下它时：**你的图片** (最多 1400 px 的副本) 只会发送到你在设置中勾选的搜索引擎 (Yandex、Google Lens、Bing、TinEye (通过其结果地址 `tineye.com/api/v1/result_json/`)、SauceNAO、IQDB；最初没有勾选任何一个)。然后，这些页面和图片会被打开并下载以与你的图片进行比较。
- **更新检查：** `github.com`：指向此仓库的“最新发布”地址 (即最新版本)，以及你按下更新时的文件纯下载链接。GitHub 不会将这两者计入其每小时限制；如果它曾经显示“过多”，应用会告诉你再次尝试的时间。

- **aGoldenHub 卡片和栏** (设置 → aGoldenHub)：该卡片会展示其他公共的 aGolden 应用，并带有指向
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 的链接；**在应用底部显示 aGoldenHub 栏** (默认关闭) 会添加一个贯穿所有应用的栏。两者都是
  纯链接：只有在您点击时才会加载或发送任何内容。

这是代码中包含的完整地址列表。没有账户、没有广告、没有分析，也没有日志服务器。如果您添加了 Claude API 密钥，它将保留在您的设备上，并且仅发送到 `api.anthropic.com` (每次回复会在您自己的 Claude Console 账户中花费几美分)。

## 弹出窗口和命令行窗口

每一个问题和消息都是应用自己的弹出窗口，具有其独特的外观。命令行窗口仅在两种情况下出现，并且应用内的弹出窗口会先告知其作用：在更新安装时（**更新至 v…**、**强制更新**或**当我按下检查更新时立即安装**：Windows 自身的命令行提示符等待应用关闭，将新版本替换旧 .exe 文件，再次打开应用并关闭自身），以及在危险区域进行**重置应用** / **卸载**操作时（在应用关闭后完成任务）。

**强制关闭**（当您打开第二个副本而一个已经打开时提供）：如果打开的副本以管理员身份运行并且 Windows 拒绝关闭它，则会显示一个弹出窗口并首先询问。只有在按下 **是** 之后，应用才会启动 Windows PowerShell 一次，不显示窗口，以向 Windows 请求管理员权限（Windows 会显示其自身的问题）并关闭该副本；不会运行其他任何程序。**否** 将保持所有内容不变。

**退出 …？** 提示（当 **退出前询问** 开启时显示）有一个 **不再询问** 复选框：选中它并按下 **退出** 会关闭 **退出前询问**，而设置可以将其重新开启。没有其他弹出窗口具有此复选框；危险区域以及任何移动或删除文件的操作都会每次询问。

## 自己检查

- **代码：** 应用运行的所有内容都位于此仓库中 (`desktop/` 和 `web/` 用于 Windows 和 Linux，`android/` 用于 Android）。
- **由 GitHub 构建：** 每个版本都是由 GitHub Actions 从此代码构建的 ([`.github/workflows/build.yml`](.github/workflows/build.yml))，在 GitHub 自己的机器上；没有任何内容手动上传。每个版本都会命名提交并链接到确切的构建。
- **签名证明：** GitHub 签署了记录，表明哪个构建创建了每个文件。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenMeme.exe -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.apk -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.AppImage -R SirGoldenTaco/agoldenmeme-public
  ```

- **SHA-256 和 VirusTotal：** 每个版本都会列出每个文件的 SHA-256 值并链接到其 VirusTotal 扫描结果（约 70 个杀毒引擎）。
- **没有日志服务器：** 该应用没有发送日志或报告的地址。
- **Android 签名密钥** 仅属于 aGolden 公开版本；其证书名称不包含任何个人信息 (`CN=aGolden public edition`)。
- **自行构建：** 分叉仓库并运行 *Build apps* 工作流，或在您的电脑上：

  Windows (Node.js 22):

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

Android（JDK 17、Android SDK、Gradle 8.9）：

  ```
  cd android
  gradle :app:assembleRelease
  ```

## 移除它

> ⚠️ **重置应用** 和 **卸载** 无法撤销：它们会删除你的草稿、**我的表情包**、**我的模板**、收藏、下载的 AI 模型和设置，以及你的 Claude 密钥。**你保存的文件会保留**，除非你勾选下面的复选框。

**从应用内：** 设置 → **危险区域**（深红色，默认折叠，打开后可见）。按下按钮 3 次，然后应用会再次询问并显示将删除和保留的内容；除非你确认“是”，否则不会发生任何情况。

- **重置应用** 会清空其 `Settings` 文件夹并重新打开。
- **卸载** 会删除其 `Settings` 和 `bin` 文件夹、快捷方式，以及 Windows 启动项（Linux：登录时启动），然后会告诉你
  `.exe` 文件在哪里（只有当它位于应用的文件夹内时才会被删除；否则你需要手动删除）。
  **你保存的表情包会保留**，除非你勾选 **同时删除我保存的文件 (N 个文件，X MB)**（默认未勾选）。你选择的文件夹始终会保留。应用的文件夹只有在其中没有任何内容时才会删除。

**手动移除：**

**Windows：** 关闭它（包括托盘图标），然后删除你放置 `aGoldenMeme.exe` 的位置，再删除 `C:\Users\<you>\aGolden\aGoldenMeme`
（其 `Files` 文件夹包含你保存的内容：如果你想保留它，请保留它）。如果你启用了 *开机启动*，请先关闭它。

**Linux：** 关闭它（包括托盘图标），然后删除 `aGoldenMeme.AppImage`，再删除 `~/aGolden/aGoldenMeme`。如果你启用了 *登录时启动*，
请先关闭它（或删除其在 `~/.config/autostart` 中的文件）。存储在系统密钥环中的密钥会一直保留在那里，直到你使用桌面密钥环应用将其删除。

**Android：** 设置 → 危险区域 → **卸载**（带有相同的复选框：勾选后，你保存在
`Documents/aGoldenApps/aGoldenMeme` 中的文件会立即删除，即使你随后取消 Android 自身的卸载），或者像卸载任何应用一样卸载它（长按其图标 → 卸载）：它的设置和密钥会随之删除；你保存在
`Documents/aGoldenApps/aGoldenMeme` 中的文件会保留。

## Notes

- Windows 10 / 11 (64 位), Linux (64 位) 和 Android 10 或更高版本。
- 流行的模板来自 imgflip.com 的其他用户图片，分享时请尊重他们的权利。
- `web/fonts` 中的字体是开放字体 (SIL Open Font License，请参阅 `web/fonts/LICENSES.txt`)。
- `web/ort` 中的 AI 引擎是 ONNX Runtime Web (MIT 许可，请参阅 [ONNXRUNTIME-LICENSE.txt](ONNXRUNTIME-LICENSE.txt))。
- 一个业余项目，按原样提供，不提供任何保证。
- 发现错误？[提交问题](../../issues/new/choose) (请勿包含个人信息)。 安全问题？ 请参阅 [SECURITY.md](.github/SECURITY.md)。

## 更新内容

请参阅 [CHANGELOG.md](CHANGELOG.md)。 每次发布还会列出自前一个版本以来更改的文件，并提供到逐行比较的链接。

## Licence

[MIT](LICENSE)。

## About

在 Windows、Linux 和 Android 上制作模因，风格类似于 imgflip 的生成器：模板、文本、图片、绘图。 无需帐户，无需跟踪。
