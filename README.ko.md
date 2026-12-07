<!-- source-sha256: b27367153dd1f5dca47d83ebcba23bef2948785e5b0d5a867fd521d37c8d4fdc -->
> 이 페이지는 기계 번역되었으며 오류가 있을 수 있습니다. 영어 페이지가 기준입니다: [README.md](README.md)

# aGoldenMeme

Windows, Linux 및 Android에서 imgflip 생성기 스타일로 밈을 제작합니다.

무료 및 오픈 소스입니다. 다운로드는 이 저장소의 코드로 GitHub에서 빌드되며 직접 확인할 수 있습니다 ( [직접 확인하기](#checking-it-yourself) 참조).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15개 언어: 영어, 프랑스어, 스페인어, 독일어, 포르투갈어 (브라질), 이탈리아어, 네덜란드어, 폴란드어, 러시아어,
우크라이나어, 터키어, 일본어, 한국어, 중국어 간체 및 중국어 번체. 영어 외의 모든 언어는 로컬 AI 모델로 번역되었으며 이후 검토되었습니다. 몇몇 문장은 영어로 남아 있거나 약간 어색하게 읽힐 수 있습니다. 수정 사항은 언제든지 환영합니다 (이슈를 열어주세요).

앱은 장치에 해당 언어가 설정되어 있는 경우 해당 언어로 열리고, 그렇지 않은 경우 영어로 열립니다. **설정 → 언어**에서 언제든지 변경할 수 있습니다. 검색 상자가 있는 접을 수 있는 메뉴이며, 각 언어는 해당 언어 이름으로 표시됩니다. 모든 텍스트는 앱 자체에 포함되어 있습니다 (`web/lang/`): 온라인으로 번역되거나 다운로드되는 내용은 없습니다.

## 특별 감사

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 인간 두뇌, 테스트 및 아이디어 제공
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 인간 두뇌, 테스트 및 아이디어 제공
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 인간 두뇌, 테스트 및 아이디어 제공
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 인간 두뇌, 테스트 및 아이디어 제공

## 미리보기

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-editor-dark.png"><img src="docs/screenshots/meme-editor-dark.png" width="420" alt="The editor"></a><br><b>에디터</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-editor-light.png"><img src="docs/screenshots/meme-editor-light.png" width="420" alt="Light theme"></a><br><b>라이트 테마</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-settings-dark.png"><img src="docs/screenshots/meme-settings-dark.png" width="420" alt="Settings (every option)"></a><br><b>설정 (모든 옵션)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-phone-amoled.png"><img src="docs/screenshots/meme-phone-amoled.png" width="220" alt="On Android (AMOLED)"></a><br><b>Android (AMOLED)에서</b></td></tr>
</table>

<sub>스크린샷은 이 코드로 만들어진 앱 자체 인터페이스입니다 (이름 옆의 작은 *Web* / *Android* 라벨은 스크린샷을 찍은 미리보기 모드입니다). 인기 있는 템플릿 대신 빈 캔버스가 표시되는데, 해당 이미지는 다른 사람에게 속하기 때문입니다.</sub>

## 첫 실행

처음 실행할 때 (그리고 업데이트 후 한 번), 짧은 **시작 설정**이 모든 설정을 한 번에 한 화면씩 안내합니다. 변경하지 않으면 아무것도 바뀌지 않습니다. **시작 설정 건너뛰기**는 모든 설정을 그대로 두고, 설정 → 시작 설정 → **시작 설정 다시 실행**은 다시 안내 화면을 표시합니다. **종료 전 확인** (설정, 꺼짐)은 X 버튼 및 종료 시 먼저 확인 메시지를 표시합니다.

## 기능

- **시작하기:** 인기 템플릿 (또는 🎲 무작위; 인기 템플릿은 imgflip.com에서 가져오며, *인기 템플릿 표시*를 켜야 나타납니다), 직접 가져온 이미지, 붙여넣거나 공유된 이미지, 빈 캔버스 (정사각형, 와이드, 세로 또는 스토리, 흰색 또는 검은색) 또는 **콜라주**에서 시작할 수 있습니다. 모든 이미지를 **내 템플릿** 중 하나로 저장하고, ★ 즐겨찾기에 추가하세요.
- **템플릿 찾기:** 이름으로 검색하거나, 밈을 설명하고 **✨ Claude에게 물어보기** (선택 사항, Claude API 키 필요)를 사용하세요.
- **AI는 원할 때까지 보이지 않습니다.** 설정 → **AI 기능 표시**는 기본적으로 꺼져 있습니다. 켜기 전까지 앱 어디에도 AI 관련 내용이 표시되지 않고, 모든 AI 설정이 꺼져 있으며, 어떤 것도 AI로 전송되지 않습니다.
- **텍스트 상자:** 이동하려면 드래그하고, 크기를 조정하려면 모서리나 측면을 드래그하고, 회전하려면 원형 핸들을 돌립니다. 텍스트는 상자 안에 맞게 축소됩니다. 상자별로 글꼴, 색상, 테두리, 대문자, 그림자, 정렬, 투명도를 설정할 수 있습니다.
- **더 많은 도구:** **+ 그림**, **그리기**, **간격** (그림 주위에 빈 공간 추가), **회전** 및 대칭 이동, 실행 취소/다시 실행, 확대/축소.
- **✂️ 지우개 & 잘라내기:** 배경을 제거하거나, 두 개의 작은 오픈 AI 모델을 사용하여 물체를 지웁니다. 이 모델은 **장치에서 실행**됩니다. 처음 실행 시 앱에서 다운로드할지 묻습니다 ( *전송되는 내용* 참조). **취소**를 선택하면 다운로드되지 않습니다.
- **🔍 더 선명한 이미지:** 선택한 역방향 이미지 검색 엔진을 통해 웹에서 가장 크고 선명한 이미지를 찾습니다. 선택하기 전까지는 어떤 엔진도 선택되지 않습니다 (*전송되는 내용* 참조). 엔진이 검색을 거부하거나, 로봇 확인을 요청하거나, 연결할 수 없는 경우 앱에서 해당 내용을 알려줍니다 (예: *"TinEye에서 검색을 거부했습니다 (오류 405)"*). "결과 없음"과 같은 메시지는 표시되지 않습니다.
- **출력:** **⧉ 새 버전**, **저장** (PNG 또는 JPG), **복사** (Windows 및 Linux), **공유** (Android).
- **임시 저장:** 모든 변경 사항이 저장되므로, 미완성된 밈은 앱을 닫았다가 다시 열어도 복원됩니다. 저장된 밈은 **내 밈**에 저장되어 언제든지 다시 편집할 수 있습니다.
- **업데이트:** *업데이트 확인* (Android: 아래로 당기기); 업데이트 버튼을 누를 때만 설치됩니다. *앱 시작 시 업데이트 확인*은 선택 사항입니다. *업데이트 확인을 누르면 즉시 설치* (설정 → 업데이트, 기본적으로 꺼짐)는 사용자가 시작한 확인에서 찾은 버전을 설치합니다.
- **사용자 설정:** 밝은 색, 어두운 색, AMOLED 테마, 텍스트 크기, 트레이 옵션 및 *Windows 시작 시 실행* (Linux: *로그인 시 실행*)은 모두 기본적으로 꺼져 있습니다. Linux에서는 트레이 아이콘에 AppIndicator 지원이 필요합니다 (GNOME에서는 확장 프로그램).

**시작하기**. 앱을 처음 실행하면 설정의 모든 스위치가 꺼져 있으며, 무언가를 누를 때까지 온라인에 연결되지 않습니다. 테마는 설정을 선택할 때까지 장치의 밝기/어두운 모드 설정을 따릅니다.
텍스트 상자 스타일(대문자, 외곽선, 그림자), JPG로 저장, 더 선명한 작은 밈 및 템플릿 제안도 처음에는 꺼져 있습니다.

## 다운로드 및 실행

### Windows 10 / 11 (64-bit)
1. [최신 릴리스](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest)에서 **`aGoldenMeme.exe`**를 다운로드합니다.
2. 실행합니다. 설치할 필요는 없습니다.
3. 파일이 코드 서명되지 않았기 때문에 (매년 비용이 발생함), Windows에서 *"Windows에서 PC를 보호했습니다"*라는 메시지가 표시될 수 있습니다. **자세히 → 그래도 실행**을 클릭하세요. 파일이 실제로 이 코드로 빌드되었는지 확인하려면 [직접 확인하기](#checking-it-yourself)를 참조하세요.

### Linux (64-bit)
1. [최신 릴리스](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest)에서 **`aGoldenMeme.AppImage`**를 다운로드합니다.
2. 실행 가능하도록 설정합니다: 오른쪽 클릭 → 속성 → *파일을 프로그램으로 실행하도록 허용* 또는 `chmod +x aGoldenMeme.AppImage`.
3. 실행합니다. 설치할 필요가 없으며 관리자 권한이 필요하지 않습니다. 열리지 않으면 터미널에서 시작하여 이유를 확인합니다. 일부 시스템에서는 AppImage에 FUSE 2가 필요합니다 (Ubuntu 24.04 이상: `sudo apt install libfuse2t64`).

### Android 10 이상
1. 휴대폰에서 [최신 릴리스](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest)에서 **`aGoldenMeme.apk`**를 다운로드합니다.
2. 앱 설치를 위해 브라우저가 요청할 때 앱 설치를 허용합니다.
3. 설치합니다. 업데이트는 이 저장소에서만 제공됩니다.

또는 모든 aGolden 앱을 설치하고 업데이트하는 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)에서 설치할 수 있습니다.

.exe 및 AppImage는 파일을 넣은 모든 폴더에서 실행되며, 언제든지 이동할 수 있습니다. 앱이 데이터를 저장하는 위치는 자체 폴더( [데이터 저장 위치](#where-it-keeps-things) 참조)이며, 앱 옆에 저장되지 않습니다.

## 어디에 저장하는가

- **Windows:** 앱이 저장하는 모든 것은 Windows 계정의 한 폴더인 `C:\Users\<you>\aGolden\aGoldenMeme`에 있습니다:
  `Settings` (초안, 내 밈, 내 템플릿, 즐겨찾기, 설정, 다운로드된 AI 모델, Claude 키를 추가한 경우), `Files` (저장된 밈, 다른 폴더를 선택하지 않은 경우) 및 앱에 보조 프로그램이 필요한 경우 `bin` (시작할 때마다 SHA-256으로 확인; 임시 폴더에서 실행되는 것은 없음). 계정만 열 수 있으므로 공유 PC의 각 계정은 자체 폴더를 갖습니다.
- **Linux:** 동일하게 `~/aGolden/aGoldenMeme`에 저장됩니다.
- **Android:** 설정 및 키는 앱 내부에 유지되고, 저장된 파일은 `Documents/aGoldenApps/aGoldenMeme`으로 이동합니다 (이전 폴더는 한 번 이동하고, Android가 이동할 수 없는 파일은 그대로 유지됨).
- **.exe (또는 AppImage)는 어느 폴더에든 위치할 수 있으며** 언제든지 이동할 수 있습니다. 위치에 의존하는 것은 없습니다. 스스로 이동하지 않습니다.
- **이전 버전에서 업데이트하는 경우:** 설정이 `%APPDATA%\aGoldenMeme` (Linux `~/.config/aGoldenMeme`)에서 이곳으로 한 번 이동합니다. 이전 폴더는 복사가 확인된 후에만 제거됩니다. 이전 버전에서 사용하던 파일 폴더가 아직 파일을 포함하고 있는 경우 계속 사용됩니다 (스스로 이동하지 않음).
- **키 (Claude API 키)는 암호화되어 저장됩니다:** Windows에서는 Windows 계정 보호 기능 (DPAPI)을 사용하여, Linux에서는 시스템 키링 (키링이 없는 경우: 앱이 실행되는 동안만, 따라서 다음에 다시 입력해야 함), Android에서는 Android Keystore를 사용합니다. 이전 버전에서 일반 텍스트로 저장된 키는 처음 읽을 때 암호화됩니다.

**설정 → 저장 → 변경…**을 통해 다른 폴더를 선택하고, **기본값 사용**을 통해 되돌릴 수 있습니다. 폴더를 변경하면 앱에서 이미 저장된 내용을 이동할지 묻습니다. 사용자가 선택한 폴더에서는 이동이 일어나지 않으며 (자신의 파일 폴더에서만 이동), 해당 폴더의 다른 내용은 그대로 유지되고, 자신의 내용이 없는 경우 묻지 않습니다. 설정 → **이 앱의 폴더** → **열기**를 통해 앱 자체의 위치를 확인할 수 있습니다.

## PC에서 접근하는 위치

### Windows
| | |
|---|---|
| **읽는 파일** | 앱에 열거나 붙여넣거나 드래그 앤 드롭하는 그림입니다. |
| **aGoldenHub의 메모** | 앱이 실행되는 동안 자체 `Settings` 폴더에서 두 개의 작은 메모 파일을 약 2초마다 확인합니다: [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)가 앱을 업데이트, 제거 또는 닫기 전, 또는 앱의 두 번째 복사본이 **강제 종료**를 선택할 때 남기는 `quit.txt` 파일과, aGoldenHub에서 앱을 클릭할 때 이미 열려 있는 경우 남기는 `raise.txt` 파일입니다 (앱이 전면으로 옴). 앱은 메모를 삭제하고 그 내용을 읽지 않습니다. 시작 시 남은 메모도 삭제합니다. 어떤 정보도 온라인으로 전송되지 않습니다. |
| **쓰는 파일** | `C:\Users\<you>\aGolden\aGoldenMeme\Files` (저장된 밈) 및 `C:\Users\<you>\aGolden\aGoldenMeme\Settings` (초안, 내 밈, 내 템플릿, 즐겨찾기, 설정, 다운로드된 AI 모델, Claude 키 (추가한 경우, 암호화됨). |
| **Windows 변경 사항** | *Windows 시작 시 실행*을 켜는 경우에만 해당됩니다: 사용자 시작 목록에 항목 하나가 추가됩니다 (작업 관리자 → 시작 프로그램), 끄면 제거됩니다. |
| **관리자 권한** | 요청하지 않습니다. |

### Linux
| | |
|---|---|
| **읽기** | 열거나 붙여넣거나 드래그 앤 드롭하는 이미지입니다. |
| **쓰기** | `~/aGolden/aGoldenMeme/Settings` (초안, 내 밈, 내 템플릿, 즐겨찾기, 설정, 다운로드된 AI 모델, Claude 키를 추가한 경우 암호화된 키), 그리고 `~/aGolden/aGoldenMeme/Files` (저장된 밈). 업데이트를 선택하는 동안: 실행 중인 `.AppImage` 옆에 새 `.AppImage`가 다운로드되어 덮어씁니다. |
| **시스템 변경 사항** | *로그인 시 시작*을 켜는 경우에만: `~/.config/autostart`의 파일 하나가 생성되며, 끄면 제거됩니다. |
| **관리자 권한** | 요청하지 않습니다. |

### Android
| | |
|---|---|
| **읽기** | 앱에 열거나 붙여넣거나 공유하는 그림입니다. |
| **쓰기** | `Documents/aGoldenApps/aGoldenMeme` (저장된 밈) 및 자체 개인 저장소입니다. |
| **권한** | 인터넷; 자체 업데이트 설치 (Android에서 요청). |

## 인터넷으로 전송되는 정보

**기본적으로:** 아무것도 전송하지 않습니다. *업데이트 확인* 버튼을 누르거나 (Windows 및 Linux; 또는 Android에서 아래로 당기기) 또는 *앱 시작 시 업데이트 확인*을 켜면 앱이 열릴 때마다 업데이트를 확인합니다. 스스로 설치하지 않습니다. *업데이트*를 누르면 설치되지만, *업데이트 확인 시 즉시 설치*를 켜면 확인을 시작하면 찾은 내용을 설치합니다.

- **Windows의 경우:** 기본 스펠링 검사기가 꺼져 있으므로 앱이 열릴 때 스펠링 사전이 다운로드되지 않습니다.

기타 모든 작업은 기능을 사용할 때만 발생합니다.

- **템플릿 (꺼져 있을 때 켜기):** `api.imgflip.com`, `i.imgflip.com`, `imgflip.com`: *인기 있는 템플릿 표시*를 통해 인기 목록 및 이미지, 그리고 편집기에서 *편집기에서 관련 템플릿 표시*를 통해 관련 템플릿이 전송됩니다. 사용자의 정보는 전송되지 않습니다.
- **✨ Claude에게 "이와 유사한 것" 요청 (선택 사항, 기본적으로 꺼짐):** 사용자가 입력한 내용과 템플릿 이미지의 작은 복사본이 사용자의 Claude API 키와 함께 `api.anthropic.com`으로 전송됩니다.
- **✂️ 지우개 & 잘라내기:** 처음 사용할 때 앱은 *"이것은 한 번에 약 72MB를 huggingface.co에서 다운로드합니다. 계속하시겠습니까?"*라고 묻습니다. **다운로드**를 클릭하면 배경 제거 도구 *briaai/RMBG-1.4* (약 44MB) 및 지우개 *MI-GAN* (약 28MB)을 `huggingface.co` (파일 호스트 `us.aws.cdn.hf.co`에서 제공)에서 다운로드하여 보관하고 다시 묻지 않습니다. **취소**를 클릭하면 아무것도 다운로드되지 않습니다. AI 엔진 자체 (ONNX Runtime Web)는 앱에 내장되어 있습니다. 사용자의 이미지는 장치에 남아 있습니다.
- **🔍 더 선명한 복사본:** 버튼을 누를 때만 **사용자의 이미지** (최대 1400px 복사본)가 설정에서 선택한 검색 엔진 (Yandex, Google Lens, Bing, TinEye (결과 주소를 통해, `tineye.com/api/v1/result_json/`), SauceNAO, IQDB; 처음에는 아무것도 선택되지 않음)으로만 전송됩니다. 그런 다음 해당 페이지 및 이미지를 열고 사용자의 이미지와 비교하기 위해 다운로드합니다.
- **업데이트 확인:** `github.com`: 이 리포지토리의 "최신 릴리스" 주소 (즉, 최신 버전)와 *업데이트*를 누를 때 파일의 일반 다운로드 링크가 전송됩니다. GitHub는 이 두 가지를 시간 제한에 포함하지 않습니다. 만약 "너무 많음"이라고 표시되면 앱은 다시 시도할 시간을 알려줍니다.

- **aGoldenHub 카드 및 막대** (설정 → aGoldenHub): 이 카드는 다른 공개 aGolden 앱 중 하나를 표시하며, [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)로 연결되는 링크를 제공합니다. **앱 하단에 aGoldenHub 막대 표시** (처음에는 꺼짐)는 해당 앱들을 가로지르는 막대를 추가합니다. 둘 다
  일반 링크입니다. 클릭할 때까지 아무것도 로드되거나 전송되지 않습니다.

코드는 이 주소 목록으로 끝납니다. 계정, 광고, 분석 또는 로그 서버는 없습니다. Claude API 키를 추가하는 경우 장치에 남아 `api.anthropic.com`으로만 전송됩니다 (각 답변은 본인의 Claude 콘솔 계정에서 몇 센트의 비용이 발생합니다).

## 팝업 및 명령 창

모든 질문과 메시지는 앱 자체의 팝업으로, 고유한 모양을 갖습니다. 명령 창은 두 가지 경우에만 표시되며, 앱 내 팝업이 먼저 해당 작업을 설명합니다. 업데이트 설치 시 (**v…으로 업데이트**, **강제 업데이트** 또는 **업데이트 확인 시 즉시 설치**: Windows의 명령 프롬프트는 앱이 닫힐 때까지 기다린 후 이전 .exe 파일을 새 버전으로 대체하고 앱을 다시 열고 자체적으로 닫습니다.) 그리고 위험 구역에서 **앱 초기화** / **제거** (앱이 닫힌 후 작업을 완료합니다.) 시에 해당됩니다.

**강제 종료** (이미 실행 중인 앱을 두 번째로 열 때 제공): 실행 중인 앱이 관리자 권한으로 실행되고 Windows에서 종료를 거부하는 경우 팝업이 이를 알리고 먼저 확인합니다. **예**를 선택한 후에만 앱이 한 번 Windows PowerShell을 창 없이 시작하여 Windows에 관리자 권한을 요청합니다 (Windows는 자체 질문을 표시함). 그리고 해당 앱을 닫습니다. 다른 작업은 수행되지 않습니다. **아니요**를 선택하면 모든 것이 그대로 유지됩니다.

**종료하시겠습니까?** 질문 (**종료 전 확인**이 켜져 있을 때 표시됨)에는 **다시 묻지 않기** 확인란이 있습니다. 이 확인란을 선택하고 **종료**를 누르면 **종료 전 확인**이 꺼지고 설정에서 다시 켤 수 있습니다. 다른 팝업에는 이러한 확인란이 없으며, 위험 구역 및 파일 이동 또는 삭제 작업은 매번 확인합니다.

## 직접 확인하기

- **코드:** 앱이 실행되는 모든 것은 이 저장소에 있습니다 (`desktop/` 및 `web/`은 Windows 및 Linux용, `android/`는 Android용).
- **GitHub에서 빌드:** 모든 릴리스는 이 코드에서 GitHub Actions에 의해 생성됩니다 ([`.github/workflows/build.yml`](.github/workflows/build.yml)), GitHub 자체 머신에서 생성되며, 수동으로 업로드되는 것은 없습니다. 각 릴리스는 커밋을 명시하고 정확한 빌드에 대한 링크를 제공합니다.
- **서명된 증명:** GitHub는 각 파일이 어떤 빌드로 만들어졌는지 기록을 서명합니다. [GitHub CLI](https://cli.github.com)를 사용하면:

  ```
  gh attestation verify aGoldenMeme.exe -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.apk -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.AppImage -R SirGoldenTaco/agoldenmeme-public
  ```

- **SHA-256 및 VirusTotal:** 각 릴리스는 모든 파일의 SHA-256을 나열하고 VirusTotal 검사 링크(약 70개의 백신 엔진)를 제공합니다.
- **로그 서버 없음:** 이 앱은 로그나 보고서를 보낼 주소가 없습니다.
- **Android 서명 키**는 aGolden 공개 에디션에만 속하며, 인증서 이름에 개인 정보가 없습니다 (`CN=aGolden public edition`).
- **직접 빌드:** 저장소를 포크하고 *앱 빌드* 워크플로우를 실행하거나, PC에서:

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

## 제거하기

> ⚠️ **앱 초기화** 및 **제거**는 되돌릴 수 없습니다: 초안, **나의 밈**, **나의 템플릿**, 즐겨찾기, 다운로드한 AI 모델 및 설정을 삭제하며, Claude 키도 함께 삭제됩니다. **저장한 파일은** 아래 확인란을 선택하지 않는 한 유지됩니다.

**앱 내:** 설정 → **위험 구역** (진한 빨간색, 열기 전까지 접혀 있음). 버튼을 3번 누르면 앱에서 한 번 더 확인하고 삭제되는 항목과 유지되는 항목을 정확히 보여줍니다. '예'라고 응답해야만 실행됩니다.

- **앱 초기화**는 `Settings` 폴더를 비우고 다시 엽니다.
- **제거**는 `Settings` 및 `bin`, 바로 가기, Windows 시작 항목 (Linux: 로그인 시)을 제거한 다음 .exe 파일의 위치를 알려줍니다 (앱 폴더 안에 있는 경우에만 삭제되고, 그렇지 않은 경우 직접 삭제해야 합니다). **저장한 밈은** 유지되지만, **저장된 파일도 삭제 (N개 파일, X MB)** 확인란을 선택하면 삭제됩니다 (기본적으로 선택 해제됨). 사용자가 직접 선택한 폴더는 항상 유지됩니다. 앱 폴더는 내용이 아무것도 남지 않은 경우에만 삭제됩니다.

**수동으로:**

**Windows:** 트레이에서도 닫고 `aGoldenMeme.exe` 파일을 어디에 두었든 삭제한 다음 `C:\Users\<you>\aGolden\aGoldenMeme` (저장한 파일은 `Files` 폴더에 있습니다: 유지하려면 보관하세요)을 삭제합니다. *Windows 시작 시 시작*을 켜둔 경우 먼저 끄십시오.

**Linux:** 트레이에서도 닫고 `aGoldenMeme.AppImage` 파일을 삭제한 다음 `~/aGolden/aGoldenMeme`을 삭제합니다. *로그인 시 시작*을 켜둔 경우 먼저 끄십시오 (또는 `~/.config/autostart`의 파일을 삭제하십시오). 시스템 키링에 저장된 키는 데스크톱 키링 앱으로 삭제할 때까지 유지됩니다.

**Android:** 설정 → 위험 구역 → **제거** (동일한 확인란: 선택하면 `Documents/aGoldenApps/aGoldenMeme`의 저장된 파일이 즉시 삭제되며, Android 자체 제거를 취소하더라도 삭제됩니다) 또는 앱 아이콘을 길게 눌러 제거 (Uninstall)하십시오: 설정 및 키가 함께 삭제됩니다. `Documents/aGoldenApps/aGoldenMeme`에 저장한 파일은 유지됩니다.

## 참고 사항

- Windows 10 / 11 (64비트), Linux (64비트) 및 Android 10 이상.
- 인기 템플릿은 imgflip.com의 다른 사람들의 이미지이며, 공유 시 해당 권리를 존중하십시오.
- `web/fonts`의 글꼴은 오픈 폰트(SIL Open Font License, `web/fonts/LICENSES.txt` 참조)입니다.
- `web/ort`의 AI 엔진은 ONNX Runtime Web (MIT 라이선스, [ONNXRUNTIME-LICENSE.txt](ONNXRUNTIME-LICENSE.txt) 참조)입니다.
- 취미 프로젝트이며, 보증 없이 제공됩니다.
- 버그를 발견하셨나요? [새 이슈 열기](../../issues/new/choose) (개인 정보는 제외해주세요). 보안 문제가 있나요? [SECURITY.md](.github/SECURITY.md)를 참조하세요.

## 변경 사항

[CHANGELOG.md](CHANGELOG.md)를 참조하세요. 각 릴리스에는 이전 버전 이후 변경된 파일 목록과 함께 줄별 비교 링크가 포함되어 있습니다.

## Licence

[MIT](LICENSE).

## About

Windows, Linux 및 Android에서 imgflip의 생성기와 같은 스타일로 밈을 만듭니다: 템플릿, 텍스트, 그림, 드로잉. 계정 없이, 추적 없이.
