<!-- source-sha256: c1add89e77b8ad08a844bc9ac0256113990db242ca3660656a09ca005f8ba61f -->
> 本页面为机器翻译，可能存在错误。以英文页面为准：[README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenMeme" width="100%"></p>

# aGoldenMeme

在 Windows、Linux 和 Android 上制作表情包，风格类似于 imgflip 的生成器。

自由且开源。下载版本由 GitHub 基于本仓库中的代码构建，您可以自行验证（参见 [自行验证](#checking-it-yourself)）。

## 语言

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 种语言：English、Français、Español、Deutsch、Português (Brasil)、Italiano、Nederlands、Polski、Русский、Українська、Türkçe、日本語、한국어、简体中文 和 繁體中文。除 English 外，其余语言均由本地 AI 模型翻译并经过检查：少数行可能仍保留为 English 或读起来略显生硬。欢迎提出更正（请提交 issue）。

应用启动时会使用设备语言（若支持），否则使用英语。**设置 → Language** 可随时更改：这是一个可折叠的菜单，带有搜索框，每种语言均以该语言自身的名称显示。所有文本均内置于应用本身（`web/lang/`）：没有任何内容在线翻译，也没有任何内容被下载。

## 特别感谢

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): 人类大脑，测试与创意
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人类大脑，测试与创意
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人类大脑，测试与创意
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人类大脑，测试与创意

## 预览

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-editor-dark.png"><img src="docs/screenshots/meme-editor-dark.png" width="420" alt="编辑器"></a><br><b>编辑器</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-editor-light.png"><img src="docs/screenshots/meme-editor-light.png" width="420" alt="浅色主题"></a><br><b>浅色主题</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-settings-dark.png"><img src="docs/screenshots/meme-settings-dark.png" width="420" alt="设置 （所有选项）"></a><br><b>设置 （所有选项）</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-phone-amoled.png"><img src="docs/screenshots/meme-phone-amoled.png" width="220" alt="在 Android（AMOLED）上"></a><br><b>在 Android（AMOLED）上</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-gif-dark.png"><img src="docs/screenshots/meme-gif-dark.png" width="420" alt="动态表情包（GIF）"></a><br><b>动态表情包（GIF）</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-lists-dark.png"><img src="docs/screenshots/meme-lists-dark.png" width="420" alt="列表"></a><br><b>列表</b></td></tr>
</table>

<sub>这些截图是该应用基于此代码生成的自身界面（其名称旁的小号 *Web* / *Android* 标签表示截图时所使用的预览模式）。图中显示的是空白画布，而非流行模板，因为这些图片属于他人。</sub>

## 首次启动

首次打开时（以及每次更新后），简短的**开始设置**会引导你完成所有设置：这是一条可自由跳转的步骤路径，每个步骤的设置都以大卡片形式呈现，显示你所做的更改，并配有**撤销**、返回和下一步按钮，始终可见。除非你主动更改，否则不会有任何变化；**跳过开始设置**将保持所有设置不变，而 设置 → 开始设置 → **再次运行开始设置** 可重新显示该流程。**退出前询问**（设置，默认关闭）会在点击 X 或退出时先进行确认。

## 功能说明

- **从任意内容开始：** 热门模板（或 🎲 随机；热门模板来自 imgflip.com，在开启 *显示热门模板* 之前处于关闭状态），您自己的图片，粘贴或分享的图片，空白画布（方形、宽幅、竖幅或故事模式，白色或黑色）或 **拼贴**。可将任意图片保存为 **我的模板** 之一；★ 收藏夹。
- **查找模板：** 按名称搜索，或描述表情包并 **✨ 询问 AI**（可选，使用您在 设置 → AI/互联网 中选择的 AI）。
- **AI 和互联网在您想要之前保持关闭。** 设置 → **AI/互联网**：**谁回答 ✨** 初始为 **关闭**（任何地方都没有 ✨ 按钮，永远不会向 AI 发送任何内容），**互联网** 初始为关闭（当它关闭时，热门模板、imgflip 搜索和相关模板、🔍 更清晰的复制以及橡皮擦和背景移除器的首次下载都不会联网，并且应用会说明原因；更新检查有各自的开关）。AI 选项：**Claude**（您自己的密钥），**OpenRouter**（您自己的密钥），**其他服务**（您输入的 OpenAI 兼容地址和密钥）或 **在此电脑上 (Ollama)**，在此模式下没有任何数据离开您的电脑。勾选多个后，每个 ✨ 都会询问由哪一个回答。
- **文本框：** 拖动以移动，拖动角落或边缘以调整大小，拖动圆形手柄以旋转；文本会自动缩小以适应。每个框可设置：字体、颜色、轮廓、全部大写、阴影、对齐方式、透明度。
- **更多工具：** **+ 图片**，**绘制**，**间距**（图片周围的空白条），**旋转** 和镜像，**✂ 裁剪**（拖动框架，或选择自由、1:1、4:3、16:9 或 9:16；**裁掉纯色边缘** 会修剪空白边框），撤销 / 重做，缩放。
- **动态表情包：** GIF（以及动态 WebP 和 PNG）在编辑器中会继续播放，可以作为图片本身，也可以叠加在上面。**GIF** 中有播放、开始和结束、速度、大小（**小于 10 MB** 适合 Discord）以及 **变成静止图片**；文字可以只在一段时间内显示。**保存 GIF** 在你的设备上生成文件。**复制**会把它放到剪贴板，可直接粘贴到聊天中（Windows；Linux 需要 `wl-clipboard` 或 `xclip`）。
- **✂️ 擦除与抠图：** 移除背景或擦除物体，使用两个在 **您的设备上** 运行的小型开放 AI 模型。首次使用时，应用会在下载前询问（参见 *它发送什么*）；**取消** 则不下载任何内容。
- **🔍 更清晰的复制：** 通过您选择的反向图片搜索引擎，在网络上找到您图片最大、最清晰的副本。在您选择之前，没有任何引擎被勾选（参见 *它发送什么*）。如果引擎拒绝搜索、要求机器人验证或无法连接，应用会说明（例如 *"TinEye 拒绝了搜索 (错误 405)"*），而不会显示“未找到”。
- **列表：** 把列表变成适合聊天的小而清晰的图片。输入各行，或使用 **粘贴…**（每行一个名称，或整篇帖子：会读取标题、小标题、名称、小字、数量、顺序和备注）。各部分可以上下排列或并排，每部分有自己的符号和颜色。选择布局（单行、两行、卡片、标签、仅名称）、1 到 4 列、字体、颜色和边框，或按 **🎲 给我惊喜** 使用 100 种现成设计之一（不用 AI，不联网）。**复制图片**、**保存** 或 **复制为文字**；**撤销** 也能找回已删除的列表，**保留此外观** 会把样式留给下一个列表。选择了 AI 后，**✨ 生成外观** 和 **✨ AI 惊喜** 会为您设计。**+ 行**、**+ 子行** 和 **+ 部分** 可以手动搭建列表，拖动 ⋮⋮ 可以把任何内容移到别处，**每行长度** 决定何时换行。
- **输出：** **⧉ 新版本**，**保存**（PNG、JPG 或 GIF），**复制**（Windows 和 Linux），**分享**（Android）。
- **草稿：** 所有更改都会保留，因此未完成的表情包在关闭后仍可恢复。已保存的表情包保留在 **我的表情包** 中（在电脑上：带有大预览的表格），随时可以再次修改。点击图片预览可放大查看。
- **从外部打开图片：** 使用 aGoldenMeme 打开图片（或将其拖放到 .exe 上），即使应用已经打开也可以这样做。
- **在电脑上：** 模板在左侧，表情包在中间，文本框在右侧。标签页位于顶行，右侧有 设置 和 应用启动时检查更新；当文本较大时，顶行保持为一行（应用自身的项目会先缩短，然后 应用启动时检查更新 和 设置 变为图标）。
- **设置：** 在宽窗口中，每个组都是一张卡片，分为 2 或 3 列，顶部有一个搜索框（它也能找到近似匹配项），底部横跨 更新 和 危险区域。**应用位置** 显示 .exe（AppImage），带有 **显示** 和 **移动…**（在 Windows 上启动时，快捷方式会跟随它）。
- **备份（可选，默认关闭）：** 设置旁边的保存图标。应用设置的副本（您的密钥仅存在于用密码锁定的副本中）会发送到您选择的位置：**一个文件夹**（OneDrive、Google Drive 或 Dropbox 文件夹也可用），**USB 驱动器**（插入时复制）或 **WebDAV / Nextcloud**（仅在互联网开启时），每次更改、每天一次或仅在您按下时。**用密码锁定** 会加密副本（AES-256-GCM，密钥来自您的密码，使用 scrypt）；**比较** 显示差异，并且恢复副本时仅写入应用自身的设置名称。在 Android 上：您选择的文件夹或 WebDAV / Nextcloud，每份副本也会保存在应用内。
- **日志：** 应用仅在本机上保留一份简短的自身错误列表（`Settings\logs\errors.txt`，最多 512 KB，保留一个较旧的文件；重置会清空它）。不会发送任何内容。**导出我的日志** 会先移除个人详细信息（您的用户名、此电脑的名称、您的主文件夹、电子邮件和互联网地址、密钥）后保存副本，并在您保存前显示它。
- **触摸屏：** 向左或向右滑动以切换标签页（在 Android 上也可沿底部的标签栏滑动）。
- **更新：** *应用启动时检查更新*（Android：下拉）；仅当您按下 更新 时安装。*应用启动时检查更新* 是可选的。*当我按下应用启动时检查更新时立即安装*（设置 → 更新，默认关闭）会安装您发起的检查所发现的版本。
- **您的外观：** 浅色、深色和 AMOLED 主题，文本大小、动效，托盘选项和 *在 Windows 上启动*（Linux：*当我登录时启动*），全部默认关闭。在 Linux 上，托盘图标需要 AppIndicator 支持（在 GNOME 上，需要扩展）。

**所有功能默认均为关闭状态。** 首次打开应用时，设置中的每个开关都处于关闭状态，且在你点击任何操作之前，应用不会连接网络。主题将跟随你设备的浅色 / 深色设置，直到你手动选择为止。
文本框样式（全部大写、描边、阴影）、另存为 JPG、更清晰的小表情包、模板建议以及“Made with”链接也默认处于关闭状态。**设置 → AI/互联网：** **互联网** 默认关闭，**Who answers ✨** 初始状态为 **关闭**。**备份** 处于关闭状态。日志仅保存在此计算机上。

## 下载并运行

### Windows 10 / 11 (64 位)
1. 从[最新发行版](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest)下载 **`aGoldenMeme.exe`**。
2. 运行它。无需安装。
3. 该文件未进行代码签名（这需要每年付费），因此 Windows 可能会提示*“Windows 已保护你的电脑”*：请点击**更多信息 → 仍要运行**。若要确认该文件确实由本代码构建，请参阅[自行检查](#checking-it-yourself)。

### Linux (64-bit)
1. 从[最新发行版](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest)下载 **`aGoldenMeme.AppImage`**。
2. 使其可运行：右键点击 → 属性 → *允许作为程序执行*，或执行 `chmod +x aGoldenMeme.AppImage`。
3. 打开它。无需安装，无需管理员权限。如果无法打开，请从终端启动以查看原因；某些系统需要 FUSE 2 来运行 AppImage（Ubuntu 24.04 或更高版本：`sudo apt install libfuse2t64`）。

### Android 10 或更高版本
1. 在手机上从[最新发行版](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest)下载 **`aGoldenMeme.apk`**。
2. 打开它，并在 Android 提示时允许浏览器安装应用。
3. 安装。更新仅来自此仓库。

或者从 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 安装，它会安装并更新所有 aGolden 应用。

.exe 和 AppImage 可以从你放置它们的任何文件夹中运行，并且你可以随时移动它们：应用保存的内容位于其自己的文件夹中（参见[它保存内容的位置](#where-it-keeps-things)），而不是在其旁边。

## 数据存储位置

- **Windows：** 应用保存的所有内容都位于您 Windows 账户下的一个文件夹中：`C:\Users\<you>\aGolden\aGoldenMeme`：
  `Settings`（草稿、我的表情包、我的模板、收藏夹、应用设置、下载后的 AI 模型、如果您添加的 AI 密钥、包含应用自身错误列表的 `logs`）、`Files`（您保存的表情包，除非您选择了其他文件夹）以及，如果应用需要辅助程序，`bin`（每次启动前都会与其 SHA-256 校验值进行比对；不会从临时文件夹运行任何内容）。只有您的账户可以打开它，因此共享电脑上的每个账户都有自己独立的文件夹。
- **Linux：** 相同，位于 `~/aGolden/aGoldenMeme`。
- **Android：** 设置和密钥保留在应用内部；您保存的文件位于 `Documents/aGoldenApps/aGoldenMeme`（旧文件夹会被一次性迁移至此；Android 不允许移动的文件将保留在原位置）。
- **.exe（或 AppImage）可以放在任何文件夹中**，并且您可以随时移动它：没有任何内容依赖于其所在位置。它永远不会自行移动。
- **从早期版本升级：** 其设置会从 `%APPDATA%\aGoldenMeme`（Linux 为 `~/.config/aGoldenMeme`）一次性迁移至此；只有在副本经过校验后，旧文件夹才会被删除。早期版本使用且仍包含文件的文件文件夹将继续被使用（没有任何内容会自行移动）。
- **密钥和密码（您的 AI 密钥，以及 WebDAV 和 Backup 密码）以加密方式保存：** 在 Windows 上使用 Windows 自身针对您账户的保护机制（DPAPI），在 Linux 上使用系统密钥环（如果没有密钥环：仅在应用运行期间有效，因此您下次需要重新输入），在 Android 上使用 Android Keystore。早期版本以明文保存的密钥会在首次读取时被加密。

**设置 → 正在保存 → 更改…** 可选择另一个文件夹；**使用默认** 可恢复默认设置。当您更改时，应用会询问是否移动已保存的内容：不会从您选择的文件夹中移动任何内容（仅从其自身的 Files 文件夹中移动）；该文件夹中的其他内容将保留，如果其中没有属于应用自身的内容，则不会进行询问。设置 → **应用所在位置** 显示应用本身的位置，并提供 **显示** 和 **移动…** 选项。

## 它在你的电脑上会访问什么

### Windows
| | |
|---|---|
| **读取** | 你打开、粘贴或拖入的图片。 |
| **来自 aGoldenHub 的说明** | 在应用运行期间，它大约每秒两次检查其自身 `Settings` 文件夹中的两个小型说明文件：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、卸载或关闭应用之前留下，或者当你选择其 **强制关闭** 时由本应用的第二个副本留下（此时已打开的副本将以正常方式退出），以及 `raise.txt`，由 aGoldenHub 在你点击该应用且其已处于打开状态时留下（应用会置于前台）。应用会删除该说明文件且不从中读取任何内容；启动时也会删除残留的说明文件。没有任何数据上传至网络。 |
| **写入** | `C:\Users\<you>\aGolden\aGoldenMeme\Files`（已保存的表情包）和 `C:\Users\<you>\aGolden\aGoldenMeme\Settings`（草稿、我的表情包、我的模板、收藏夹、设置、已下载的 AI 模型、如果你添加的任何 AI 密钥（已加密），以及 `logs`：应用自身的错误列表）。 |
| **对 Windows 的更改** | 仅当你开启 *随 Windows 启动* 时：在你的用户启动列表中增加一个条目（任务管理器 → 启动应用），关闭该选项时会被移除。 |
| **管理员权限** | 从不请求。 |

### Linux
| | |
|---|---|
| **读取** | 你打开、粘贴或拖入的图片。 |
| **写入** | `~/aGolden/aGoldenMeme/Settings`（草稿、我的表情包、我的模板、收藏夹、设置、下载后的 AI 模型、如果你添加的任何 AI 密钥（已加密），以及 `logs`：应用自身的错误列表），以及 `~/aGolden/aGoldenMeme/Files`（已保存的表情包）。在你选择的更新安装期间：新的 `.AppImage` 会下载到你正在运行的文件旁边，并重命名覆盖它。 |
| **对你系统的更改** | 仅当你开启 *登录时启动* 时：在 `~/.config/autostart` 中创建一个文件，关闭时移除。 |
| **管理员权限** | 从不请求。 |

### Android
| | |
|---|---|
| **读取** | 您打开、粘贴或共享给它的图片。 |
| **写入** | `Documents/aGoldenApps/aGoldenMeme`（已保存的表情包）及其自身的私有存储。仅在开启备份时：在您选择的文件夹中保存设置副本。 |
| **权限** | 互联网；安装其自身的更新（Android 会询问）。 |

## 它通过互联网发送的内容

**默认情况下：** 无。它仅在你按下 *Check for updates*（Windows 和 Linux；或在 Android 上下拉）时检查更新，或者如果你开启了 *应用启动时检查更新*，则每次打开应用时都会检查。它绝不会自行安装：你需要按下 更新，除非你开启了 *Install right away when I press Check for updates*（此时你发起的检查会安装其发现的内容）。

- **在 Windows 上，** 内置拼写检查器处于关闭状态，因此应用打开时不会下载任何拼写词典。

其他所有内容仅在你使用相应功能时发生：

- **模板（默认关闭，需手动开启）：** `api.imgflip.com`、`i.imgflip.com`、`imgflip.com`：用于*显示热门模板*的热门列表和图片，以及在编辑器中通过*在编辑器中显示相关模板*显示的相关模板。不会发送您的任何数据。
- **您选择的 AI**（设置 → AI/互联网，初始状态为关闭），仅用于 **✨ 问 AI**、“更多类似内容”以及*使用 AI 生成“更多类似内容”和相关模板*：您输入的内容以及模板图片的小副本，连同您的密钥一起发送。**Claude：** `api.anthropic.com`；**OpenRouter：** `openrouter.ai`；**其他服务：** 您输入的地址；**在此电脑上 (Ollama)：** `127.0.0.1:11434`，数据永远不会离开您的电脑。在 **列表** 中，✨ 生成外观和 ✨ AI 惊喜会发送您描述的外观、列表当前的外观、行数和文字长度；绝不发送名称、小字或标题。
- **WebDAV / Nextcloud**，仅当您开启了使用 WebDAV 位置的备份且互联网已连接时：备份副本，发送至您输入的地址。
- **✂️ 擦除与抠图：** 首次使用时，应用会询问*“这将一次性从 huggingface.co 下载约 72 MB。继续吗？”*。只有在点击 **下载** 后，才会从 `huggingface.co`（由其文件主机 `us.aws.cdn.hf.co` 提供服务）获取背景移除工具 *briaai/RMBG-1.4*（约 44 MB）和橡皮擦工具 *MI-GAN*（约 28 MB），并保留它们，之后不再询问。**取消** 则不下载任何内容。AI 引擎本身（ONNX Runtime Web）已内置在应用中。您的图片保留在您的设备上。
- **🔍 更清晰的复制：** 仅当您按下该按钮时：**您的图片**（最大 1400 px 的副本）仅发送至您在设置中勾选的搜索引擎（Yandex、Google Lens、Bing、TinEye（通过其结果地址 `tineye.com/api/v1/result_json/`）、SauceNAO、IQDB；初始状态下均未勾选）。随后，它们找到的页面和图片会被打开并下载，以便与您的图片进行比较。
- **网页上的 GIF：** 当你粘贴或拖入在浏览器中复制的 GIF 或其链接，并且互联网已开启时，图片会从该网页的地址获取。不会发送你的任何内容。
- **更新检查：** `github.com`：指向此仓库“最新发行版”地址的地方（即最新版本），以及当您按下更新时的文件直接下载链接。GitHub 不会将这两者计入其每小时限制；如果它显示“太多”，应用会告诉您可以重试的时间。

- **aGoldenHub 卡片和栏**（设置 → aGoldenHub）：卡片显示其他公开的 aGolden 应用之一，并带有指向
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 的链接；**在应用底部显示 aGoldenHub 栏**（初始状态为关闭）会添加一个用于浏览这些应用的栏。两者都是
  纯链接：在您点击之前，不会加载或发送任何内容。

以上就是代码中地址的完整列表。没有账户、没有广告、没有分析功能，也没有日志服务器。如果您添加了 AI 密钥，它将保留在您的设备上，并仅发送给它所属的 AI。

## 弹窗与命令窗口

每个问题和消息都是应用自身的弹窗，拥有独立的外观。命令窗口仅在两种情况下显示，并且应用内的弹窗会先说明这一点及其作用：当更新正在安装时（**Update to v…**、**Force update**，或 **Install right away when I press Check for updates**：Windows 自身的命令提示符会等待应用关闭，将新版本替换旧的 .exe，重新打开应用并自行关闭），以及在危险区域中的 **Reset the app** / **Uninstall**（在应用关闭后完成操作）。

**Force close**（当已有一个副本正在运行时，您尝试打开第二个副本时提供）：如果正在运行的副本以管理员身份运行且 Windows 拒绝关闭它，弹窗会说明这一点并先询问。只有在点击 **Yes** 后，应用才会启动一次 Windows PowerShell（无窗口），向 Windows 请求管理员权限（Windows 会显示其自身的询问）并关闭该副本；不会运行其他任何内容。**No** 则保持一切不变。

**Quit …?** 询问（在 **Ask before quitting** 开启时显示）包含一个 **Don't ask again** 复选框：勾选它并点击 **Quit** 会关闭 **Ask before quitting**，而 设置 会将其重新开启。没有其他弹窗包含此类复选框；危险区域以及任何移动或删除文件的操作每次都会询问。

## 自行验证

- **代码：** 应用运行的所有内容都在本仓库中（Windows 和 Linux 使用 `desktop/` 和 `web/`，Android 使用 `android/`）。
- **由 GitHub 构建：** 每个版本均由 GitHub Actions 基于此代码（[`​.github/workflows/build.yml`](.github/workflows/build.yml)）在 GitHub 自己的机器上构建；没有任何内容是通过手动上传的。每个版本都会注明提交哈希并链接到确切的构建。
- **签名证明：** GitHub 会对生成每个文件的构建过程进行签名记录。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenMeme.exe -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.apk -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.AppImage -R SirGoldenTaco/agoldenmeme-public
  ```

- **SHA-256 和 VirusTotal：** 每个版本都会列出每个文件的 SHA-256，并链接其 VirusTotal 扫描结果（约 70 个杀毒引擎）。
- **无日志服务器：** 该应用没有用于发送日志或报告的地址。
- **Android 签名密钥** 仅属于 aGolden 公共版本；其证书不包含任何个人姓名（`CN=aGolden public edition`）。
- **自行构建：** fork 该仓库并运行 *Build apps* 工作流，或在您的电脑上：

  Windows (Node.js 22)：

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

> ⚠️ **重置应用** 和 **卸载** 无法撤销：它们会删除你的草稿、**我的表情包**、**我的模板**、收藏夹、已下载的 AI 模型及其设置，包括你的 AI 密钥及其错误日志。**你保存的文件会保留**，除非你勾选下方的复选框；备份的副本（`Backups`，以及你选择的位置）也会保留：如果你希望它们消失，请自行删除。

**从应用内：** 设置 → **危险区域**（深红色，默认折叠，需展开）。连续按按钮 3 次，然后应用
会再次询问，并准确显示哪些内容会被删除、哪些会保留；除非你点击“是”，否则不会发生任何操作。

- **重置应用** 会清空其 `Settings` 文件夹并重新打开它。
- **卸载** 会移除其 `Settings` 和 `bin`、其快捷方式以及随 Windows 启动（Linux：登录时启动）的设置，然后告诉你
  .exe 的位置（仅当它位于应用文件夹内时才会被删除；否则请自行删除）。
  **你保存的表情包会保留**，除非你勾选 **同时删除我保存的文件（N 个文件，X MB）**（初始状态为未勾选）。你
  自行选择的文件夹始终会保留。仅当应用文件夹内没有其他内容时，该文件夹才会被删除。

**手动操作：**

**Windows：** 关闭它（包括从托盘关闭），然后删除你放置 `aGoldenMeme.exe` 的任何位置，接着删除 `C:\Users\<you>\aGolden\aGoldenMeme`
（其 `Files` 文件夹包含你保存的内容：如果你希望保留，请保留它）。如果你开启了 *随 Windows 启动*，请先将其关闭。

**Linux：** 关闭它（包括从托盘关闭），然后删除 `aGoldenMeme.AppImage`，接着删除 `~/aGolden/aGoldenMeme`。如果你开启了 *登录时启动*，
请先将其关闭（或删除 `~/.config/autostart` 中的相应文件）。保存在系统密钥环中的密钥会一直保留，直到你使用桌面的密钥环应用将其移除。

**Android：** 设置 → 危险区域 → **卸载**（带有相同的复选框：勾选后，你在
`Documents/aGoldenApps/aGoldenMeme` 中保存的文件会立即被删除，即使你随后取消了 Android 自身的卸载），或者像任何应用一样卸载它
（长按其图标 → 卸载）：其设置和密钥会随之移除；你在
`Documents/aGoldenApps/aGoldenMeme` 中保存的文件会保留。

## 备注

- Windows 10 / 11（64 位）、Linux（64 位）以及 Android 10 或更高版本。
- 热门模板是其他人的图片，显示自 imgflip.com；分享时请尊重其版权。
- `web/fonts` 中的字体为开放字体（SIL 开放字体许可证，参见 `web/fonts/LICENSES.txt`）。
- `web/ort` 中的 AI 引擎为 ONNX Runtime Web（MIT 许可证，参见 [ONNXRUNTIME-LICENSE.txt](ONNXRUNTIME-LICENSE.txt)）。
- 这是一个业余项目，按原样提供，不提供任何保修。
- 发现 bug？[提交 issue](../../issues/new/choose)（请勿包含个人详细信息）。存在安全问题？请参见 [SECURITY.md](.github/SECURITY.md)。在应用中：**设置 → 提出建议或报告错误**（会打开此页面；应用本身不发送任何内容）。

## 变更内容

请参阅 [CHANGELOG.md](CHANGELOG.md)。每次发布还会列出自上一次发布以来更改的文件，并提供逐行比较的链接。

## 许可证

[MIT](LICENSE).

## 关于

在 Windows、Linux 和 Android 上制作表情包，风格类似 imgflip 的生成器：模板、文字、图片、绘图。无需账号，无追踪。
