<!-- source-sha256: c1add89e77b8ad08a844bc9ac0256113990db242ca3660656a09ca005f8ba61f -->
> Esta página foi traduzida automaticamente e pode conter erros. A página em inglês é a referência: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenMeme" width="100%"></p>

# aGoldenMeme

Cria memes em Windows, Linux e Android, no estilo do gerador da imgflip.

Livre e de código aberto. Os downloads são compilados a partir do código neste repositório pelo GitHub, e você pode verificar isso por conta própria (veja [Verificando por conta própria](#checking-it-yourself)).

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Todos, exceto o inglês, foram traduzidos com um modelo de IA local e depois
verificados: algumas linhas podem permanecer em inglês ou soar um pouco rígidas. Correções são bem-vindas (abra uma issue).

O app abre no idioma do seu dispositivo, se disponível, ou em inglês caso contrário. **Configurações → Idioma** permite alterá-lo a qualquer momento: um menu que pode ser recolhido, com uma caixa de busca, cada idioma escrito em seu próprio nome. Todo o texto está no próprio app (`web/lang/`): nada é traduzido online e nada é baixado.

## Agradecimentos especiais

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cérebro humano, testes e ideias
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cérebro humano, testes e ideias
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cérebro humano, testes e ideias
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cérebro humano, testes e ideias

## Pré-visualização

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-editor-dark.png"><img src="docs/screenshots/meme-editor-dark.png" width="420" alt="O editor"></a><br><b>O editor</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-editor-light.png"><img src="docs/screenshots/meme-editor-light.png" width="420" alt="Tema claro"></a><br><b>Tema claro</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-settings-dark.png"><img src="docs/screenshots/meme-settings-dark.png" width="420" alt="Configurações (todas as opções)"></a><br><b>Configurações (todas as opções)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-phone-amoled.png"><img src="docs/screenshots/meme-phone-amoled.png" width="220" alt="No Android (AMOLED)"></a><br><b>No Android (AMOLED)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/meme-gif-dark.png"><img src="docs/screenshots/meme-gif-dark.png" width="420" alt="Memes animados (GIF)"></a><br><b>Memes animados (GIF)</b></td><td align="center" valign="top"><a href="docs/screenshots/meme-lists-dark.png"><img src="docs/screenshots/meme-lists-dark.png" width="420" alt="Listas"></a><br><b>Listas</b></td></tr>
</table>

<sub>As capturas de tela são a própria interface do aplicativo criada a partir deste código (o pequeno rótulo *Web* / *Android* ao lado do nome é o modo de pré-visualização em que foram tiradas). É mostrado um canvas em branco no lugar de um template popular, porque aquelas imagens pertencem a outras pessoas.</sub>

## Primeira inicialização

Na primeira vez que você abrir (e uma vez após uma atualização), um breve **Start setup** percorre todas as configurações: um caminho de etapas pelo qual você pode pular, com as configurações de cada etapa em cartões grandes mostrando o que você alterou e **Undo**, com Voltar e Avançar sempre visíveis. Nada muda a menos que você mude; **Skip the start setup** deixa tudo como está, e Configurações → Start setup → **Run the start setup again** exibe novamente. **Ask before quitting** (Configurações, desativado) faz com que o X e Sair perguntem primeiro.

## O que ele faz

- **Comece com qualquer coisa:** um modelo popular (ou 🎲 Aleatório; os modelos populares vêm do imgflip.com e ficam desligados até você ativar *Mostrar os modelos populares*), sua própria imagem, uma imagem colada ou compartilhada, uma tela em branco (quadrada, larga, alta ou story, branca ou preta) ou uma **Colagem**. Mantenha qualquer imagem como um dos seus **Meus modelos**; ★ favoritos.
- **Encontre modelos:** pesquise pelo nome, ou descreva o meme e **✨ Pergunte à IA** (opcional, com a IA que você escolher em Configurações → IA/Internet).
- **IA e Internet ficam desligadas até você querer usá-las.** Configurações → **IA/Internet**: **Quem responde ✨** começa em **Desligado** (nenhum botão ✨ em lugar nenhum, nada é enviado para uma IA) e **Internet** começa desligada (enquanto estiver desligada, os modelos populares, a pesquisa no imgflip e os modelos relacionados, 🔍 Cópia mais nítida e o primeiro download do borrador e do removedor de fundo não acessam a internet, e o aplicativo explica o motivo; as verificações de atualização têm seus próprios interruptores). Opções de IA: **Claude** (sua própria chave), **OpenRouter** (sua própria chave), **Outro serviço** (um endereço e chave compatíveis com OpenAI que você digita) ou **Neste PC (Ollama)**, onde nada sai do seu computador. Marque várias e cada ✨ pergunta qual delas responde.
- **Caixas de texto:** arraste para mover, arraste um canto ou lado para redimensionar, o controle circular para girar; o texto diminui para caber. Por caixa: fonte, cor, contorno, TODAS EM MAIÚSCULAS, sombra, alinhamento, transparência.
- **Mais ferramentas:** **+ Imagem**, **Desenhar**, **Espaço** (uma faixa vazia ao redor da imagem), **Girar** e espelhar, **✂ Recortar** (arraste uma moldura, ou escolha Livre, 1:1, 4:3, 16:9 ou 9:16; **Cortar bordas lisas** remove margens vazias), desfazer / refazer, zoom.
- **Memes animados:** um GIF (WebP e PNG animados também) continua se movendo no editor, como a própria imagem ou colocado por cima. **GIF** tem reproduzir, início e fim, velocidade, tamanho (**Menos de 10 MB** cabe no Discord) e **Transformar em imagem parada**; um texto pode aparecer só em uma parte. **Salvar GIF** cria o arquivo no seu dispositivo. **Copiar** o coloca na área de transferência, pronto para colar em um chat (Windows; o Linux precisa de `wl-clipboard` ou `xclip`).
- **✂️ Apagar & recortar:** remova o fundo ou apague coisas, com dois pequenos modelos de IA abertos que rodam **no seu dispositivo**. Na primeira vez, o aplicativo pergunta antes de baixá-los (veja *O que ele envia*); **Cancelar** não baixa nada.
- **🔍 Cópia mais nítida:** encontra a maior e mais nítida cópia da sua imagem na web, através dos mecanismos de busca reversa de imagem que você escolher. Nenhum está marcado até você escolhê-los (veja *O que ele envia*). Se um mecanismo recusar a pesquisa, pedir uma verificação de robô ou não puder ser alcançado, o aplicativo diz isso (por exemplo *"TinEye recusou a pesquisa (erro 405)"*), nunca "nada encontrado".
- **Listas:** transforma uma lista em uma imagem pequena e nítida para um chat. Digite as linhas ou use **Colar…** (um nome por linha, ou uma mensagem inteira: título, cabeçalhos, nomes, texto pequeno, quantidades, ordem e nota são lidos). As seções ficam uma embaixo da outra ou lado a lado, cada uma com sua marca e sua cor. Escolha o layout (uma linha, duas linhas, cartões, etiquetas, só nomes), de 1 a 4 colunas, a fonte, as cores e a moldura, ou aperte **🎲 Me surpreenda** para um dos 100 visuais prontos (sem IA, nada online). **Copiar imagem**, **Salvar** ou **Copiar como texto**; **Desfazer** também traz de volta uma lista excluída, e **Guardar este visual** guarda um estilo para a próxima lista. Com uma IA escolhida, **✨ Criar um visual** e **✨ Surpresa da IA** desenham um para você. **+ Linha**, **+ Sublinha** e **+ Seção** montam a lista à mão, ⋮⋮ arrasta qualquer coisa para outro lugar e **Comprimento da linha** diz quando uma linha quebra.
- **Saída:** **⧉ Nova versão**, **Salvar** (PNG, JPG ou GIF), **Copiar** (Windows e Linux), **Compartilhar** (Android).
- **Rascunhos:** toda alteração é mantida, então um meme inacabado volta após fechar. Memes salvos ficam em **Meus memes** (em um computador: uma tabela com uma pré-visualização grande), prontos para serem alterados novamente. Pressione uma pré-visualização de imagem para vê-la maior.
- **Abra uma imagem de fora:** abra uma imagem com aGoldenMeme (ou solte-a no .exe), mesmo com o aplicativo já aberto.
- **Em um computador:** modelos à esquerda, o meme no meio, as caixas de texto à direita. As abas ficam na linha superior, com Configurações e Verificar atualizações à direita; com texto grande, a linha superior permanece em uma linha (as coisas do próprio aplicativo encurtam primeiro, depois Verificar atualizações e Configurações viram ícones).
- **Configurações:** em uma janela larga, cada grupo é um cartão, em 2 ou 3 colunas, com uma pesquisa no topo (ela também encontra correspondências próximas), e Atualizações e a Zona de Perigo atravessando a parte inferior. **Onde o aplicativo está** mostra o .exe (AppImage) com **Mostrar** e **Mover…** (Iniciar com Windows e os atalhos o seguem).
- **Backup (opcional, desligado):** o ícone de salvar ao lado de Configurações. Uma cópia das configurações do aplicativo (suas chaves apenas em uma cópia bloqueada com senha) vai para os lugares que você escolher: **uma pasta** (pastas do OneDrive, Google Drive ou Dropbox também funcionam), **uma chave USB** (copiada quando estiver conectada) ou **WebDAV / Nextcloud** (apenas enquanto Internet estiver ligada), a cada alteração, uma vez por dia ou apenas quando você pressionar. **Bloquear com uma senha** criptografa a cópia (AES-256-GCM, chave da sua senha com scrypt); **Comparar** mostra o que difere, e trazer uma cópia de volta apenas grava os nomes das configurações do próprio aplicativo. No Android: uma pasta que você escolher ou WebDAV / Nextcloud, e cada cópia também fica dentro do aplicativo.
- **Logs:** o aplicativo mantém uma lista curta dos próprios erros apenas neste computador (`Settings\logs\errors.txt`, no máximo 512 KB, um arquivo mais antigo mantido; Reset o esvazia). Nada é enviado. **Exportar meus logs** salva uma cópia com detalhes pessoais removidos primeiro (seu nome de usuário, o nome deste computador, sua pasta inicial, e-mail e endereços de internet, chaves) e mostra antes de você salvar.
- **Telas de toque:** deslize para a esquerda ou direita para mudar de aba (no Android também ao longo da barra de abas na parte inferior).
- **Atualizações:** *Verificar atualizações* (Android: puxe para baixo); instaladas apenas quando você pressionar Atualizar. *Verificar atualizações quando o aplicativo abrir* é opcional. *Instalar imediatamente quando eu pressionar Verificar atualizações* (Configurações → Atualizações, desligado) instala uma versão que uma verificação iniciada por você encontra.
- **Seu visual:** temas Claro, Escuro e AMOLED, tamanho do texto, movimento, opções da bandeja e *Iniciar com Windows* (Linux: *Iniciar quando eu fizer login*), todos desligados. No Linux, o ícone da bandeja precisa de suporte a AppIndicator (no GNOME, uma extensão).

**Tudo começa desligado.** Cada interruptor em Configurações está desligado na primeira vez que você abre o app, e o app não vai online até você pressionar algo. O tema segue a configuração de claro / escuro do seu dispositivo até você escolher um.
Os estilos de caixa de texto (TODAS EM MAIÚSCULAS, contorno, sombra), Salvar como JPG, Memes pequenos mais nítidos, as sugestões de modelo e o link "Feito com" também começam desligados. **Configurações → IA/Internet:** **Internet** começa desligado e **Quem responde ✨** começa em **Desligado**. **Backup** está desligado. Os registros são mantidos apenas neste computador.

## Baixar e executar

### Windows 10 / 11 (64-bit)
1. Baixe **`aGoldenMeme.exe`** do [último lançamento](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Execute-o. Nada a instalar.
3. O arquivo não possui assinatura digital (isso custa dinheiro todo ano), então o Windows pode exibir *"O Windows protegeu seu PC"*: clique em **Mais informações → Executar mesmo assim**. Para ter certeza de que o arquivo foi realmente compilado a partir deste código, veja [Verificando por conta própria](#checking-it-yourself).

### Linux (64-bit)
1. Baixe **`aGoldenMeme.AppImage`** da [última versão](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest).
2. Torne-o executável: clique com o botão direito → Propriedades → *Permitir executar arquivo como programa*, ou `chmod +x aGoldenMeme.AppImage`.
3. Abra-o. Nada para instalar, sem privilégios de administrador. Se não abrir, inicie-o a partir de um terminal para ver o motivo; alguns sistemas precisam do FUSE 2 para AppImages (Ubuntu 24.04 ou mais novo: `sudo apt install libfuse2t64`).

### Android 10 ou mais recente
1. Baixe **`aGoldenMeme.apk`** da [última versão](https://github.com/SirGoldenTaco/agoldenmeme-public/releases/latest) no seu celular.
2. Abra-o e permita que seu navegador instale aplicativos quando o Android solicitar.
3. Instale. As atualizações vêm apenas deste repositório.

Ou instale-o a partir do [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), que instala e atualiza todos os aplicativos aGolden.

O .exe e o AppImage são executados a partir de qualquer pasta onde você os colocar, e você pode movê-los a qualquer momento: o que o aplicativo mantém está em
sua própria pasta (veja [Onde ele guarda as coisas](#where-it-keeps-things)), nunca ao lado dela.

## Onde ele guarda as coisas

- **Windows:** tudo que o app guarda fica em uma única pasta da sua conta do Windows, `C:\Users\<you>\aGolden\aGoldenMeme`:
  `Settings` (rascunhos, Meus memes, Meus modelos, favoritos, as configurações dele, os modelos de IA após o download, suas chaves de IA, se você adicionar alguma, `logs` com a lista de erros do próprio app), `Files` (seus memes salvos, a menos que você escolha outra pasta) e, se o app precisar de um programa auxiliar, `bin` (verificado contra seu
  SHA-256 antes de cada inicialização; nada é executado a partir de uma pasta temporária). Apenas a sua conta pode abri-la, então cada conta
  em um PC compartilhado tem a sua própria.
- **Linux:** o mesmo, em `~/aGolden/aGoldenMeme`.
- **Android:** as configurações e chaves ficam dentro do app; os arquivos que você salva vão para `Documents/aGoldenApps/aGoldenMeme` (pastas antigas são movidas para lá uma vez; um arquivo que o Android não permite mover fica onde está).
- **O .exe (ou AppImage) pode ficar em qualquer pasta** e você pode movê-lo a qualquer momento: nada depende de onde ele está. Ele nunca
  se move sozinho.
- **Vindo de uma versão anterior:** as configurações dele são movidas para cá uma vez a partir de `%APPDATA%\aGoldenMeme` (Linux `~/.config/aGoldenMeme`);
  a pasta antiga é removida apenas após a cópia ser verificada. Uma pasta de arquivos usada por uma versão anterior que ainda contém
  arquivos continua sendo usada (nada se move sozinho).
- **Chaves e senhas (suas chaves de IA, e as senhas do WebDAV e do Backup) são mantidas criptografadas:** no Windows com a proteção própria do Windows para a sua conta (DPAPI), no Linux no
  cofre de chaves do sistema (sem cofre de chaves: apenas enquanto o app está em execução, então você insere novamente na próxima vez), no Android no Android Keystore.
  Uma que uma versão anterior mantinha em texto puro é criptografada na primeira vez que é lida.

**Configurações → Salvando → Alterar…** escolhe outra pasta; **Usar o padrão** volta. Quando você altera, o app pergunta se deve mover o que já está salvo: nada é movido de uma pasta que você escolheu (apenas da sua própria pasta Files); qualquer outra coisa nessa pasta fica, e se não houver nada do próprio app, nada é perguntado. Configurações → **Onde o app está** mostra onde o próprio app está, com **Mostrar** e **Mover…**.

## O que ele acessa no seu PC

### Windows
| | |
|---|---|
| **Leituras** | As imagens que você abre, cola ou solta. |
| **Notas do aGoldenHub** | Enquanto o app está em execução, ele verifica cerca de duas vezes por segundo a presença de dois pequenos arquivos de notas na própria pasta `Settings`: `quit.txt`, deixado pelo [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de atualizar, desinstalar ou fechar o app, ou por uma segunda cópia deste app quando você escolhe seu **Forçar fechamento** (a cópia aberta então sai da maneira normal), e `raise.txt`, deixado pelo aGoldenHub quando você clica no app lá enquanto ele já está aberto (ele vem para a frente). O app exclui a nota e não lê nada dela; ele também exclui uma nota remanescente quando inicia. Nada vai para a internet. |
| **Escritas** | `C:\Users\<you>\aGolden\aGoldenMeme\Files` (memes salvos) e `C:\Users\<you>\aGolden\aGoldenMeme\Settings` (rascunhos, Meus memes, Meus modelos, favoritos, configurações, os modelos de IA uma vez baixados, suas chaves de IA, se você adicionar alguma, criptografadas, e `logs`: a própria lista de erros do app). |
| **Alterações no Windows** | Apenas se você ativar *Iniciar com o Windows*: uma entrada na lista de inicialização do seu usuário (Gerenciador de Tarefas → Aplicativos de inicialização), removida quando você a desativa. |
| **Permissões de administrador** | Nunca solicitadas. |

### Linux
| | |
|---|---|
| **Reads** | As imagens que você abre, cola ou solta. |
| **Writes** | `~/aGolden/aGoldenMeme/Settings` (rascunhos, Meus memes, Meus modelos, favoritos, Configurações, os modelos de IA após o download, suas chaves de IA, se você adicionar alguma, criptografadas, e `logs`: a própria lista de erros do aplicativo) e `~/aGolden/aGoldenMeme/Files` (memes salvos). Durante a instalação de uma atualização que você escolheu: o novo `.AppImage` é baixado ao lado do que você está executando e renomeado sobre ele. |
| **Changes to your system** | Apenas se você ativar *Start when I sign in*: um arquivo em `~/.config/autostart`, removido quando você desativa. |
| **Administrator rights** | Nunca solicitadas. |

### Android
| | |
|---|---|
| **Lê** | As imagens que você abre, cola ou compartilha com o app. |
| **Escreve** | `Documents/aGoldenApps/aGoldenMeme` (memes salvos) e seu próprio armazenamento privado. Só com o Backup ligado: cópias das configurações na pasta que você escolher. |
| **Permissões** | Internet; instalar seus próprios atualizações (o Android solicita). |

## O que ele envia pela internet

**Por si só:** nada. Ele apenas verifica atualizações quando você pressiona *Verificar atualizações* (Windows e Linux; ou puxe para baixo no Android), ou a cada vez que abre, se você ativar *Verificar atualizações quando o aplicativo abrir*. Ele nunca instala por conta própria: você pressiona Atualizar, a menos que ative *Instalar imediatamente quando eu pressionar Verificar atualizações* (nesse caso, uma verificação que você inicia instala o que encontrar).

- **No Windows,** o verificador ortográfico embutido está desativado, portanto nenhum dicionário de ortografia é baixado quando o aplicativo abre.

Tudo o mais acontece apenas quando você usa o recurso:

- **Modelos (desligado até você ativá-los):** `api.imgflip.com`, `i.imgflip.com`, `imgflip.com`: a lista popular e as imagens com *Mostrar os modelos populares*, e os modelos relacionados no editor com *Mostrar modelos relacionados no editor*. Nada seu é enviado.
- **A IA que você escolher** (Configurações → IA/Internet, começa em Desligado), apenas para **✨ Perguntar à IA**, "Mais como este" e *Usar IA para "Mais como este" e modelos relacionados*: o que você digitou e cópias pequenas das imagens dos modelos, com sua chave. **Claude:** `api.anthropic.com`; **OpenRouter:** `openrouter.ai`; **Outro serviço:** o endereço que você digitou; **Neste PC (Ollama):** `127.0.0.1:11434`, que nunca sai do seu computador. Em **Listas**, ✨ Criar um visual e ✨ Surpresa da IA enviam o visual que você descreve, o visual atual da lista, quantas linhas ela tem e o tamanho dos textos; nunca os nomes, os textos pequenos ou o título.
- **WebDAV / Nextcloud**, apenas se você ativou o Backup com um local WebDAV e a Internet está ligada: a cópia de backup, para o endereço que você digitou.
- **✂️ Apagar & recortar:** na primeira vez, o aplicativo pergunta *"Isso baixa cerca de 72 MB uma vez, do huggingface.co. Continuar?"*. Somente após **Download** ele obtém o removedor de fundo *briaai/RMBG-1.4* (cerca de 44 MB) e o borrador *MI-GAN* (cerca de 28 MB) de `huggingface.co` (servido de seu host de arquivos `us.aws.cdn.hf.co`), os mantém e nunca pergunta novamente. **Cancelar** não baixa nada. O próprio mecanismo de IA (ONNX Runtime Web) está embutido no aplicativo. Suas imagens ficam no seu dispositivo.
- **🔍 Cópia mais nítida:** apenas quando você pressioná-lo: **sua imagem** (uma cópia de até 1400 px) vai apenas para os mecanismos de busca que você marcou em Configurações (Yandex, Google Lens, Bing, TinEye (através de seu endereço de resultados, `tineye.com/api/v1/result_json/`), SauceNAO, IQDB; nenhum está marcado inicialmente). As páginas e imagens que eles encontram são então abertas e baixadas para comparação com as suas.
- **Um GIF de uma página da web:** quando você cola ou solta um GIF copiado no navegador, ou um link, e a Internet está ligada, a imagem é buscada no endereço dessa página. Nada seu é enviado.
- **Verificações de atualização:** `github.com`: para onde o endereço de "última liberação" deste repositório aponta (que é a versão mais recente), e o link de download simples do arquivo quando você pressiona Atualizar. O GitHub não conta nenhum dos dois contra seu limite horário; se ele disser "muitas requisições", o aplicativo informa a hora para tentar novamente.

- **O cartão e a barra do aGoldenHub** (Configurações → aGoldenHub): o cartão mostra um dos outros aplicativos públicos aGolden, com um link para
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar a barra do aGoldenHub na parte inferior do aplicativo** (desligado inicialmente) adiciona uma barra que percorre eles. Ambos são
  links simples: nada é carregado ou enviado até você clicar em um.

Essa é a lista completa de endereços no código. Não há conta, anúncios, análise de dados nem servidor de logs. Uma chave de IA, se você adicionar uma, permanece no seu dispositivo e é enviada apenas para a IA à qual pertence.

## Janelas pop-up e janelas de comando

Cada pergunta e mensagem é um pop-up próprio do app, com seu próprio visual. Uma janela de comando aparece apenas em dois casos, e um pop-up do app avisa antes, explicando o que ela faz: enquanto uma atualização está sendo instalada (**Update to v…**, **Force update**, ou **Install right away when I press Check for updates**: o próprio prompt de comando do Windows espera o app fechar, coloca a nova versão no lugar do antigo .exe, abre o app novamente e fecha-se) e para **Reset the app** / **Uninstall** na Danger zone (ele conclui o trabalho depois que o app tiver fechado).

**Force close** (oferecido quando você abre uma segunda cópia enquanto uma já está aberta): se a cópia aberta estiver executando como administrador e o Windows se recusar a fechá-la, um pop-up informa isso e pergunta primeiro. Somente após **Yes** o app inicia o Windows PowerShell uma vez, sem janela, para solicitar ao Windows direitos de administrador (o Windows exibe sua própria pergunta) e fechar aquela cópia; nada mais é executado. **No** deixa tudo como está.

A pergunta **Quit …?** (exibida quando **Ask before quitting** está ativado) tem uma caixa **Don't ask again**: marcá-la e pressionar **Quit** desativa **Ask before quitting**, e as Configurações a reativam. Nenhum outro pop-up tem uma caixa assim; a Danger zone e qualquer coisa que mova ou exclua arquivos perguntam sempre.

## Verifique você mesmo

- **O código:** tudo o que o app executa está neste repositório (`desktop/` e `web/` para Windows e Linux, `android/` para Android).
- **Construído pelo GitHub:** cada release é gerada pelo GitHub Actions a partir deste código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), nas próprias máquinas do GitHub; nada é enviado manualmente. Cada release identifica o commit e faz link para a build exata.
- **Atestações assinadas:** o GitHub assina um registro de qual build gerou cada arquivo. Com o [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenMeme.exe -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.apk -R SirGoldenTaco/agoldenmeme-public
  gh attestation verify aGoldenMeme.AppImage -R SirGoldenTaco/agoldenmeme-public
  ```

- **SHA-256 and VirusTotal:** cada release lista o SHA-256 de cada arquivo e linka a varredura do VirusTotal (cerca de 70 motores de antivírus).
- **Sem servidor de logs:** o aplicativo não possui nenhum endereço para enviar logs ou relatórios.
- **A chave de assinatura do Android** pertence apenas às edições públicas da aGolden; seu certificado não nomeia nenhuma pessoa (`CN=aGolden public edition`).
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

## Removendo-o

> ⚠️ **Reset the app** e **Uninstall** não podem ser desfeitos: eles apagam seus rascunhos, **Meus memes**, **Meus modelos**, favoritos, os modelos de IA baixados e suas configurações, com suas chaves de IA e seu log de erros. **Arquivos que você salvou permanecem**, a menos que você marque a caixa abaixo, e assim como as cópias do Backup (`Backups`, e os locais que você escolheu): apague-os você mesmo se quiser que desapareçam.

**Do aplicativo:** Configurações → **Danger zone** (vermelho escuro, recolhida até você abri-la). Pressione um botão 3 vezes, então o aplicativo
pergunta mais uma vez e mostra exatamente o que vai e o que fica; nada acontece a menos que você diga Sim.

- **Reset the app** esvazia sua pasta `Settings` e a abre novamente.
- **Uninstall** remove suas pastas `Settings` e `bin`, seus atalhos e o início com o Windows (Linux: ao fazer login), então informa
  onde o .exe está (ele também é apagado apenas quando está dentro da pasta do aplicativo; caso contrário, apague-o você mesmo).
  **Memes que você salvou permanecem**, a menos que você marque **Also delete my saved files (N files, X MB)** (desmarcado inicialmente). Uma pasta que
  você escolheu você mesmo sempre permanece. A pasta do aplicativo é removida apenas se nada ficar nela.

**Manualmente:**

**Windows:** Feche-o (também da bandeja) e apague `aGoldenMeme.exe` onde você o colocou, depois `C:\Users\<you>\aGolden\aGoldenMeme`
(sua pasta `Files` contém o que você salvou: mantenha-a se quiser). Se você ativou *Start with Windows*, desative-o primeiro.

**Linux:** Feche-o (também da bandeja) e apague `aGoldenMeme.AppImage`, depois `~/aGolden/aGoldenMeme`. Se você ativou *Start when I sign in*,
desative-o primeiro (ou apague seu arquivo em `~/.config/autostart`). Uma chave mantida em seu cofre de chaves do sistema permanece lá até você removê-la
com o aplicativo de cofre de chaves do seu desktop.

**Android:** Configurações → Danger zone → **Uninstall** (com a mesma caixa: quando marcada, seus arquivos salvos em
`Documents/aGoldenApps/aGoldenMeme` são apagados imediatamente, mesmo se você depois cancelar a desinstalação própria do Android), ou desinstale-o
como qualquer aplicativo (pressione e segure seu ícone → Uninstall): suas configurações e chaves vão com ele; arquivos que você salvou em
`Documents/aGoldenApps/aGoldenMeme` permanecem.

## Observações

- Windows 10 / 11 (64 bits), Linux (64 bits) e Android 10 ou mais recente.
- Os modelos populares são fotos de outras pessoas, exibidas a partir do imgflip.com; respeite seus direitos ao compartilhar.
- As fontes em `web/fonts` são fontes abertas (Licença de Fonte Aberta SIL, veja `web/fonts/LICENSES.txt`).
- O mecanismo de IA em `web/ort` é o ONNX Runtime Web (licença MIT, veja [ONNXRUNTIME-LICENSE.txt](ONNXRUNTIME-LICENSE.txt)).
- Um projeto de hobby, fornecido como está, sem garantia.
- Encontrou um bug? [Abra uma issue](../../issues/new/choose) (mantenha detalhes pessoais fora dela). Um problema de segurança? Veja [SECURITY.md](.github/SECURITY.md). No app: **Configurações → Sugerir uma ideia ou relatar um bug** (abre esta página; o app em si não envia nada).

## O que mudou

Veja [CHANGELOG.md](CHANGELOG.md). Cada lançamento também lista os arquivos alterados desde o anterior, com um link para a comparação linha a linha.

## Licença

[MIT](LICENSE).

## Sobre

Cria memes no Windows, Linux e Android, no estilo do gerador da imgflip: modelos, texto, imagens, desenho. Sem conta, sem rastreamento.
