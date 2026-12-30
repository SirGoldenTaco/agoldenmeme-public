<!-- source-sha256: c1add89e77b8ad08a844bc9ac0256113990db242ca3660656a09ca005f8ba61f -->
> 이 페이지는 기계 번역되었으며 오류가 있을 수 있습니다. 영어 페이지가 기준입니다: [README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenMeme" width="100%"></p>

# aGoldenMeme

Windows, Linux, Android에서 imgflip 생성기 스타일의 밈을 만듭니다.

자유(Free) 및 오픈 소스입니다. 다운로드 파일은 GitHub에서 이 저장소의 코드로 빌드되며, 직접 확인할 수 있습니다(자세한 내용은 [직접 확인하기](#checking-it-yourself) 참조).

## 언어

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15개 언어: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 및 繁體中文. 영어를 제외한 모든 언어는 로컬 AI 모델로 번역된 후
검토되었습니다: 일부 줄은 영어로 남아 있거나 약간 어색하게 읽힐 수 있습니다. 수정 사항 환영합니다(이슈를 열어 주세요).

앱은 기기의 언어가 지원되는 경우 해당 언어로, 그렇지 않으면 영어로 열립니다. **설정 → Language**를 통해 언제든지 변경할 수 있습니다: 접을 수 있는 메뉴로, 검색 상자가 있으며 각 언어는 해당 언어의 고유 이름으로 표시됩니다. 모든 텍스트는 앱 자체에 포함되어 있습니다(`web/lang/`): 온라인으로 번역되지도 않고 다운로드되지도 않습니다.

## 특별 감사

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): 인간 두뇌, 테스트 및 아이디어
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 인간 두뇌, 테스트 및 아이디어
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 인간 두뇌, 테스트 및 아이디어
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 인간 두뇌, 테스트 및 아이디어

## 미리보기

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-editor-dark.png"><img src="docs/screenshots/meme-editor-dark.png" width="420" alt="에디터"></a><br><b>에디터</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-editor-light.png"><img src="docs/screenshots/meme-editor-light.png" width="420" alt="라이트 테마"></a><br><b>라이트 테마</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-settings-dark.png"><img src="docs/screenshots/meme-settings-dark.png" width="420" alt="설정 (모든 옵션)"></a><br><b>설정 (모든 옵션)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-phone-amoled.png"><img src="docs/screenshots/meme-phone-amoled.png" width="220" alt="안드로이드(AMOLED)"></a><br><b>안드로이드(AMOLED)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-gif-dark.png"><img src="docs/screenshots/meme-gif-dark.png" width="420" alt="움직이는 밈(GIF)"></a><br><b>움직이는 밈(GIF)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-lists-dark.png"><img src="docs/screenshots/meme-lists-dark.png" width="420" alt="목록"></a><br><b>목록</b></td></tr>
</table>

<sub>스크린샷은 이 코드로 제작된 앱 자체의 인터페이스입니다(이름 옆의 작은 *Web* / *Android* 라벨은 캡처 당시 사용된 미리보기 모드입니다). 인기 있는 템플릿 대신 빈 캔버스가 표시되는 이유는, 해당 이미지가 다른 사람들의 소유이기 때문입니다.</sub>

## 첫 실행

처음 열 때(그리고 업데이트 후 한 번), 짧은 **시작 설정**이 모든 설정을 순서대로 안내합니다: 건너뛸 수 있는 단계의 경로로, 각 단계의 설정은 변경한 내용과 **실행 취소**, 항상 보이는 뒤로 및 다음으로 큰 카드 형태로 표시됩니다. 변경하지 않는 한 아무것도 바뀌지 않으며, **시작 설정 건너뛰기**는 모든 것을 그대로 유지하고, 설정 → 시작 설정 → **시작 설정 다시 실행**을 통해 다시 표시할 수 있습니다. **종료 전 확인** (설정, 꺼짐)은 X 및 종료 시 먼저 확인하도록 합니다.

## 기능

- **무엇이든 시작:** 인기 템플릿(또는 🎲 랜덤; 인기 템플릿은 imgflip.com에서 가져오며 *인기 템플릿 보기*를 켜기 전까지 비활성화됨), 나만의 사진, 붙여넣기하거나 공유한 사진, 빈 캔버스(정사각형, 와이드, 세로 또는 스토리, 흰색 또는 검은색) 또는 **콜라주**. 모든 사진을 **내 템플릿** 중 하나로 유지할 수 있으며, ★ 즐겨찾기로 지정할 수 있습니다.
- **템플릿 찾기:** 이름으로 검색하거나, 밈을 설명하여 **✨ AI에게 묻기**(선택 사항, 설정 → AI/인터넷에서 선택한 AI 사용).
- **AI와 인터넷은 원할 때까지 꺼져 있습니다.** 설정 → **AI/인터넷**: **✨에 답하는 대상**은 기본적으로 **끔** 상태입니다(어디에도 ✨ 버튼이 없고, AI로 전송되는 것이 아무것도 없습니다) 그리고 **인터넷**도 기본적으로 꺼져 있습니다(꺼져 있을 때, 인기 템플릿, imgflip 검색 및 관련 템플릿, 🔍 더 선명하게 복사, 지우개 및 배경 제거기의 첫 다운로드가 온라인으로 연결되지 않으며, 앱은 그 이유를 알려줍니다; 업데이트 확인은 자체 스위치를 가짐). AI 선택지: **Claude**(나만의 키), **OpenRouter**(나만의 키), **기타 서비스**(직접 입력하는 OpenAI 호환 주소 및 키) 또는 **이 PC (Ollama)**(컴퓨터를 벗어나는 것이 없음). 여러 개를 선택하면 각 ✨ 요청 시 어느 것이 답할지 묻습니다.
- **텍스트 상자:** 드래그하여 이동, 모서리나 측면을 드래그하여 크기 조정, 둥근 핸들을 사용하여 회전; 텍스트는 맞춰서 축소됩니다. 상자별: 글꼴, 색상, 윤곽선, 대문자, 그림자, 정렬, 투명도.
- **추가 도구:** **+ 이미지**, **그리기**, **간격**(사진 주위의 빈 스트립), **회전** 및 미러, **✂️ 자르기**(프레임을 드래그하거나 Free, 1:1, 4:3, 16:9 또는 9:16 선택; **빈 가장자리 잘라내기**는 빈 테두리를 트리밍), 실행 취소 / 다시 실행, 확대.
- **움직이는 밈:** GIF(움직이는 WebP와 PNG도)는 편집기에서도 계속 움직이며, 기본 사진으로도 위에 추가한 사진으로도 쓸 수 있습니다. **GIF**에는 재생, 시작과 끝, 속도, 크기(**10MB 미만**은 디스코드에 맞음), **정지 사진으로 만들기**가 있고, 글자를 일부 구간에만 표시할 수 있습니다. **GIF 저장**은 기기에서 파일을 만듭니다. **복사**를 누르면 클립보드에 들어가 채팅에 바로 붙여넣을 수 있습니다(Windows, Linux는 `wl-clipboard` 또는 `xclip` 필요).
- **✂️ 지우개 & 잘라내기:** 배경을 제거하거나 사물을 지우기 위해 **내 기기에** 실행되는 두 개의 작은 오픈 AI 모델을 사용합니다. 첫 번째로, 앱은 다운로드하기 전에 묻습니다(*보내는 내용* 참조); **취소**하면 아무것도 다운로드되지 않습니다.
- **🔍 더 선명하게 복사:** 웹에서 내 사진의 가장 크고 선명한 사본을 선택한 역 이미지 검색 엔진을 통해 찾습니다. 선택하기 전까지 아무것도 선택되지 않습니다(*보내는 내용* 참조). 엔진이 검색을 거부하거나 로봇 확인을 요구하거나 접근할 수 없는 경우, 앱은 그렇게 알려줍니다(예: *"TinEye가 검색을 거부했습니다 (에러 405)"*), "찾을 수 없음"이라고 하지 않습니다.
- **목록:** 목록을 채팅용 작고 선명한 그림으로 만듭니다. 줄을 입력하거나 **붙여넣기…**를 쓰세요(한 줄에 이름 하나, 또는 글 전체: 제목, 머리글, 이름, 작은 글자, 개수, 순서, 메모를 읽습니다). 섹션은 위아래로 또는 나란히 놓이고, 각각 기호와 색을 가집니다. 배치(한 줄, 두 줄, 카드, 태그, 이름만), 1~4열, 글꼴, 색, 테두리를 고르거나 **🎲 깜짝 디자인**으로 준비된 디자인 100가지 중 하나를 쓰세요(AI 없음, 온라인 통신 없음). **그림 복사**, **저장** 또는 **글로 복사**. **실행 취소**는 삭제한 목록도 되돌리고, **이 디자인 보관**은 다음 목록을 위해 디자인을 보관합니다. AI를 골랐다면 **✨ 디자인 만들기**와 **✨ AI 깜짝 디자인**이 대신 디자인합니다. **+ 줄**, **+ 하위 줄**, **+ 섹션**으로 직접 만들 수 있고, ⋮⋮를 끌면 무엇이든 다른 곳으로 옮겨지며, **줄 길이**로 줄이 바뀌는 위치를 정합니다.
- **출력:** **⧉ 새 버전**, **저장**(PNG, JPG 또는 GIF), **복사**(Windows 및 Linux), **공유**(Android).
- **초안:** 모든 변경 사항이 유지되므로, 완성되지 않은 밈은 닫은 후에도 다시 나타납니다. 저장된 밈은 **내 밈**에 남아 있습니다(컴퓨터: 큰 미리보기가 있는 테이블), 다시 수정할 준비가 되어 있습니다. 사진 미리보기를 눌러 더 크게 볼 수 있습니다.
- **외부에서 사진 열기:** aGoldenMeme으로 사진을 열거나(.exe에 드롭), 앱이 이미 열려 있는 동안에도 가능합니다.
- **컴퓨터에서:** 왼쪽에 템플릿, 가운데에 밈, 오른쪽에 텍스트 상자. 탭은 상단 줄에 있으며, 오른쪽에 설정과 업데이트 확인이 있습니다; 큰 텍스트일 때 상단 줄은 한 줄로 유지됩니다(앱 자체 항목이 먼저 짧아지고, 그런 다음 업데이트 확인과 설정이 아이콘이 됨).
- **설정:** 넓은 창에서 모든 그룹은 카드이며, 2 또는 3열로 배치되고, 상단에 검색이 하나 있습니다(이것은 근접 일치도 찾음), 그리고 업데이트와 위험 구역이 하단 전체에 걸쳐 있습니다. **앱 위치**는 .exe(AppImage)를 **보기** 및 **이동…** 버튼과 함께 표시합니다(Windows에서 시작 및 바로 가기가 따라감).
- **백업 (선택 사항, 끔):** 설정 옆의 저장 아이콘. 앱 설정의 사본(키만 비밀번호로 잠긴 사본에 포함)을 선택한 위치로 전송합니다: **폴더**(OneDrive, Google Drive 또는 Dropbox 폴더도 작동), **USB 키**(연결 시 복사) 또는 **WebDAV / Nextcloud**(인터넷이 켜져 있을 때만), 각 변경 사항, 하루에 한 번 또는 누를 때만. **비밀번호로 잠금**은 사본을 암호화합니다(AES-256-GCM, scrypt로 비밀번호에서 키 생성); **비교**는 차이점을 표시하고, 사본을 가져오는 것은 앱 자체의 설정 이름만 기록합니다. Android에서는 직접 고른 폴더나 WebDAV / Nextcloud에 저장하며, 모든 사본은 앱 안에도 보관됩니다.
- **로그:** 앱은 이 컴퓨터에만 자체 오류의 짧은 목록을 유지합니다(`Settings\logs\errors.txt`, 최대 512 KB, 이전 파일 하나 유지; 초기화 시 비움). 전송되는 것이 없습니다. **내 로그 내보내기**는 개인 정보(사용자 이름, 이 컴퓨터의 이름, 홈 폴더, 이메일 및 인터넷 주소, 키)를 먼저 제거한 사본을 저장하고, 저장하기 전에 표시합니다.
- **터치 스크린:** 탭을 변경하려면 왼쪽 또는 오른쪽으로 스와이프(Android에서는 하단 탭 바를 따라도 됨).
- **업데이트:** *업데이트 확인*(Android: 아래로 당김); 업데이트를 누를 때만 설치됩니다. *앱을 열 때 업데이트 확인*은 선택 사항입니다. *업데이트 확인을 누르면 즉시 설치*(설정 → 업데이트, 끔)는 사용자가 시작한 확인에서 발견한 버전을 설치합니다.
- **내 테마:** Light, Dark 및 AMOLED 테마, 텍스트 크기, 움직임, 트레이 옵션 및 *Windows 시작 시 실행*(Linux: *로그인 시 실행*), 모두 끔. Linux에서 트레이 아이콘은 AppIndicator 지원이 필요합니다(GNOME에서는 확장 프로그램).

**모든 항목은 기본적으로 꺼져 있습니다.** 설정의 모든 스위치는 앱을 처음 열었을 때 꺼져 있으며, 아무것도 누르기 전까지는 앱이 온라인에 연결되지 않습니다. 테마는 사용자가 직접 선택할 때까지 기기의 라이트/다크 설정을 따릅니다.
텍스트 상자 스타일(대문자, 윤곽선, 그림자), JPG로 저장, 작은 미밈 더 선명하게, 템플릿 제안 및 "Made with" 링크도 기본적으로 꺼져 있습니다. **설정 → AI/인터넷:** **인터넷**은 꺼져 있고 **Who answers ✨**는 **끔**으로 시작합니다. **백업**은 꺼져 있습니다. 로그는 이 컴퓨터에만 저장됩니다.

## 다운로드 및 실행

### Windows 10 / 11 (64-bit)
1. [최신 릴리스](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest)에서 **`aGoldenMeme.exe`**를 다운로드하세요.
2. 실행하세요. 설치할 것이 없습니다.
3. 파일은 코드 서명이 되어 있지 않습니다(매년 비용이 발생하므로). 따라서 Windows에서 *"Windows가 PC를 보호했습니다"*라는 메시지가 표시될 수 있습니다: **자세한 정보 → 그래도 실행**을 클릭하세요. 이 파일이 실제로 이 코드에서 빌드되었는지 확인하려면 [직접 확인하기](#checking-it-yourself)를 참조하세요.

### Linux (64-bit)
1. [latest release](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest)에서 **`aGoldenMeme.AppImage`**를 다운로드합니다.
2. 실행 가능하도록 설정합니다: 마우스 오른쪽 버튼 클릭 → 속성 → *Allow executing file as program* 또는 `chmod +x aGoldenMeme.AppImage`.
3. 파일을 엽니다. 설치할 것이 없으며 관리자 권한이 필요하지 않습니다. 열리지 않으면 터미널에서 실행하여 원인을 확인하세요. 일부 시스템에서는 AppImage에 FUSE 2가 필요합니다 (Ubuntu 24.04 이상: `sudo apt install libfuse2t64`).

### Android 10 이상
1. 휴대폰에서 [최신 릴리스](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest)에서 **`aGoldenMeme.apk`**를 다운로드하세요.
2. 파일을 열고 Android가 요청할 때 브라우저가 앱을 설치할 수 있도록 허용하세요.
3. 설치하세요. 업데이트는 이 저장소에서만 제공됩니다.

또는 모든 aGolden 앱을 설치하고 업데이트하는 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)에서 설치할 수도 있습니다.

.exe와 AppImage는 파일을 배치한 어떤 폴더에서든 실행되며, 언제든지 이동할 수 있습니다: 앱이 유지하는 데이터는
해당 앱의 자체 폴더에 저장됩니다(자세한 내용은 [데이터 저장 위치](#where-it-keeps-things) 참조), 해당 폴더 옆에는 저장되지 않습니다.

## 데이터 저장 위치

- **Windows:** 앱이 유지하는 모든 데이터는 Windows 계정 내의 한 폴더인 `C:\Users\<you>\aGolden\aGoldenMeme`에 있습니다:
  `Settings` (초안, My memes, My templates, 즐겨찾기, 앱 설정, 다운로드된 AI 모델, 추가한 경우 AI 키, 앱 자체의 오류 목록이 담긴 `logs`), `Files` (다른 폴더를 선택하지 않는 한 저장된 밈), 그리고 앱이 도우미 프로그램이 필요한 경우 `bin` (모든 시작 전에 SHA-256으로 검증; 임시 폴더에서 실행되지 않음). 계정만 열 수 있으므로 공유 PC의 각 계정은 각각 독립적입니다.
- **Linux:** `~/aGolden/aGoldenMeme`에 동일하게 저장됩니다.
- **Android:** 설정과 키는 앱 내부에 유지되며, 저장하는 파일은 `Documents/aGoldenApps/aGoldenMeme`로 이동합니다 (이전 폴더는 한 번만 그곳으로 이동; Android가 이동을 허용하지 않는 파일은 원위치에 유지).
- **.exe (또는 AppImage)는 어떤 폴더에나 둘 수 있으며** 언제든 이동할 수 있습니다: 어디에 있는지와 무관합니다. 스스로 이동하지 않습니다.
- **이전 버전에서 넘어오는 경우:** 설정은 `%APPDATA%\aGoldenMeme` (Linux `~/.config/aGoldenMeme`)에서 한 번만 이곳으로 이동됩니다;
  복사본이 확인된 후에만 이전 폴더가 삭제됩니다. 이전 버전이 사용하던 파일 폴더에 여전히 파일이 남아 있으면 계속 사용됩니다 (스스로 이동하지 않음).
- **키와 비밀번호 (AI 키, WebDAV 및 Backup 비밀번호)는 암호화되어 저장됩니다:** Windows에서는 계정 보호를 위한 Windows 자체 보호(DPAPI), Linux에서는
  시스템 키링(키링이 없는 경우: 앱 실행 중에만, 따라서 다음에 다시 입력), Android에서는 Android Keystore.
  이전 버전에서 평문으로 유지하던 키는 처음 읽을 때 암호화됩니다.

**설정 → 저장 중 → 변경…**에서 다른 폴더를 선택할 수 있으며, **기본값 사용**으로 되돌릴 수 있습니다. 변경 시 이미 저장된 내용을 이동할지 묻습니다: 사용자가 선택한 폴더에서는 아무것도 이동하지 않습니다 (앱 자체의 Files 폴더에서만 이동); 해당 폴더의 다른 내용은 그대로 유지되며, 앱 자체의 내용이 없으면 묻지 않습니다. 설정 → **앱 위치**에서 앱 자체의 위치를 **보기** 및 **이동…**과 함께 확인할 수 있습니다.

## PC에서 접근하는 항목

### Windows
| | |
|---|---|
| **Reads** | 열거나 붙여넣거나 드롭한 이미지들. |
| **Notes from aGoldenHub** | 앱이 실행되는 동안, 앱은 자체 `설정` 폴더 내의 두 개의 작은 메모 파일(`quit.txt`, [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)이 앱을 업데이트하거나 제거하거나 닫기 전에 남기거나, **Force close**를 선택할 때 이 앱의 두 번째 복사본이 남기는 파일(열려 있는 복사본은 정상적인 방식으로 종료됨)과 `raise.txt`, aGoldenHub가 이미 열려 있는 상태에서 해당 앱에서 앱을 클릭할 때 남기는 파일(앞으로 가져옴))을 약 2초에 한 번씩 확인합니다. 앱은 메모를 삭제하고 그 내용에서 아무것도 읽지 않으며, 시작 시 남은 메모도 삭제합니다. 어떤 것도 온라인으로 전송되지 않습니다. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenMeme\Files` (저장된 밈) 및 `C:\Users\<you>\aGolden\aGoldenMeme\Settings` (초안, My memes, My templates, 즐겨찾기, 설정, 다운로드된 AI 모델, 추가한 AI 키(암호화), `logs`: 앱 자체의 오류 목록). |
| **Changes to Windows** | *Start with Windows*를 켠 경우에만: 사용자 시작 목록(작업 관리자 → 시작 앱)에 항목 하나가 추가되며, 꺼지면 제거됩니다. |
| **Administrator rights** | 절대 요청하지 않습니다. |

### Linux
| | |
|---|---|
| **Reads** | 열거나 붙여넣거나 끌어다 놓은 이미지들입니다. |
| **Writes** | `~/aGolden/aGoldenMeme/Settings` (초안, My memes, My templates, 즐겨찾기, 설정, 다운로드된 AI 모델, 추가한 경우 암호화된 AI 키, `logs`: 앱 자체의 오류 목록) 및 `~/aGolden/aGoldenMeme/Files` (저장된 밈). 선택한 업데이트가 설치되는 동안: 새 `.AppImage`가 실행 중인 파일 옆에 다운로드된 후 해당 파일 이름으로 변경됩니다. |
| **Changes to your system** | *Start when I sign in*을 켠 경우에만: `~/.config/autostart`에 파일 하나가 생성되며, 꺼지면 삭제됩니다. |
| **Administrator rights** | 절대 요청하지 않습니다. |

### Android
| | |
|---|---|
| **읽기** | 열거나, 붙여넣거나, 공유한 이미지. |
| **쓰기** | `Documents/aGoldenApps/aGoldenMeme` (저장된 밈) 및 자체 전용 저장소. 백업이 켜져 있을 때만: 고른 폴더에 설정 사본. |
| **권한** | 인터넷; 자체 업데이트 설치 (Android가 요청). |

## 인터넷으로 전송되는 내용

**기본적으로:** 아무것도 전송되지 않습니다. *업데이트 확인*을 누를 때(Windows 및 Linux; 또는 Android에서 아래로 내릴 때)만 업데이트를 확인하거나, *앱을 열 때 업데이트 확인*을 켜두면 앱이 열릴 때마다 확인합니다. 스스로 설치하지는 않습니다: *업데이트 확인을 누르면 바로 설치*를 켜지 않는 한, *업데이트*를 눌러야 합니다(켜두면 사용자가 시작한 확인에서 발견된 항목이 설치됩니다).

- **Windows의 경우,** 내장 철자 검사기가 꺼져 있어 앱이 열릴 때 철자 사전이 다운로드되지 않습니다.

나머지 모든 동작은 해당 기능을 사용할 때만 발생합니다:

- **템플릿 (켜기 전까지 꺼짐):** `api.imgflip.com`, `i.imgflip.com`, `imgflip.com`: *인기 템플릿 보기*의 인기 목록과 이미지, 그리고 *편집기에서 관련 템플릿 보기*의 편집기 내 관련 템플릿. 사용자의 데이터는 전송되지 않습니다.
- **선택한 AI** (설정 → AI/인터넷, 기본값 끔), **✨ AI에게 묻기**, "이것과 비슷한 것" 및 *"이것과 비슷한 것" 및 관련 템플릿에 AI 사용*에만 적용: 사용자가 입력한 내용과 템플릿 이미지의 작은 복사본, 그리고 사용자의 키. **Claude:** `api.anthropic.com`; **OpenRouter:** `openrouter.ai`; **기타 서비스:** 사용자가 입력한 주소; **이 PC (Ollama):** `127.0.0.1:11434`, 이는 사용자의 컴퓨터를 절대 벗어나지 않습니다. **목록**의 ✨ 디자인 만들기와 ✨ AI 깜짝 디자인은 설명한 디자인, 목록의 지금 디자인, 줄 수, 글자 길이만 보냅니다. 이름, 작은 글자, 제목은 절대 보내지 않습니다.
- **WebDAV / Nextcloud**, WebDAV 위치로 백업을 켜고 인터넷이 켜져 있는 경우에만: 백업 복사본, 사용자가 입력한 주소로.
- **✂️ 지우개 & 잘라내기:** 처음에는 앱이 *"이것은 huggingface.co에서 약 72 MB를 한 번 다운로드합니다. 계속하시겠습니까?"*라고 묻습니다. **다운로드** 후에만 배경 제거기 *briaai/RMBG-1.4* (약 44 MB)와 지우개 *MI-GAN* (약 28 MB)를 `huggingface.co`(파일 호스트 `us.aws.cdn.hf.co`에서 제공)에서 가져오고, 이를 유지하며 다시 묻지 않습니다. **취소**하면 아무것도 다운로드되지 않습니다. AI 엔진 자체(ONNX Runtime Web)는 앱에 내장되어 있습니다. 사용자의 사진은 사용자의 기기에 남아 있습니다.
- **🔍 더 선명하게 복사:** 버튼을 누를 때에만: **사용자의 사진**(최대 1400 px 복사본)은 설정에서 체크한 검색 엔진(Yandex, Google Lens, Bing, TinEye(결과 주소를 통해, `tineye.com/api/v1/result_json/`), SauceNAO, IQDB; 처음에는 아무것도 체크되지 않음)에만 전송됩니다. 그들이 찾은 페이지와 이미지는 비교를 위해 열리고 다운로드됩니다.
- **웹 페이지의 GIF:** 브라우저에서 복사한 GIF나 그 링크를 붙여넣거나 끌어다 놓고 인터넷이 켜져 있으면, 그 페이지의 주소에서 사진을 가져옵니다. 사용자의 정보는 전송되지 않습니다.
- **업데이트 확인:** `github.com`: 이 저장소의 "최신 릴리스" 주소가 가리키는 곳(즉, 최신 버전)과 업데이트를 누를 때 파일의 일반 다운로드 링크. GitHub는 이 둘 중 어느 것도 시간당 한도에 포함하지 않습니다; 만약 "너무 많습니다"라고 표시되면, 앱이 다시 시도할 시간을 알려줍니다.

- **aGoldenHub 카드와 바** (설정 → aGoldenHub): 카드는 다른 공개 aGolden 앱 중 하나를 링크와 함께 표시합니다
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **앱 하단에 aGoldenHub 바 표시** (처음에는 꺼짐)는 그것들을 순환하는 바를 추가합니다. 둘 다
  일반 링크입니다: 하나를 클릭할 때까지 아무것도 로드되거나 전송되지 않습니다.

코드에 포함된 주소 목록은 여기까지입니다. 계정, 광고, 분석, 로그 서버가 없습니다. AI 키를 추가하더라도 해당 키는 사용자의 기기에만 저장되며, 해당 키가 속한 AI 서비스로만 전송됩니다.

## 팝업 및 명령 창

모든 질문과 메시지는 앱 자체의 팝업이며, 고유한 스타일을 가집니다. 명령 창은 두 가지 경우에만 표시되며, 앱 내 팝업이 먼저 이를 알리고 해당 창이 수행하는 작업을 설명합니다: 업데이트가 설치되는 동안(**업데이트 to v…**, **강제 업데이트**, 또는 **업데이트 확인을 누르면 즉시 설치**: Windows 자체의 명령 프롬프트가 앱이 닫힐 때까지 대기한 후, 기존 .exe 대신 새 버전을 배치하고 앱을 다시 열며 스스로 닫힘)과 위험 구역(Danger zone)의 **앱 초기화** / **제거** 시(앱이 닫힌 후 작업을 완료).

**강제 종료**(이미 하나 열려 있는 상태에서 두 번째 복사본을 열 때 제공): 열려 있는 복사본이 관리자 권한으로 실행 중이고 Windows가 종료를 거부하면, 팝업이 이를 알려 먼저 확인을 요청합니다. **예**를 선택한 후에만 앱이 Windows PowerShell을 창 없이 한 번 실행하여 Windows에 관리자 권한을 요청(Windows가 자체 질문을 표시)하고 해당 복사본을 닫습니다; 그 외 다른 작업은 실행되지 않습니다. **아니오**를 선택하면 모든 것이 그대로 유지됩니다.

**종료할까요?** 질문(**종료 전 확인**이 켜져 있을 때 표시)에는 **다시 묻지 않음** 상자가 있습니다: 이 상자를 체크하고 **종료**를 누르면 **종료 전 확인**이 꺼지고, 설정에서 다시 켤 수 있습니다. 다른 팝업에는 이러한 상자가 없으며, 위험 구역(Danger zone)과 파일을 이동하거나 삭제하는 모든 작업은 매번 확인을 요청합니다.

## 직접 확인하기

- **코드:** 앱이 실행하는 모든 것은 이 저장소에 있습니다(Windows와 Linux용 `desktop/` 및 `web/`, Android용 `android/`).
- **GitHub에 의해 빌드됨:** 모든 릴리스는 이 코드([`.github/workflows/build.yml`](.github/workflows/build.yml))를 기반으로 GitHub Actions가 GitHub 자체의 머신에서 생성합니다. 수동으로 업로드되는 것은 없습니다. 각 릴리스는 커밋을 명시하고 정확한 빌드로 링크합니다.
- **서명된 증명:** GitHub는 각 파일을 만든 빌드에 대한 기록에 서명합니다. [GitHub CLI](https://cli.github.com)를 사용하면:

  ```
  gh attestation verify aGoldenMeme.exe -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.apk -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.AppImage -R SirGoldenTaco/agoldenmeme-public
  ```

- **SHA-256 and VirusTotal:** 모든 릴리스에서 각 파일의 SHA-256을 나열하고 VirusTotal 스캔(약 70개의 안티바이러스 엔진)에 대한 링크를 제공합니다.
- **로그 서버 없음:** 앱에는 로그나 보고서를 전송할 대상 주소가 없습니다.
- **Android 서명 키**는 aGolden 공개 버전에만 속하며, 해당 인증서에는 개인 이름이 명시되지 않습니다(`CN=aGolden public edition`).
- **직접 빌드하기:** 저장소를 포크하고 *Build apps* 워크플로를 실행하거나, PC에서:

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

> ⚠️ **앱 초기화**와 **설치 제거**는 되돌릴 수 없습니다: 초안, **내 밈**, **내 템플릿**, 즐겨찾기, 다운로드한 AI 모델 및 해당 설정, AI 키와 오류 로그가 삭제됩니다. 아래 상자를 체크하지 않는 한 **저장한 파일은 유지**되며, 백업의 사본(`Backups` 및 사용자가 선택한 위치)도 유지됩니다: 원치 않는 경우 직접 삭제하십시오.

**앱에서:** 설정 → **위험 구역**(어두운 빨간색, 열기 전까지 접혀 있음). 버튼을 3회 누르면 앱이 한 번 더 확인하고 정확히 무엇이 삭제되고 무엇이 유지되는지 표시합니다; 사용자가 확인하지 않으면 아무 일도 일어나지 않습니다.

- **앱 초기화**는 `Settings` 폴더를 비우고 다시 엽니다.
- **설치 제거**는 `Settings`와 `bin`, 바로가기 및 Windows 시작 시 실행(Linux: 로그인 시)을 제거한 후 .exe 파일의 위치를 알려줍니다(앱 폴더 안에 있는 경우에만 함께 삭제되며, 그렇지 않으면 직접 삭제해야 합니다). **저장한 밈은 유지**되지만, **저장한 파일도 함께 삭제 (N개 파일, X MB)**를 체크한 경우를 제외합니다(기본값은 체크 해제). 사용자가 직접 선택한 폴더는 항상 유지됩니다. 앱 폴더는 안에 아무것도 남지 않은 경우에만 삭제됩니다.

**수동으로:**

**Windows:** 종료(트레이에서도)한 후 `aGoldenMeme.exe`를 어디에 두었든 삭제하고, `C:\Users\<you>\aGolden\aGoldenMeme`를 삭제합니다(해당 `Files` 폴더에는 저장한 항목이 들어 있으므로 유지하려면 남겨 두십시오). *Windows 시작 시 실행*을 켰다면 먼저 끄십시오.

**Linux:** 종료(트레이에서도)한 후 `aGoldenMeme.AppImage`를 삭제하고, `~/aGolden/aGoldenMeme`를 삭제합니다. *로그인 시 실행*을 켰다면 먼저 끄십시오(또는 `~/.config/autostart`의 해당 파일을 삭제하십시오). 시스템 키링에 저장된 키는 데스크톱의 키링 앱으로 제거할 때까지 남아 있습니다.

**Android:** 설정 → Danger zone → **설치 제거**(동일한 상자를 포함: 체크 시 `Documents/aGoldenApps/aGoldenMeme`의 저장 파일이 즉시 삭제되며, 이후 Android 자체의 설치 제거를 취소해도 마찬가지입니다) 또는 일반 앱처럼 설치 제거(아이콘을 길게 누름 → 설치 제거): 설정과 키가 함께 제거되며, `Documents/aGoldenApps/aGoldenMeme`에 저장한 파일은 유지됩니다.

## 참고 사항

- Windows 10 / 11 (64-bit), Linux (64-bit) 및 Android 10 이상.
- 인기 템플릿은 다른 사람들의 사진이며 imgflip.com에서 가져온 것입니다. 공유 시 저작권을 존중해 주세요.
- `web/fonts`의 글꼴은 오픈 글꼴입니다(SIL Open Font License, `web/fonts/LICENSES.txt` 참조).
- `web/ort`의 AI 엔진은 ONNX Runtime Web입니다(MIT 라이선스, [ONNXRUNTIME-LICENSE.txt](ONNXRUNTIME-LICENSE.txt) 참조).
- 취미 프로젝트로, 있는 그대로 제공되며 보증이 없습니다.
- 버그를 발견하셨나요? [이슈를 열어 주세요](../../issues/new/choose) (개인 정보는 포함하지 마세요). 보안 문제가 있나요? [SECURITY.md](.github/SECURITY.md)를 확인해 주세요. 앱에서는 **설정 → 아이디어 제안 또는 버그 신고** (이 페이지가 열리며, 앱 자체는 아무것도 보내지 않습니다).

## 변경 사항

[CHANGELOG.md](CHANGELOG.md)를 참조하세요. 각 릴리스에는 이전 릴리스 이후 변경된 파일 목록과 라인별 비교 링크가 함께 제공됩니다.

## 라이선스

[MIT](LICENSE).

## About

Windows, Linux 및 Android에서 imgflip의 생성기 스타일로 밈을 만듭니다: 템플릿, 텍스트, 이미지, 드로잉. 계정 없이, 추적 없음.
