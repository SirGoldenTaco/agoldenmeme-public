<!-- source-sha256: b27367153dd1f5dca47d83ebcba23bef2948785e5b0d5a867fd521d37c8d4fdc -->
> Esta página foi traduzida automaticamente e pode conter erros. A página em inglês é a referência: [README.md](README.md).

# aGoldenMeme

Cria memes no Windows, Linux e Android, no estilo do gerador do imgflip.

Gratuito e de código aberto. Os downloads são construídos a partir do código deste repositório pelo GitHub, e você pode verificar isso por conta própria (veja [Verificando por si mesmo](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 e 繁體中文. Todos exceto o English foram traduzidos com um modelo de IA local e então verificados: algumas linhas podem permanecer em English ou soar um pouco rígidas. Correções são bem-vindas (abra uma issue).

O app abre no idioma do seu dispositivo quando disponível, em English caso contrário. **Configurações → Idioma** permite alterá-lo a qualquer momento: um menu que pode ser recolhido, com uma caixa de pesquisa, cada idioma escrito em seu próprio nome. Todo o texto está dentro do app (`web/lang/`): nada é traduzido online e nada é baixado.

## Agradecimentos especiais

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cérebro humano, testes e ideias
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cérebro humano, testes e ideias
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cérebro humano, testes e ideias
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cérebro humano, testes e ideias

## Prévia

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-editor-dark.png"><img src="docs/screenshots/meme-editor-dark.png" width="420" alt="The editor"></a><br><b>O editor</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-editor-light.png"><img src="docs/screenshots/meme-editor-light.png" width="420" alt="Light theme"></a><br><b>Tema claro</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-settings-dark.png"><img src="docs/screenshots/meme-settings-dark.png" width="420" alt="Settings (every option)"></a><br><b>Configurações (todas as opções)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-phone-amoled.png"><img src="docs/screenshots/meme-phone-amoled.png" width="220" alt="On Android (AMOLED)"></a><br><b>No Android (AMOLED)</b></td></tr>
</table>

<sub>As capturas de tela são a própria interface do app criada a partir deste código (a pequena etiqueta *Web* / *Android* ao lado do nome indica o modo de visualização em que foram tiradas). Uma tela em branco é mostrada em vez de um modelo popular, porque essas imagens pertencem a outras pessoas.</sub>

## Primeiro início

Na primeira vez que você abrir o aplicativo (e uma vez após uma atualização), uma breve **Configuração inicial** percorre cada configuração, uma tela por vez. Nada muda a menos que você altere; **Pular a configuração inicial** deixa tudo como está, e Configurações → Configuração inicial → **Executar a configuração inicial novamente** a exibe novamente. **Perguntar antes de sair** (Configurações, desativado) faz com que o X e Sair perguntem primeiro.

## O que ele faz

- **Comece com qualquer coisa:** um template popular (ou 🎲 Aleatório; os templates populares vêm de imgflip.com e estão desativados até você ativar *Mostrar os templates populares*), sua própria imagem, uma imagem colada ou compartilhada, uma tela em branco (quadrada, ampla, alta ou história, branca ou preta) ou uma **Colagem**. Mantenha qualquer imagem como um dos seus **Meus templates**; ★ favoritos.
- **Encontre templates:** pesquise por nome ou descreva o meme e **✨ Pergunte ao Claude** (opcional, com sua própria chave de API do Claude).
- **A IA permanece fora de vista até você querer.** Configurações → **Mostrar recursos de IA** começa desativado: até você ativá-lo, nada sobre IA aparece em nenhum lugar no aplicativo, todas as configurações de IA estão desativadas e nada é enviado para uma IA.
- **Caixas de texto:** arraste para mover, arraste um canto ou lado para redimensionar, o cabo redondo para girar; o texto diminui para caber. Por caixa: fonte, cor, contorno, TODAS AS MAIÚSCULAS, sombra, alinhamento, transparente.
- **Mais ferramentas:** **+ Imagem**, **Desenhar**, **Espaço** (uma faixa vazia ao redor da imagem), **Girar** e espelhar, desfazer / refazer, zoom.
- **✂️ Apagar & recortar:** remova o fundo ou apague coisas, com dois pequenos modelos de IA que são executados **no seu dispositivo**. Na primeira vez, o aplicativo pergunta antes de baixá-los (veja *O que ele envia*); **Cancelar** não baixa nada.
- **🔍 Cópia mais nítida:** encontra a cópia maior e mais nítida da sua imagem na web, através dos mecanismos de pesquisa reversa de imagem que você escolher. Nenhum é marcado até você selecioná-los (veja *O que ele envia*). Se um mecanismo recusar a pesquisa, pedir uma verificação de robô ou não puder ser alcançado, o aplicativo informa (por exemplo *"TinEye recusou a pesquisa (erro 405)"*), nunca "nada encontrado".
- **Saída:** **⧉ Nova versão**, **Salvar** (PNG ou JPG), **Copiar** (Windows e Linux), **Compartilhar** (Android).
- **Rascunhos:** cada alteração é mantida, então um meme inacabado retorna após o fechamento. Memes salvos permanecem em **Meus memes**, prontos para serem alterados novamente.
- **Atualizações:** *Verificar atualizações* (Android: arraste para baixo); instalado apenas quando você pressionar Atualizar. *Verificar atualizações quando o aplicativo abrir* é opcional. *Instalar imediatamente quando eu pressionar Verificar atualizações* (Configurações → Atualizações, desativado) instala uma versão que uma verificação que você iniciou encontra.
- **Sua aparência:** Temas Claro, Escuro e AMOLED, tamanho do texto, opções da bandeja e *Iniciar com o Windows* (Linux: *Iniciar quando eu entrar*), todos desativados. No Linux, o ícone da bandeja precisa de suporte ao AppIndicator (no GNOME, uma extensão).

**Tudo começa desligado.** Todas as opções em Configurações estão desligadas na primeira vez que você abre o app, e ele não se conecta à internet até que você pressione algo. O tema segue a configuração clara/escura do seu dispositivo até que você escolha um.
Estilos de caixa de texto (TODAS MAIÚSCULAS, contorno, sombra), Salvar como JPG, Memes pequenos mais nítidos e as sugestões de modelo também começam desligados.

## Baixar e executar

### Windows 10 / 11 (64-bit)
1. Baixe **`aGoldenMeme.exe`** da [última versão](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Execute-o. Não há necessidade de instalação.
3. O arquivo não é assinado digitalmente (isso custa dinheiro anualmente), então o Windows pode exibir *"O Windows protegeu seu computador"*: clique em **Mais informações → Executar de qualquer forma**. Para ter certeza de que o arquivo foi realmente construído a partir deste código, veja [Verificando por conta própria](#checking-it-yourself).

### Linux (64-bit)
1. Baixe **`aGoldenMeme.AppImage`** da [última versão](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Torne-o executável: clique com o botão direito → Propriedades → *Permitir executar o arquivo como programa*, ou `chmod +x aGoldenMeme.AppImage`.
3. Abra-o. Nada para instalar, sem necessidade de direitos de administrador. Se não abrir, inicie-o a partir do terminal para ver o motivo; alguns sistemas precisam do FUSE 2 para AppImages (Ubuntu 24.04 ou mais recente: `sudo apt install libfuse2t64`).

### Android 10 ou mais recente
1. Baixe o **`aGoldenMeme.apk`** da [última versão](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) no seu telefone.
2. Abra-o e permita que seu navegador instale aplicativos quando o Android solicitar.
3. Instale. As atualizações vêm apenas deste repositório.

Ou instale a partir do [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), que instala e atualiza todos os aplicativos aGolden.

O .exe e o AppImage são executados de qualquer pasta que você os colocar, e você pode movê-los a qualquer momento: o que o aplicativo mantém está em
sua própria pasta (veja [Onde ele guarda as coisas](#where-it-keeps-things)), nunca ao lado dele.

## Onde ele guarda as coisas

- **Windows:** tudo que o app guarda fica em uma pasta da sua conta Windows, `C:\Users\<you>\aGolden\aGoldenMeme`:
  `Settings` (rascunhos, Meus memes, Meus templates, favoritos, suas configurações, os modelos de IA quando baixados, sua chave Claude se você adicionar uma), `Files` (seus memes salvos, a menos que você escolha outra pasta) e, se o app precisar de um programa auxiliar, `bin` (verificado com seu
  SHA-256 antes de cada inicialização; nada é executado de uma pasta temporária). Somente sua conta pode abri-la, então cada conta
  em um PC compartilhado tem a sua própria.
- **Linux:** o mesmo, em `~/aGolden/aGoldenMeme`.
- **Android:** configurações e chaves ficam dentro do app; arquivos que você salva vão para `Documents/aGoldenApps/aGoldenMeme` (pastas mais antigas são movidas para lá uma vez; um arquivo que o Android não permite mover permanece onde está).
- **O .exe (ou AppImage) pode ficar em qualquer pasta** e você pode movê-lo a qualquer momento: nada depende de onde ele está. Ele nunca
  se move sozinho.
- **Vindo de uma versão anterior:** suas configurações são movidas para cá uma vez de `%APPDATA%\aGoldenMeme` (Linux `~/.config/aGoldenMeme`);
  a pasta antiga é removida somente após a cópia ser verificada. Uma pasta de arquivos que uma versão anterior usava e que ainda contém
  arquivos continua sendo usada (nada se move sozinho).
- **Chaves (sua chave Claude API) são mantidas criptografadas:** no Windows com a própria proteção do Windows para sua conta (DPAPI), no Linux no
  keyring do sistema (sem um keyring: apenas enquanto o app estiver em execução, então você a insere novamente na próxima vez), no Android no Android Keystore.
  Uma chave que uma versão anterior mantinha em texto simples é criptografada na primeira vez que é lida.

**Configurações → Salvando → Alterar…** escolhe outra pasta; **Usar o padrão** volta atrás. Quando você a altera, o app pergunta se deve mover o que já foi salvo: nada é movido de uma pasta que você escolheu (apenas de sua própria pasta Files); qualquer outra coisa nessa pasta permanece, e se não houver nada de sua própria, nada é perguntado. Configurações → **Pasta deste app** → **Abrir** mostra onde o app está.

## O que ele toca no seu PC

### Windows
| | |
|---|---|
| **Lê** | As imagens que você abre, cola ou arrasta para o programa. |
| **Notas do aGoldenHub** | Enquanto o aplicativo está em execução, ele verifica cerca de duas vezes por segundo a existência de dois pequenos arquivos de nota em sua própria pasta `Settings`: `quit.txt`, deixado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de atualizar, desinstalar ou fechar o aplicativo, ou por uma segunda cópia deste aplicativo quando você escolhe **Forçar fechamento** (a cópia aberta então fecha normalmente), e `raise.txt`, deixado por aGoldenHub quando você clica no aplicativo lá enquanto ele já está aberto (ele vem para a frente). O aplicativo exclui a nota e não lê nada dela; ele também exclui um arquivo restante quando inicia. Nada é enviado online. |
| **Escreve** | `C:\Users\<you>\aGolden\aGoldenMeme\Files` (memes salvos) e `C:\Users\<you>\aGolden\aGoldenMeme\Settings` (rascunhos, Meus memes, Meus modelos, favoritos, configurações, os modelos de IA uma vez baixados, sua chave Claude se você adicionar uma, criptografados). |
| **Alterações no Windows** | Apenas se você ativar *Iniciar com o Windows*: uma entrada na lista de inicialização do seu usuário (Gerenciador de Tarefas → Aplicativos de inicialização), removida quando você desativá-lo. |
| **Direitos de administrador** | Nunca solicitado. |

### Linux
| | |
|---|---|
| **Lê** | As imagens que você abre, cola ou arrasta. |
| **Escreve** | `~/aGolden/aGoldenMeme/Settings` (rascunhos, Meus memes, Meus modelos, favoritos, configurações, os modelos de IA quando baixados, sua chave Claude se você adicionar uma, criptografado) e `~/aGolden/aGoldenMeme/Files` (memes salvos). Durante uma atualização escolhida: o novo `.AppImage` é baixado ao lado do que você está executando e o substitui. |
| **Alterações no seu sistema** | Apenas se você ativar *Iniciar quando eu fizer login*: um arquivo em `~/.config/autostart`, removido quando você desativar. |
| **Direitos de administrador** | Nunca solicitado. |

### Android
| | |
|---|---|
| **Lê** | As imagens que você abre, cola ou compartilha com o aplicativo. |
| **Grava** | `Documents/aGoldenApps/aGoldenMeme` (memes salvos) e seu próprio armazenamento privado. |
| **Permissões** | Internet; instalar suas próprias atualizações (o Android pergunta). |

## O que ele envia pela internet

**Por si só:** nada. Ele só verifica se há atualizações quando você pressiona *Verificar atualizações* (Windows e Linux; ou desliza para baixo no Android), ou cada vez que ele abre se você ativar *Verificar atualizações quando o aplicativo abrir*. Ele nunca instala sozinho: você pressiona Atualizar, a menos que ative *Instalar imediatamente quando eu pressionar Verificar atualizações* (então uma verificação que você inicia instala o que encontrar).

- **No Windows,** o corretor ortográfico integrado está desativado, então nenhum dicionário de ortografia é baixado quando o aplicativo abre.

Tudo o mais acontece apenas quando você usa o recurso:

- **Templates (desativado até que você o ative):** `api.imgflip.com`, `i.imgflip.com`, `imgflip.com`: a lista popular e imagens com *Mostrar os templates populares*, e templates relacionados no editor com *Mostrar templates relacionados no editor*. Nada seu é enviado.
- **✨ Pergunte ao Claude, "Mais como isso" (opcional, desativado por padrão):** o que você digitou e pequenas cópias de imagens de templates para `api.anthropic.com`, com sua própria chave de API do Claude.
- **✂️ Apagar & recortar:** na primeira vez, o aplicativo pergunta *"Isso baixa cerca de 72 MB uma vez, de huggingface.co. Continuar?"*. Somente após **Baixar** ele obtém o removedor de fundo *briaai/RMBG-1.4* (cerca de 44 MB) e o apagador *MI-GAN* (cerca de 28 MB) de `huggingface.co` (servido de seu host de arquivos `us.aws.cdn.hf.co`), os mantém e nunca mais pergunta. **Cancelar** não baixa nada. O motor de IA em si (ONNX Runtime Web) está integrado ao aplicativo. Suas imagens permanecem em seu dispositivo.
- **🔍 Cópia mais nítida:** apenas quando você pressiona: **sua imagem** (uma cópia de até 1400 px) vai apenas para os mecanismos de pesquisa que você marcou em Configurações (Yandex, Google Lens, Bing, TinEye (através de seu endereço de resultados, `tineye.com/api/v1/result_json/`), SauceNAO, IQDB; nenhum está marcado inicialmente). As páginas e imagens que eles encontram são então abertas e baixadas para comparar com a sua.
- **Verificações de atualização:** `github.com`: onde o endereço de "lançamento mais recente" deste repositório aponta (ou seja, a versão mais recente) e o link de download simples do arquivo quando você pressiona Atualizar. O GitHub não conta nenhum dos dois contra seu limite horário; se algum dia disser "muitos", o aplicativo informa a você o horário para tentar novamente.

- **O cartão e a barra do aGoldenHub** (Configurações → aGoldenHub): o cartão mostra um dos outros aplicativos públicos do aGolden, com um link para
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar a barra do aGoldenHub na parte inferior do aplicativo** (desativado por padrão) adiciona uma barra que percorre todos eles. Ambos são
  links simples: nada é carregado ou enviado até que você clique em um.

Essa é a lista completa de endereços no código. Não há conta, anúncios, análises ou servidor de registro. Uma chave da API Claude, se você adicionar uma, permanece em seu dispositivo e vai apenas para `api.anthropic.com` (cada resposta custa alguns centavos em sua própria conta do Console Claude). 🚀✨

## Pop-ups e janelas de comando

Toda pergunta e mensagem é um pop-up próprio do app, com sua própria aparência. Uma janela de comando aparece apenas em dois casos, e um pop-up dentro do app avisa antes, explicando o que faz: durante a instalação de uma atualização (**Atualizar para v…**, **Forçar atualização** ou **Instalar agora ao pressionar Verificar atualizações**: o prompt de comando do Windows espera o app fechar, coloca a nova versão no lugar do .exe antigo, abre o app novamente e fecha a si mesmo), e para **Restaurar o app** / **Desinstalar** na Zona de Perigo (ele finaliza o trabalho assim que o app fechar).

**Forçar fechamento** (oferecido ao abrir uma segunda cópia enquanto uma já está aberta): se a cópia aberta estiver rodando como administrador e o Windows se recusar a fechá-la, um pop-up avisa e pergunta primeiro. Somente após **Sim** o app inicia o Windows PowerShell uma vez, sem janela, para pedir ao Windows direitos de administrador (o Windows mostra sua própria pergunta) e fechar essa cópia; nada mais é executado. **Não** deixa tudo como está.

A pergunta **Sair…?** (mostrada quando **Perguntar antes de sair** está ativada) tem uma caixa **Não perguntar novamente**: marcar ela e pressionar **Sair** desativa **Perguntar antes de sair**, e as Configurações a reativam. Nenhum outro pop-up tem essa caixa; a Zona de Perigo e qualquer coisa que mova ou exclua arquivos perguntam a cada vez.

## Verificando por si mesmo

- **O código:** tudo que o app executa está neste repositório (`desktop/` e `web/` para Windows e Linux, `android/` para Android).
- **Construído pelo GitHub:** cada lançamento é feito pelo GitHub Actions a partir deste código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), nas próprias máquinas do GitHub; nada é enviado manualmente. Cada lançamento nomeia o commit e vincula ao build exato.
- **Atestações assinadas:** o GitHub assina um registro de qual build gerou cada arquivo. Com o [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenMeme.exe -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.apk -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.AppImage -R SirGoldenTaco/agoldenmeme-public
  ```

- **SHA-256 e VirusTotal:** cada lançamento lista o SHA-256 de cada arquivo e vincula a sua análise no VirusTotal (aproximadamente 70 mecanismos antivírus).
- **Sem servidor de logs:** o aplicativo não possui endereço para enviar logs ou relatórios.
- **A chave de assinatura do Android** pertence apenas às edições públicas do aGolden; seus nomes de certificado não identificam nenhuma pessoa (`CN=aGolden public edition`).
- **Compile você mesmo:** faça um fork do repositório e execute o workflow *Build apps*, ou no seu PC:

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

## Removendo

> ⚠️ **Restaurar o app** e **Desinstalar** não podem ser desfeitos: eles excluem seus rascunhos, **Meus memes**, **Meus modelos**, favoritos, os modelos de IA baixados e suas configurações, com sua chave Claude. **Arquivos que você salvou permanecem** a menos que você marque a caixa abaixo.

**No app:** Configurações → **Zona de Perigo** (vermelho escuro, recolhido até que você o abra). Pressione um botão 3 vezes, então o app
pergunta mais uma vez e mostra exatamente o que vai e o que fica; nada acontece a menos que você diga Sim.

- **Restaurar o app** esvazia sua pasta `Settings` e a abre novamente.
- **Desinstalar** remove suas pastas `Settings` e `bin`, seus atalhos e ao iniciar com o Windows (Linux: ao fazer login), então informa
  onde o .exe está (ele também é excluído apenas quando estiver dentro da pasta do app; caso contrário, exclua-o você mesmo).
  **Memes que você salvou permanecem**, a menos que você marque **Também excluir meus arquivos salvos (N arquivos, X MB)** (desmarcada por padrão). Uma pasta que
  você escolheu sempre permanece. A pasta do app só é excluída se não houver nada nela.

**Manualmente:**

**Windows:** Feche-o (também da bandeja) e exclua `aGoldenMeme.exe` onde quer que você o tenha colocado, então `C:\Users\<you>\aGolden\aGoldenMeme`
(sua pasta `Files` contém o que você salvou: mantenha-a se quiser). Se você ativou *Iniciar com o Windows*, desative-o primeiro.

**Linux:** Feche-o (também da bandeja) e exclua `aGoldenMeme.AppImage`, então `~/aGolden/aGoldenMeme`. Se você ativou *Iniciar ao fazer login*,
desative-o primeiro (ou exclua seu arquivo em `~/.config/autostart`). Uma chave mantida em seu sistema keyring permanece lá até que você a remova
com o app de keyring da sua área de trabalho.

**Android:** Configurações → Zona de Perigo → **Desinstalar** (com a mesma caixa: quando marcada, seus arquivos salvos em
`Documents/aGoldenApps/aGoldenMeme` são excluídos imediatamente, mesmo que você então cancele a desinstalação do próprio Android), ou desinstale-o
como qualquer app (pressione e segure seu ícone → Desinstalar): suas configurações e chaves são excluídas com ele; arquivos que você salvou em
`Documents/aGoldenApps/aGoldenMeme` permanecem.

## Notes

- Windows 10 / 11 (64-bit), Linux (64-bit) e Android 10 ou mais recente.
- Os templates populares são imagens de outras pessoas, mostradas de imgflip.com; respeite seus direitos ao compartilhar.
- As fontes em `web/fonts` são fontes abertas (Licença de Fonte Aberta SIL, veja `web/fonts/LICENSES.txt`).
- O motor de IA em `web/ort` é ONNX Runtime Web (licença MIT, veja [ONNXRUNTIME-LICENSE.txt](ONNXRUNTIME-LICENSE.txt)).
- Um projeto pessoal, fornecido como está, sem garantia.
- Encontrou um bug? [Abra uma issue](../../issues/new/choose) (não inclua informações pessoais). Um problema de segurança? Veja [SECURITY.md](.github/SECURITY.md).

## O que mudou

Veja [CHANGELOG.md](CHANGELOG.md). Cada lançamento também lista os arquivos alterados desde o anterior, com um link para a comparação linha a linha.

## Licence

[MIT](LICENSE).

## About

Cria memes no Windows, Linux e Android, no estilo do gerador do imgflip: templates, texto, imagens, desenho. Sem conta, sem rastreamento.
