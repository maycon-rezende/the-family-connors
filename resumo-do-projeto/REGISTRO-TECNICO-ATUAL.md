# Registro técnico atual — A Era da Extinção

Atualizado em **4 de dezembro de 2026**.

Este documento é o mapa operacional do projeto no estado atual. Ele registra o que já foi implementado, onde cada parte do código vive, como as páginas conversam entre si, quais comandos foram usados para validar o site e como continuar o trabalho sem apagar a identidade visual já construída.

> Os guias específicos continuam sendo a fonte mais detalhada de duas áreas: [a abertura cinematográfica](GUIA-TECNICO-INTRO.md) e [os herdeiros](GUIA-TECNICO-HERDEIROS.md). Este arquivo conecta essas áreas ao restante do site.

## 1. Visão geral do sistema

O site continua construído em HTML, CSS e JavaScript sem framework nem etapa obrigatória de compilação. As páginas HTML ficam na raiz para preservar URLs públicas. Os estilos compartilhados ficam em `css/`, os scripts compartilhados em `js/` e os estilos/scripts específicos do presente em `era-extincao-presente/`. A integração opcional dos chats usa o servidor Node local `server.js`; hospedagem estática, por si só, não executa o endpoint da IA.

| Camada | Responsabilidade | Exemplos |
| --- | --- | --- |
| HTML | Estrutura, semântica, textos, links e pontos de montagem | `intro.html`, `alice-presente.html`, `mark-fotos.html` |
| CSS | Identidade visual, responsividade, cursor, transições e redução de movimento | `css/site-cursor.css`, `era-extincao-presente/alice-presente.css` |
| JavaScript | Timeline, carrosséis, filtros, diálogos, revelações e estado local | `era-extincao-presente/extinction-intro.js`, `js/britney-registros.js` |
| Mídia | Imagens, áudios e vídeos vinculados por caminhos relativos | `img-presente/`, `img-hellsing/`, `img-intro/`, `audio/`, `video/` |
| Documentação | Lore confirmada, decisões, manutenção e publicação | `resumo-do-projeto/` |

## 2. Abertura cinematográfica do presente

### Arquivos responsáveis

| Arquivo | Papel |
| --- | --- |
| `intro.html` | Tela de entrada, botões **INICIAR TRANSMISSÃO**, **PULAR** e **ACORDAR NO PRESENTE**. |
| `era-extincao-presente/extinction-intro.js` | Constrói a timeline, troca cenas e sincroniza tudo pelo tempo real do áudio. |
| `era-extincao-presente/extinction-opening-cinematic.css` | Letterbox, poeira, clarões, enquadramentos, título de areia/fumaça e cursor cinematográfico. |
| `audio/intro-ultron-reference.mp3` | Faixa temporária que funciona como relógio da montagem. Deve ser trocada antes de monetização. |
| `img-intro/` e `video/` | Frames, vídeos de ação, perda de Jully, Antártica/Hades e revelação de Doom. |

### Como a sincronização funciona

O código não encadeia dezenas de `setTimeout`. A música é o único relógio:

```js
const DURATION = 117.702;
const seconds = Math.min(audio.currentTime, DURATION);
const index = scenes.findIndex(
  (scene) => seconds >= scene.start && seconds < scene.end,
);
```

Cada cena do array `scenes` usa um dos dois construtores abaixo:

```js
const I = (src, start, end, text, className) => ({
  kind: 'img', src, start, end, text, className,
});

const V = (src, start, end, text, className, offset = 0) => ({
  kind: 'video', src, start, end, text, className, offset,
});
```

- `I(...)` registra uma fotografia/frame.
- `V(...)` registra um vídeo. O campo `offset` determina de qual segundo interno o vídeo deve começar quando a cena é ativada.
- `build()`, `load()` e `preload()` criam somente as mídias próximas da cena corrente.
- `indexAt()`, `activate()` e `render()` escolhem a cena conforme `audio.currentTime` muda.
- `prepareTitle()` divide o título final em letras para a animação individual por areia/fumaça.
- `finish()` exibe o final; `enter()` grava `ede-intro-liberada` em `sessionStorage` e abre `index.html?intro=concluida`.

### Doom e a frase final

A sequência final é configurada em `extinction-intro.js`. O vídeo `video/versao1.mp4` é iniciado escondido antes do foco narrativo; a queda fica coberta e Doom passa a ser revelado caminhando por volta de `1:45`. A montagem se aproxima do rosto na fala final, enquanto o título **A Era da Extinção** aparece letra a letra após a frase. O arquivo detalhado de tempos, efeitos e mídia está em `GUIA-TECNICO-INTRO.md`.

### Regra para incluir um novo frame

1. Colocar a imagem em `img-intro/` ou o vídeo em `video/`.
2. Adicionar uma entrada `I(...)` ou `V(...)` ao array `scenes`.
3. Manter o intervalo sem sobreposição acidental e dentro de `DURATION`.
4. Escolher classe de enquadramento (`fit-contain`, `fit-video`, `portrait`, `focus-*`, `action`, `ice`, `grief`, `monster-reveal` etc.).
5. Executar a auditoria e assistir à sequência completa antes de publicar.

## 3. Arquivos do presente — padrão de dossiê

As páginas do presente seguem uma linguagem comum: hero com retrato, identificação/código, lore curta, ficha técnica, blocos de habilidade, memórias e ligação para uma galeria independente. O arquivo compartilhado `era-extincao-presente/personagem-presente.js` fornece dados comuns por meio de `data-character`:

```html
<body data-character="alice">
```

```js
const key = document.body.dataset.character;
const p = profiles[key];
```

O script só monta componentes que existem na página. Por exemplo, a galeria compartilhada é consultada com `document.querySelector('[data-gallery]')`; se uma página usa um arquivo separado, ela não recebe a galeria antiga por engano.

### Cursor e acessibilidade compartilhada

- `css/site-cursor.css` e `js/site-cursor.js` fornecem o cursor visual em mouse/caneta.
- Em telas de toque, o cursor decorativo fica desligado e os controles nativos continuam funcionais.
- Todo cursor tem `pointer-events: none`; por isso ele não bloqueia links, botões ou diálogos.
- `:focus-visible` preserva foco de teclado.
- `prefers-reduced-motion: reduce` desliga looping e transições relevantes.
- Carrosséis pausam ao receber foco, ao receber mouse e quando a aba deixa de estar visível.

## 4. Dossiês e galerias concluídos

### Jack Connor — revisão de responsividade

| Arquivo | Implementação |
| --- | --- |
| `jack-presente.html` | Hero reorganizado para mostrar o retrato inteiro em telas estreitas; ficha de comando com experiência e quatro habilidades ligadas à lore confirmada. |
| `era-extincao-presente/jack-responsive.css` | Enquadramento próprio no notebook, composição empilhada em tablet/celular, cartões flexíveis e cursor nativo como reserva. |
| `era-extincao-presente/personagem-presente.js` | Ativa o cursor personalizado somente quando há mouse com capacidade de hover. |
| `css/present-responsive.css` | Ajustes de colunas e navegação nas fichas de Alice, Mark, Ariani, Britney, John e Dimitri. |

Os arquivos de Naomi, Luke, Clhoe, Hellen e Joey passaram a reorganizar suas grades já em `1180px`, antes que as três colunas comprimam o conteúdo no notebook. A revisão estática não substitui conferência visual em aparelhos reais.

### Alice Myers Connor

| Arquivo | Implementação |
| --- | --- |
| `alice-presente.html` | Perfil do presente, hero, ficha técnica, habilidades e acesso a **Memórias da Extinção**. |
| `era-extincao-presente/alice-presente.css` | Identidade turquesa/médica, dados operacionais, molduras e layout responsivo. |
| `era-extincao-presente/alice-presente-gallery.js` | Loop do painel de memória do perfil; dots, setas, pausa por foco/mouse e anúncio de estado. |
| `alice-fotos.html` | Álbum independente de registros do presente. |
| `css/alice-fotos-polish.css` | Moldura do arquivo, carrossel, controles, cursor e responsividade. |
| `js/alice-fotos.js` | Filtros, paginação, visualizador `<dialog>`, teclado e rotação do registro em destaque. |

Pontos de manutenção: a galeria de Alice deve usar registros do presente. Para incluir uma foto, criar o card com `data-group`, texto alternativo e legenda em `alice-fotos.html`; o JavaScript cuida da filtragem e do diálogo.

### Mark Connor

| Arquivo | Implementação |
| --- | --- |
| `mark-presente.html` | Perfil de comandante tático com ficha técnica, habilidades e atalho para registros. |
| `era-extincao-presente/mark-presente.css` | Paleta de aço/âmbar, radar, painel técnico e versão mobile. |
| `mark-fotos.html` | Arquivo de fotos separado do perfil. |
| `css/mark-fotos-polish.css` | Acabamento visual do álbum, radar e carrossel de foco. |
| `js/mark-fotos.js` | Filtros por conjunto, atualização da URL com `?set=`, modal de imagem e carrossel principal. |

O arquivo de Mark separa os grupos de registros por `data-group`. Para criar um grupo novo, adicionar o botão `data-filter`, a marcação nos cards e a entrada correspondente no script, preservando texto alternativo e legenda.

### Ariani Salvatore Connor

| Arquivo | Implementação |
| --- | --- |
| `ariani-presente.html` | Dossiê do presente com identidade, habilidades, blocos narrativos e chamada para a galeria. |
| `era-extincao-presente/ariani-presente.css` | Paleta vinho/rosa, camadas de sinal e layout da ficha. |
| `ariani-fotos.html` | Galeria independente **Ariani em Movimento**. |
| `css/ariani-fotos.css` | Carrossel compacto, moldura de transmissão, lightbox, cursor e ajustes mobile. |
| `js/ariani-fotos.js` | Oito registros, loop de 6,2 s, setas, pausa por interação, pré-carregamento e `<dialog>`. |

Ariani utiliza o padrão de imagem inteira:

```css
.ariani-carousel__stage > img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
}
```

Assim, fotos verticais e horizontais não cortam rostos ou personagens. No desktop, o palco é limitado por `height: clamp(280px, 31vw, 380px)`; no mobile usa `min(56svh, 460px)` com mínimo de 360 px.

### Britney Connor

| Arquivo | Implementação |
| --- | --- |
| `britney-presente.html` | Dossiê da rastreadora/médica de campo, carta, diário investigativo e entrada para **Memórias do Tempo**. |
| `era-extincao-presente/britney-presente.css` | Identidade vinho/rosa, campo de memórias e acabamento dos componentes da página. |
| `britney-fotos.html` | Álbum independente do presente. A galeria antiga foi isolada como template inerte, sem carregar fotos antigas. |
| `css/britney-registros.css` | Layout do arquivo, paleta própria, carrossel sem recorte, lightbox e cursor temático. |
| `js/britney-registros.js` | Quatro registros solo, troca automática de 6,2 s, setas, pausa, pré-carregamento, tratamento de erro e restauração de foco após o diálogo. |

Somente estes quatro arquivos entram no álbum atual, para manter coerência com o presente e não incluir Bobby/Joey nem imagens antigas:

```text
img-presente/personagens/britney-presente.png
img-presente/personagens/britney-presente1.png
img-presente/personagens/britney-presente2.png
img-presente/personagens/britney-presente3.png
```

O carrossel usa os atributos `data-present-carousel-*` e o diálogo `data-present-lightbox`. O fluxo principal é:

```js
function setRecord(index, immediate = false) { /* atualiza foto, legenda, contador e progresso */ }
function stopCycle() { /* pausa o intervalo */ }
function startCycle() { /* reinicia somente sem redução de movimento */ }
function go(index) { setRecord(index); startCycle(); }
```

O estilo usa `object-fit: contain`; portanto, uma imagem pode ter faixas laterais propositalmente, mas nunca tem conteúdo importante recortado.

### John

| Arquivo | Implementação |
| --- | --- |
| `john-presente.html` | Dossiê de John Bertolai Winchester: trajetória como agente especial do FBI e Hellsing, registro coletivo de 100+ missões com êxito acima de 90%, especialidades e frase final. Abates, resgates e fracassos individuais não estão consolidados. |
| `era-extincao-presente/john-presente.css` e `.js` | Identidade ciano/cobre, ficha de campo, efeitos de revelação e leitura operacional. |
| `john-registros.html` | Arquivo independente com dez imagens de John anteriores à morte e um retrato associado de Amelia sem data identificada. |
| `css/john-registros.css` e `js/john-registros.js` | Carrossel com imagem inteira, loop de 6,5 s, pausa por interação, pré-carregamento do próximo registro e lightbox nativo. |

### Brian Taylor

| Arquivo | Implementação |
| --- | --- |
| `brian-presente.html` | Memorial individual com parceria de Brian, John e Jack no FBI, atuação como veterano e rastreador dos Hellsings, registro operacional coletivo de 100+ missões com êxito acima de 90%, frase proposta, infecção fatal, link ao Memorial dos Hellsings e galeria integrada com quinze registros. |
| `era-extincao-presente/brian-presente.css` | Identidade visual em bronze e azul-acinzentado, retratos sem recorte e layout responsivo. |
| `img-hellsing/brian-taylor.png`, `brian-presente.png`, `brian-taylor-presente.png`, `brian-presente1.png` a `brian-presente3.png` e os novos registros de campo e enfermaria | Quinze registros visuais preservados na galeria individual de Brian; as imagens não recebem datas ou operações não confirmadas. |

O cartão de Brian na página inicial e a ficha do memorial dos Hellsings abrem `brian-presente.html`. O dossiê de John está ligado à ficha correspondente dos Hellsings. `memorial.html` reúne as baixas oficiais de Brian e John. A homenagem de Brian abre com `img-hellsing/brian-presente.png`, percorre a jornada dele até a morte e apresenta 24 mensagens reconstruídas — da formação original, de familiares, de nove descendentes identificados e das pessoas do comboio — em um mural responsivo de retratos clicáveis, com um post individual para cada voz. `js/memorial-journal.js` organiza os retratos, abre os posts, controla a navegação entre homenagens e restaura o foco ao fechar. Quando não há uma foto conjunta, o post mostra os retratos preservados da pessoa e de Brian; as cenas conjuntas de Jack com Brian e de Alice cuidando de Brian são usadas como imagem única. Ariani, Britney e Jully usam novos retratos do presente; Alice aparece na enfermaria do bunker. Os cartões sem imagem identificada permanecem selados, em linha com os arquivos ainda não recuperados. Os textos atuais são reconstruções literárias editáveis, abertas às cenas definitivas e imagens que o autor enviar. O vídeo `video/despedida.mp4` fica no fim do caderno: o atalho “Ir direto à despedida” abre a leitura e leva até ele, com o áudio original disponível nos controles; a página não força o player ao mudo. A mensagem de John está identificada como registrada enquanto ele ainda estava vivo; a fotografia dele anterior à morte permanece no memorial. `john-memorial.html` reúne a carta principal de Amélia e 34 publicações dos Hellsings, agora incluindo Henry e Samuel; as antigas 13 frequências foram retiradas de `memorial.html` para evitar repetir as homenagens. O menu Arquivos inclui `memorial.html`, e os atalhos de John e Brian apontam à página central. `era-extincao-presente/memorial-hellsings.css` contém a identidade visual e os ajustes responsivos. Brian morreu após ser infectado em campo; John se sacrificou durante uma fuga para que muitas pessoas escapassem. Mara Voss é uma aliada civil criada para o memorial, não integrante oficial.

Brian aparece como `HLS-09` no arquivo de comando (`js/hellsings-command.js`) e como `BT-09` no índice e no memorial do presente; a página individual preserva ambos os identificadores conforme o contexto.

### Bobby Lee

| Arquivo | Implementação |
| --- | --- |
| `bobby-presente.html` | Dossiê de Bobby Lee Yagami com a Unidade Jingwei, Rota das Lanternas, Janela de Cinzas e Linha Vermelha; usa `img-bobby-lee/bobby-lee-ajoelhado-chuva.png` como capa sem recorte, inclui a parceria com Naomi Yagami e a cronologia familiar. O destino de Lee após a queda segue sem confirmação. |
| `era-extincao-presente/bobby-presente.css` | Identidade ferrugem/oliva/âmbar, retrato de capa sem recorte, cartões de operação, linha do tempo e bloco responsivo dos irmãos, com foco de teclado. |
| `naomi-presente.html` | A seção dos irmãos registra Naomi como irmã mais velha, sino-americana e agente especial especializada em infiltração, com Bobby em inteligência de campo e extração. A imagem compartilhada é `img-naomi-presente/naomi-bobby-lee.png`. |
| `bobby-registros.html` | Galeria independente com doze registros de Bobby Lee: seis novas cenas de campo, retrato, reconhecimento, sala de operações, ruínas, bunker e colagem; sem datas ou missões atribuídas. |
| `css/bobby-registros.css` e `js/bobby-registros.js` | Imagens inteiras, ciclo de 6,5 s, setas, miniaturas, pausa por interação, foco e aba oculta, redução de movimento e ampliação em diálogo nativo com retorno de foco. |
| `img-presente/personagens/bobby-lee-perfil.png`, `bobby-lee-reconhecimento.png` e `bobby-lee-inteligencia-bunker.png` | Imagens novas de perfil, reconhecimento e trabalho de inteligência no bunker, geradas com a foto de referência de Bobby Lee. |
| `img-presente/personagens/bobby-presente.png`, `bobby-lee-presente.png` e `quadro-bobby.png` | Registros visuais anteriores e colagem de seis cenas; as datas não estão identificadas. |
| `img-bobby-lee/` | Pasta individual com seis imagens novas enviadas pelo autor. O registro em que Lee está ajoelhado sob a chuva é a capa e a primeira imagem da galeria; outra variação ajoelhado foi adicionada ao final da sequência. |
| `resumo-do-projeto/BOBBY-LEE-LORE.md` | Fonte narrativa detalhada; separa os fatos definidos pelo autor dos elementos criados nesta etapa a pedido dele. |

A imagem `img-hellsing/britney-bobby.png` foi removida: o homem retratado com Britney é Joey, conforme confirmação do autor. As outras duas imagens semelhantes (`britney-marido.png` e `britney-boby-presente.png`) permanecem no acervo, mas foram retiradas dos dados da galeria para evitar atribuição incorreta a Bobby. Nenhuma delas deve ser usada como prova de relação romântica entre Joey e Britney.

### Dimitri

| Arquivo | Implementação |
| --- | --- |
| `dimitri-arquivo.html` | Dossiê de Dimitri Volkov Belov (Dimmi), ex-agente russo da KGB, vivo e viúvo; registra Anya Belova (35), a perda da esposa e da filha mais nova, e a relação entre proteção e autonomia. Não inventa função na KGB, nomes ou circunstâncias ainda abertos. |
| `era-extincao-presente/dimitri-arquivo.css` e `.js` | Identidade exclusiva em aço, azul-gelo e vermelho profundo; ficha técnica, terminal interativo com fragmentos sobre família, Anya e KGB, cursor temático e responsividade. |
| `dimitri-registros.html` | Arquivo independente com 16 registros: três imagens anteriores e treze novas cenas de Dimitri, Anya, família, mercado, acampamento e rotas. A galeria usa um carrossel e miniaturas em grade responsiva, sem impor cronologia. |
| `css/dimitri-registros.css` e `js/dimitri-registros.js` | Carrossel de 6,5 s com `object-fit: contain`, controles de teclado, pausa por foco/mouse/aba oculta, redução de movimento e `<dialog>`. |

Os links internos de Clhoe e John foram atualizados para `dimitri-arquivo.html`; o acesso **Abrir registros do presente** agora aponta para um arquivo existente e auditado.

O endereço anterior `dimitri-presente.html` redireciona para `dimitri-arquivo.html`, evitando duas versões contraditórias do mesmo dossiê. John permanece no conjunto de arquivos do presente como memorial; suas imagens mostram momentos anteriores à morte confirmada em `LORE-PRESENTE.md`.

### Regra de paleta exclusiva

Cada dossiê usa variáveis e acentos próprios, derivados da função narrativa do personagem. Exemplos já consolidados: Alice (turquesa médico/cobre), Mark (aço/âmbar), Ariani (vinho/rosa), Britney (framboesa/azul-claro), Hellen (latão/fumaça), Joey (areia/sálvia), Naomi Yagami (roxo escuro/roxo claro, inspirado na paleta de Iori Yagami), Chloe (violeta/rosa), Luke (musgo/âmbar), John (ciano/cobre), Dimitri (aço/azul-gelo/vermelho), Nathan (verde-fósforo/grafite), Lana (verde-rádio/areia) e Pollyana (ameixa/âmbar). Novas páginas devem definir sua própria paleta antes de reutilizar uma existente.

### Naomi Yagami — organização visual inicial — 4 de novembro de 2026

- `img-naomi-presente/` reúne 30 imagens novas, ordenadas como uma sequência de campo desde os retratos e a preparação de Naomi até exploração, esconderijo, fuga, resgate e chegada ao acampamento Hellsing.
- A primeira versão de `naomi-registros.html` manteve o carrossel antigo e acrescentou uma grade de quadros médios para a sequência. Essa estrutura foi substituída na seção seguinte.
- Na versão inicial, `js/naomi-registros.js` montava cartões separados; o HTML e o JavaScript atuais não incluem essa grade. A paleta roxa exclusiva de Naomi permanece aplicada.

### Naomi Yagami — álbum único — 4 de novembro de 2026

- A galeria foi consolidada em um único carrossel com as 3 imagens anteriores mais as 32 imagens atuais de `img-naomi-presente/` (35 no total). O HTML não contém mais miniaturas nem a grade independente; os estilos órfãos da grade foram removidos.
- `js/naomi-registros.js` avança automaticamente a cada 6,5 segundos em looping, permite setas, teclado e gesto de toque, pré-carrega apenas a próxima foto e pausa em interação, lightbox, aba oculta e preferência por movimento reduzido.
- A capa de Naomi usa vermelho-sangue claro no primeiro nome; os tons roxos continuam como paleta de apoio e no sobrenome.
- Versões de cache atualizadas nos arquivos HTML afetados. Alterações locais, sem publicação nesta etapa.
- As 30 imagens foram comparadas por hash com as três imagens já usadas no carrossel; não há duplicatas exatas entre elas. O trabalho está local e ainda não foi publicado no GitHub.

### John e Amélia — memorial e família — 4 de novembro de 2026

- `memorial.html` narra **O Último Abraço** em sete páginas viráveis. A capa usa `img-hellsing/john-presente.png`, identificada como registro anterior à morte. O leitor funciona por botões, setas esquerda/direita, início/fim do teclado e deslize horizontal por toque; `prefers-reduced-motion` desativa as animações.
- `js/john-memorial-book.js` muda a página ativa, contador, progresso e controles. `era-extincao-presente/memorial-hellsings.css` estiliza o livro com papel de arquivo e detalhes ciano/cobre, com layout compacto para celular.
- Cânone: Brian morreu primeiro; na fuga do comboio John foi mordido, Olivia foi arranhada; John havia preparado a bomba; os dois ficaram na passagem e morreram na explosão depois da fuga de todos os demais. Amélia não ouviu as últimas palavras.
- `john-presente.html`, `js/john-transmission-log.js` e as conversas do memorial foram alinhados a essa versão. As homenagens em frequência permanecem separadas da leitura do livro.
- `amelia-arquivo.html` registra a ficha de Amélia Brown Smith Winchester, agora com 55 anos no presente e aproximadamente 35 no Dia D para conciliar a idade dos filhos. A página inclui os perfis dos três filhos: Henry, 34; Samuel, 27; e Olivia, morta com John aos 5. As funções propostas para os dois filhos mais velhos permanecem revisáveis.
- `img-amelia/amelia-recepcao.png` entrou na galeria como reconstrução do cotidiano de trabalho no Ateliê Braddock antes do Dia D; os dois retratos anteriores continuam sem data específica.

## 5. Herdeiros e segunda geração

| Núcleo | Arquivos principais | Estado técnico |
| --- | --- | --- |
| Filhos de Jack e Alice | `filhos-connor.html`, `alucard-presente.html`, `diana-presente.html`, `nicolai-presente.html`, `mary-presente.html`, `isolde-presente.html` | Ordem aplicada: Alucard, Diana, Nicolai, Mary, Isolde. |
| Filhos de Mark e Ariani | `filhos-mark-ariani.html`, `pollyana-presente.html`, `pollyana-registros.html`, `nathan-presente.html`, `nathan-registros.html` | Três descendentes confirmados; arquivos individuais de Pollyana e Nathan abertos, arquivo visual de James selado. Nathan é atirador de precisão; seu álbum separado reúne dez imagens solo sem recorte e usa identidade verde-fósforo, retrato de fundo e efeitos de mira. Pollyana tem dossiê familiar ameixa/âmbar, álbum próprio com treze imagens individuais e uma proposta revisável de negociação de passagens, ainda não canônica. |
| Esposa de Nathan | `lana-presente.html`, `era-extincao-presente/lana-presente.css/js` | Dossiê próprio de Lana Whitmore, com retrato de capa, galeria ampliável de 21 registros e seção própria com dezesseis imagens dela e de Pollyana como cunhadas; origem britânica e casamento informados pelo autor, sobrenome e história criados nesta etapa. |
| Efeitos compartilhados | `era-extincao-presente/lineage-effects.css/js` | Partículas, varredura, revelação por observador, cursor em mouse/caneta e redução de movimento. |

As páginas individuais dos herdeiros têm detalhes específicos — por exemplo, a ampulheta de Alucard, a transmissão de combate de Diana, o arquivo policial de Sally, a bússola de Mary, o carrossel de Isolde e o álbum separado de Nathan em `nathan-registros.html`, controlado por `era-extincao-presente/nathan-presente.js`. Consultar `GUIA-TECNICO-HERDEIROS.md` antes de alterar essas páginas.

### Hilary Caldwell Ashford — membro e vínculo dos Hellsings

| Arquivo | Implementação |
| --- | --- |
| `hilary-caldwell-ashford.html` | Dossiê de Hilary com biografia, cronologia e galerias separadas de antes do Dia D e do presente. |
| `era-extincao-presente/hilary-caldwell-ashford.css`, `era-extincao-presente/hilary-cursor.css` e `js/hilary-archive.js` | Paleta exclusiva verde clínico/âmbar, cursor de rastreamento para mouse, navegação por período e visualizador acessível de imagens com botões, setas e Escape. Cursor desativado em touch e para preferência por movimento reduzido. |
| `img-hilary-passado=presente/` | Pasta atualmente com 26 arquivos do núcleo de Hilary; o perfil seleciona dez fotos anteriores ao Dia D e nove registros do presente, sem misturar os períodos. |

O índice `membros-hellsings.html` apresenta Lana Whitmore, Sally Ward, Hilary Caldwell Ashford, Sophie Romanoff e Leona. Leona tem página própria; sua história detalhada está marcada como proposta.

## 6. Política de mídia e nomenclatura

1. **Não misturar passado e presente.** Arquivos de álbuns do presente usam somente mídias que mostram a versão atual dos personagens.
2. **Não inventar lore pelo nome do arquivo.** Um arquivo novo entra na página somente depois de associação explícita do autor.
3. **Sempre usar `alt`.** A auditoria verifica fotos sem texto alternativo.
4. **Evitar corte por CSS.** Em registros narrativos, priorizar `object-fit: contain`; `cover` só deve ser usado em textura/background cuja composição tenha sido conferida.
5. **Vídeos pesados usam `preload="metadata"`.** Isso reduz o travamento inicial em celular e notebook.
6. **Arquivos temporários precisam de licença antes da monetização.** Consultar `DIREITOS-AUTORais.md` e `GUIA-PUBLICACAO-ADSENSE.md`.

## 7. Comandos de trabalho, revisão e publicação

Executar os comandos abaixo no diretório raiz `C:\the family connors`.

### Inspeção de arquivos e referências

```powershell
rg --files
rg -n "texto-ou-seletor" .
git status --short
git diff --stat
```

- `rg --files`: lista rapidamente o conteúdo rastreado/local.
- `rg -n`: procura usos de um nome de classe, mídia ou texto com número de linha.
- `git status --short`: mostra alterações, novos arquivos e exclusões.
- `git diff --stat`: mostra o tamanho das alterações de código antes do commit.

### Validação antes do commit

```powershell
node --check js/britney-registros.js
node --check js/ariani-fotos.js
node --check js/alice-fotos.js
node --check js/mark-fotos.js
node --check js/john-registros.js
node --check js/bobby-registros.js
node --check js/dimitri-registros.js
node --check era-extincao-presente/dimitri-arquivo.js
git diff --check
node scripts/auditar-site.js
```

- `node --check`: valida sintaxe JavaScript sem executar a página.
- `git diff --check`: procura espaços em branco inválidos e problemas de patch.
- `node scripts/auditar-site.js`: verifica idioma, viewport, SEO básico, `alt`, links vazios e referências internas. No estado atual, a auditoria encontrou **68 páginas**, sem referências quebradas; avisos de `alt=""` são imagens explicitamente decorativas.

### Prévia local opcional

O site não exige build. Use qualquer servidor estático local e abra, por exemplo, `britney-fotos.html`, `ariani-fotos.html` e `intro.html` em desktop e celular. Não testar apenas o arquivo aberto por `file://`, pois vídeo, fonte e comportamento podem diferir de um servidor HTTP.

O comando `node scripts/preview-site.mjs` inicia uma prévia local em `http://127.0.0.1:8765/`. Para revisar Jack, abra `/jack-presente.html` e compare pelo menos notebook, tablet e celular.

### Commit e envio para GitHub

```powershell
git add -A
git status --short
git commit -m "feat: atualiza arquivos do presente e galerias"
git push origin main
git status --short
```

Antes de `git add -A`, conferir arquivos novos e garantir que nenhum vídeo/arquivo temporário indevido será enviado. O repositório aceita as imagens atuais; nenhum dos novos arquivos verificados ultrapassa o limite individual de 100 MB do GitHub.

## 8. Procedimento para uma nova galeria independente

1. Criar `personagem-fotos.html` com navegação de volta ao dossiê, hero, palco do carrossel, controles e `<dialog>`.
2. Criar `css/personagem-fotos.css` com variáveis de cor exclusivas, `object-fit: contain`, responsividade e `prefers-reduced-motion`.
3. Criar `js/personagem-fotos.js` com lista de registros (`code`, `title`, `caption`, `src`, `alt`), `setRecord`, pausa/reinício, diálogo e pré-carregamento.
4. Inserir na página do personagem uma seção de entrada com link para a galeria, em vez de despejar todas as fotos no perfil.
5. Carregar `css/site-cursor.css` e `js/site-cursor.js` para manter a experiência coerente em mouse/caneta.
6. Validar caminhos, sintaxe, auditoria estática e visualmente no desktop/mobile.

## 9. Estado de publicação e próximos cuidados

- O ramo de trabalho é `main`; antes deste conjunto de alterações, o remoto estava sincronizado com o commit `a89ca88`.
- O conjunto documentado aqui foi publicado no commit `33fcc48` (`feat: atualiza dossiês e galerias do presente`) em `origin/main`.
- A abertura usa música e referências temporárias. Não monetizar nem solicitar AdSense antes de regularizar licenças.
- Arquivos de mídia novos podem estar guardados no repositório antes de serem ligados a uma página; isso não significa que a lore foi confirmada.
- Priorizar revisão visual em telas pequenas sempre que uma galeria receber nova imagem, principalmente para confirmar que retratos verticais não foram cortados.

## Chat narrativo flutuante na página principal

- `index.html` monta o botão **ABRIR ASSEMBLE** e o painel não modal do Assemble Hellsings. O componente é exclusivo da página principal do presente; não altera páginas do passado.
- `era-extincao-presente/malha-chat.css` fornece o painel âmbar, a disposição compacta de mensagens e retratos, a adaptação mobile e os ajustes de foco/redução de movimento.
- `js/malha-chat.js` implementa a alternância dos canais, navegação por setas/Home/End, fechamento por Escape, botão e clique fora, ocultação ao abrir o menu global e recortes roteirizados em ciclos automáticos nos quatro canais.
- `memorial.html` reutiliza o componente e os mesmos arquivos compartilhados, com os canais `Depois da vigília` (Brian) e `A última rota` (John). Os registros vêm dos sobreviventes; os falecidos não enviam novas mensagens.
- O histórico inicial permanece no HTML; os recortes roteirizados são revelados com indicador de digitação. `js/ai-dialogue.js` também oferece duas falas geradas por solicitação quando `/api/chat` está configurado. As respostas não são sincronizadas entre visitantes nem guardadas em banco pelo site. Nos canais de Brian e John, só sobreviventes falam; o mural público em Supabase permanece planejado para depois da conclusão do site.
- O console integrado de `faccao-hellsings-presente.html` usa `js/malha-hellsings.js` para a Malha H-01: libera mensagens roteirizadas quando a seção entra em vista, atualiza os contadores dos canais e pausa/resume o ciclo conforme a rolagem e a aba selecionada.

## Conversas das facções e mural dos Hellsings

- `faccao-cobras.html`, `faccao-fogo.html`, `faccao-ordem-sal.html`, `faccao-nomades-ferro.html` e `faccao-dominus.html` receberam consoles de conversa em sequência, com digitação simulada, respostas explícitas, avatar ou sinal anônimo e pausa fora da área visível.
- `js/malha-faccoes.js` contém os roteiros locais para Helena e Silas, Aurelia e Dário, Samira e Elias, Atlas e uma função anônima da oficina móvel. Dominus exibe dois sinais não atribuídos e não define personagens, nomes ou origem.
- `era-extincao-presente/malha-faccoes.css` adapta o console às paletas de cada dossiê: verde para Cobras, brasa para Fogo, ciano salino para Sal, aço para Ferro e violeta para Dominus.
- `posts-hellsings.html` é a página Posts dos Hellsings, separada do chat Assemble e do mural. O JavaScript intercala novos posts continuamente entre treze integrantes vivos em ciclos aleatórios, com avatar, respostas em fio, status de escrita e reação local; o acesso aparece no dossiê presente e também na página inicial.
- `membros-hellsings.html` é o índice de membros, família e vínculos. Reúne Lana Whitmore, Sally Ward e Hilary Caldwell Ashford; o dossiê de Hilary contém fotos dos dois períodos e separa visualmente **Antes do Dia D** e **Presente**.
- Os textos roteirizados continuam como fallback revisável. O controle de IA usa `/api/chat` somente por solicitação; as sequências roteirizadas das facções avançam enquanto a seção está visível. O mural não usa IA nem inclui posts de Brian ou John depois de suas mortes.

## Memorial individual de John

- `memorial.html#john` mantém a entrada de John e acrescenta a seção **A estrada até a última fuga**, com a mordida e o sacrifício confirmados; as cenas de transição são identificadas como reconstruções literárias revisáveis.
- Brian morreu antes de John; a ordem consta em `LORE-PRESENTE.md`. Nenhuma fala de Brian aparece no registro de John.
- O arquivo J-06 apresenta 13 homenagens como transcrições de frequência, sem retratos individuais e sem repetir o mural do memorial de Brian. A pessoa escolhe uma voz na lista; o painel mostra a mensagem, reações e resposta.
- `js/john-transmission-log.js` controla a seleção por clique e teclado. A onda gráfica é decorativa: não há áudio inventado. `era-extincao-presente/memorial-hellsings.css` define o console ciano/cobre e sua disposição responsiva.

## Atlas geográfico e narrativo

- `mapa-regioes.html` é a página independente de cartografia, acessível pelo menu **Regiões** e pela chamada na seção de facções de `index.html`.
- `era-extincao-presente/atlas-campanha.css` contém o mapa vetorial, seis territórios, filtros, painel de leitura, cronologia, responsividade e diálogo de imagem. `era-extincao-presente/atlas-campanha.js` alimenta os registros, filtros e ampliação das imagens.
- A camada visual inclui cursor tático em dispositivos com mouse, brilho ambiente que acompanha o ponteiro, barra de progresso da página, varredura luminosa do mapa, rotas e territórios animados, entrada gradual das seções e pulso do dossiê ao selecionar um ponto. O cursor customizado é omitido em telas touch e as animações respeitam `prefers-reduced-motion`.
- O mapa inclui Hellsings, Cobras, Dominus, Facção do Fogo, Nômades de Ferro e Ordem do Sal; distingue o impasse ainda sem disparos no Cinturão Rubro, as rotas móveis de Delta-09, os sinais sem coordenadas e as memórias de Brian e John.
- Imagens contextuais abrem no painel e podem ser ampliadas. As legendas identificam reconstruções visuais quando a imagem não documenta literalmente o lugar.
- O resgate na Bacia e a placa **“NÃO SE DEVE PISAR AQUI”** estão marcados como propostas revisáveis. O local do encontro presencial futuro com Mick, a origem do caos e coordenadas não recuperadas permanecem abertos conforme `ESCOPO-ATLAS-REGIOES.md`.
- `ROTA-BRADDOCK-PROPOSTA.md` reúne uma sequência narrativa revisável. No atlas, três cartões interativos abrem o registro de sinal perdido e a proposta de encontro presencial, a operação conjunta sugerida e a ligação proposta entre os fragmentos das Cobras, o impasse no Cinturão Rubro e a busca pela terra livre. Nenhum dos novos eventos recebe coordenadas nem passa a ser canon sem revisão do autor.

## 10. Índice de documentação complementar

- [README.md](README.md): visão geral e links para todos os documentos.
- [ARQUITETURA.md](ARQUITETURA.md): estrutura de páginas, diretórios e componentes.
- [GUIA-TECNICO-INTRO.md](GUIA-TECNICO-INTRO.md): timeline e manutenção da intro.
- [GUIA-TECNICO-HERDEIROS.md](GUIA-TECNICO-HERDEIROS.md): ordem, efeitos e arquivos da segunda geração.
- [ALTERACOES-E-PROXIMOS-PASSOS.md](ALTERACOES-E-PROXIMOS-PASSOS.md): histórico resumido de entregas e continuidade.
- [LORE-PRESENTE.md](LORE-PRESENTE.md) e [UNIVERSO-E-LORE.md](UNIVERSO-E-LORE.md): fatos narrativos confirmados e limites de criação.
- [DIREITOS-AUTORais.md](DIREITOS-AUTORais.md) e [GUIA-PUBLICACAO-ADSENSE.md](GUIA-PUBLICACAO-ADSENSE.md): preparação jurídica/técnica para publicação e monetização.
# Integração de IA nos chats — 1º de novembro de 2026

- Foi adicionado `server.js`, um servidor Node sem dependências externas que serve as páginas e expõe `/api/status` e `/api/chat`.
- A Responses API é chamada apenas pelo servidor. O navegador não recebe nem armazena a chave. Defina `OPENAI_API_KEY` no ambiente local; `OPENAI_MODEL` é opcional e o padrão é `gpt-6.1-terra`.
- `js/ai-dialogue.js` injeta controles em onze canais: dois na página inicial, dois no memorial, dois na Malha Hellsings e um em cada uma das cinco páginas de facção.
- Cada solicitação leva até oito falas recentes e gera exatamente duas falas, identificadas como IA. O elenco é validado pelo canal; os memoriais impedem falas postumamente atribuídas a Brian ou John.
- O site não guarda conversas em banco. A API recebe `store: false`; isso não descreve a política de retenção da OpenAI.
- A IA só gera quando solicitada, para evitar chamadas automáticas. Sem a chave, ficam disponíveis os roteiros locais.
- O servidor está preparado para abrir localmente em `http://127.0.0.1:8787/`. A integração pública depende de uma hospedagem com backend e segredo configurado; não houve deploy nem publicação.
- Ativação, segurança, elenco e próximos passos estão detalhados em `INTEGRACAO-IA-CHATS.md`.

# Navegação principal — 1º de novembro de 2026

- `index.html` mostra seis links diretos no menu; **Arquivos** contém Desaparecidos, Cronologia, Posts dos Hellsings e O passado.
- O submenu nativo usa `details/summary`, mantém navegação por teclado e fecha junto com o menu móvel. Estilos responsivos estão em `era-extincao-presente/world-archive.css`; o comportamento compartilhado fica em `era-extincao-presente/world-menu.js`.

# Terminais de celular do crossover — 1º de novembro de 2026

- `jack-presente.html` e `mark-presente.html` carregam o diálogo modal interativo, restrito às páginas presentes; as páginas do passado não foram alteradas por esta etapa.
- `js/dispositivo-recuperado.js` seleciona o conteúdo pelo `data-character`, monta a lista de contatos e as mensagens com `textContent`, alterna entre **Mensagens** e **Caderno de campo**, aceita teclado, fecha por botão, Escape ou clique no fundo e devolve o foco ao botão de abertura.
- `era-extincao-presente/dispositivo-recuperado.css` dá ao terminal de Jack uma cor âmbar e ao de Mark uma cor azul-aço, com layout responsivo e respeito a movimento reduzido.
- Jack tem um arquivo de contato com Mick: o diálogo registra que Jack o preparou no FBI para liderar os agentes especiais ao seguir para a Interpol; anos depois, convida-o a encontrar os Hellsings. Há respostas parciais e interrupção antes do encontro. O caderno mantém a busca aberta; o reencontro permanece futuro.
- Mark cumpriu seu tempo na Marinha e deixou o serviço antes do Dia D. Os fragmentos com o Major James Hanson e o Coronel Samuel Salazar refletem que eles o conheciam por sua vida militar, sem transformar Mark em subordinado de Hanson. Os destinos dos oficiais continuam sem confirmação.
- Os arquivos públicos de Doomsday apresentam Mick como “Mick Bradock”, Hanson como major em uma instalação militar e Salazar como coronel no Pentágono. O autor confirmou que o sobrenome correto é **Braddock**; o site de Doomsday será corrigido por ele. As telas locais usam a grafia canônica. Fonte: [arquivo público de Doomsday](https://maycon-rezende.github.io/apocalipse/).
- As mensagens dos terminais são conteúdo ficcional escrito para o projeto, sem integração de IA, rede, áudio ou armazenamento externo.

# Diversidade dos chats e direção futura — 1º de novembro de 2026

- `js/malha-chat.js`, `js/malha-hellsings.js` e `js/malha-faccoes.js` ganharam novas sequências dialogadas, com respostas contextualizadas e vozes próprias para Cobras, Fogo, Sal, Ferro e Dominus. Dominus permanece anônimo.
- O canal de rota dos Hellsings menciona o sinal perdido de Doomsday e a busca sem antecipar o reencontro. As homenagens roteirizadas de Brian incluem diferentes integrantes e filhos; Brian não escreve após morrer, e John aparece falando enquanto ainda estava vivo.
- Lore atualizada em `UNIVERSO-E-LORE.md` e `LORE-PRESENTE.md`: Doomsday e Era pertencem ao mesmo universo; no final planejado, os Hellsings destroem Dominus, encontram a estufa do governo dos Estados Unidos e iniciam a restauração vegetal e o combate aos patógenos zumbis. Cenas, localização e método ainda não foram escritos.

### Perfis das famílias de Chloe e Luke — 2 de novembro de 2026

- `clhoe-familia.html` identifica Darius e Micah Bennett e liga aos dossiês `darius-bennett.html` e `micah-bennett.html`.
- `luke-familia.html` reúne Imani, Asha e Nyla Carver e liga a `imani-carver.html`, `asha-carver.html` e `nyla-carver.html`.
- `era-extincao-presente/family-profile.css` contém o layout responsivo comum. Cada perfil tem acentos próprios: Darius (ferrugem/sálvia), Micah (azul/cidreira), Imani (verde-mar/coral), Asha (lima/ardósia) e Nyla (ouro/azul-glacial). Chloe mantém violeta/rosa; Luke, musgo/âmbar.
- Em 3 de novembro, o autor confirmou que Luke e Imani já eram casados e que Asha e Nyla nasceram antes do Dia D; também confirmou raízes africanas para a família Carver, sem definir país ou região. Os perfis individuais mantêm seus backgrounds profissionais como propostas revisáveis. A foto dos quatro juntos continua no cabeçalho de `luke-familia.html`.

### Sophie Romanoff — membro da família Connor — 2 de novembro de 2026

- A antiga Nathália agora aparece como **Sophie Romanoff**, esposa de Alucard. O perfil visível continua em `nathalia-presente.html`; classes, CSS, JavaScript e arquivos de imagem mantêm seus nomes técnicos antigos para preservar compatibilidade.
- A galeria individual reúne três retratos diferentes: `nathalia.png`, `nathália.png` e `nthalia.png`. As imagens conjuntas com Alucard continuam no arquivo de casais.
- `alucard-presente.html` não apresenta mais a esposa nem a foto individual relacionada. `casais-presente.html` mantém os registros do casal com o nome atualizado.
- `membros-hellsings.html` inclui Sophie na quarta posição e, após a entrada de Leona, reúne cinco perfis individuais.
- O dossiê agora registra que Sophie tem 37 anos, é russa, viveu parte importante da vida na Rússia, mudou-se para o Canadá e estudava fisioterapia quando conheceu Alucard durante as férias prolongadas dos Connors. O Dia D interrompeu sua formação. A proposta de atuação em reabilitação e os detalhes de cena seguem editáveis pelo autor.

### Leona — perfil e arquivo visual — 2 de novembro de 2026

- `leona-presente.html` apresenta a ficha, o arco entre a infância e o presente, competências e a missão proposta **A Escada Cega**.
- `era-extincao-presente/leona-presente.css` cria uma paleta individual oliva/amarelo com acentos azul-frio e vermelho; `leona-presente.js` cuida do cursor e da ampliação de imagens quando os arquivos existem.
- A pasta `img-leona-presente/` já continha dez imagens atuais: nove registros de exploração e família, além do retrato de capa. A página usa esses arquivos na galeria do presente e no cartão de Leona em `membros-hellsings.html`.
- Nenhuma foto infantil ou anterior ao Dia D foi encontrada nessa pasta. A página mantém esse período identificado como arquivo em aberto, sem classificar imagens atuais como passado.
- `membros-hellsings.html` agora lista Leona como quinto perfil.
- Joey Muller e Hellen Wren são os pais, conforme a ficha. O background detalhado e o feito de campo são propostas revisáveis; data de nascimento, especialidade dos pais e demais operações não foram definidos.

### Índice ampliado de membros — 2 de novembro de 2026

- `membros-hellsings.html` agora apresenta onze perfis: os cinco já listados, Darius e Micah Bennett, Imani, Asha e Nyla Carver, e Amelia, esposa de John.
- Os familiares de Chloe e Luke apontam para seus dossiês existentes. Os cartões de Darius e Micah ainda usam recortes identificados; Imani, Asha e Nyla agora usam retratos individuais do presente.
- Os arquivos de Imani, Asha e Nyla registram o casamento dos pais e seus nascimentos antes do Dia D, além das raízes africanas confirmadas pelo autor. Em 3 de novembro, cada página ganhou uma reconstrução visual individual de antes do Dia D; `luke-familia.html` também reúne as três cenas em uma seção familiar.
- A página `membros-hellsings.html` tem uma camada de tempestade de areia ao abrir e grãos leves caindo continuamente. O efeito não bloqueia interações e respeita `prefers-reduced-motion`.
- A mesma página carrega o cursor compartilhado do site, com núcleo, anel e rastro de poeira em tons de areia, além de ondas discretas ao clicar.
- `amelia-arquivo.html` e `era-extincao-presente/amelia-arquivo.css` reúnem o vínculo confirmado entre Amelia e John e seus registros visuais. O retrato solo permanece sem data; as fotos compartilhadas com John são anteriores à morte dele.
- O arquivo de Amelia não cria sobrenome, idade, origem ou background. Seu perfil aguarda informações do autor.

### Darius Bennett — arquivo visual e vida antes do Dia D — 2 de novembro de 2026

- `darius-bennett.html` agora apresenta uma proposta biográfica mais completa e uma seção visual para o período anterior ao Dia D. Antes do colapso, Darius trabalhava como técnico de manutenção para uma empresa local de telefone e internet, atendendo chamados cotidianos em casas e pequenos comércios.
- O autor confirmou que Darius e Chloe já eram casados e Micah havia nascido antes do Dia D. A narrativa de um encontro durante uma retirada pós-colapso foi removida; o perfil agora acompanha a família atravessando o início da crise.
- `img-darius/` guarda três imagens individuais geradas com a foto familiar como referência visual: duas reconstruções do trabalho cotidiano antes do Dia D e um retrato de Darius reparando rádio no presente. O retrato atual também substituiu o recorte familiar no cartão de Darius em `membros-hellsings.html`.
- Os detalhes biográficos novos permanecem identificados como proposta revisável, e as duas cenas anteriores ao Dia D recebem a legenda **RECONSTRUÇÃO VISUAL**.

### Micah Bennett — perfil aos 20 anos — 3 de novembro de 2026

- `micah-bennett.html` informa a idade atual confirmada de 20 anos e o nascimento anterior ao Dia D, também confirmado pelo autor. A página não fixa a idade dele no início do colapso.
- A proposta inclui sua infância entre a casa e os abrigos móveis, uma divergência de listas aos 13 anos que o levou a registrar pessoas como “em trânsito” até a confirmação, e sua prática atual de duplicar cadernos e usar rotas confirmadas. Não fixa datas ou lugares.
- `img-micah/` contém três retratos presentes gerados a partir da foto familiar como referência: Micah como mensageiro, atualizando registros e atravessando uma rota entre abrigos. Uma quarta imagem o mostra criança em casa com Chloe e Darius ao fundo, antes do Dia D.
- O retrato individual substituiu o recorte familiar na capa de `micah-bennett.html` e no cartão dele em `membros-hellsings.html`. A página agora separa a reconstrução pré-Dia D dos registros do presente e mantém a paleta azul/cidreira.

### Amelia — arquivo visual — 3 de novembro de 2026

- O autor enviou uma referência visual para Amelia. Foram geradas três reconstruções individuais, preservando seus traços visuais reconhecíveis; os arquivos ficam em `img-amelia/`.
- `amelia-arquivo.html` usa a primeira imagem como retrato de abertura e as outras duas em uma galeria própria. O cartão dela em `membros-hellsings.html` agora usa o mesmo retrato individual.
- Todas as novas imagens são identificadas como reconstruções sem data. Não atribuem época, idade, sobrenome ou acontecimentos à personagem. Os registros compartilhados com John continuam identificados como anteriores à morte dele.

### John e Olivia — entrada visual e página de homenagens — 4 de novembro de 2026

- `memorial.html` substitui a entrada imediata de John por `section.memorial-john-arrival`. `js/john-memorial-reveal.js` aciona, por `IntersectionObserver`, as duas frases em sequência e revela depois o cartão clicável. O movimento é removido para `prefers-reduced-motion` e quando `IntersectionObserver` não existe.
- O cartão usa `img-hellsing/john-memorial-portrait.png`, imagem horizontal nova baseada em `john-presente.png` e `john-bertolai-presente.png`. As demais fotos não foram trocadas.
- O cartão J-06 em `faccao-hellsings-presente.html` usa o retrato novo, descreve John e Olivia na passagem e aponta para a dedicatória.
- `john-memorial.html` reúne a carta em destaque de Amélia e um seletor de 34 publicações, agrupadas entre núcleo original, geração seguinte, outros membros da facção, família Winchester e comboio. As 13 mensagens originais são preservadas; os demais textos são propostas revisáveis.
- `js/john-transmission-log.js` expõe `window.JOHN_MEMORIAL_RECORDS` e continua renderizando o diário em `memorial.html`; `js/john-memorial-wall.js` usa os mesmos registros na nova página, com respostas e reações.
- `era-extincao-presente/memorial-hellsings.css` recebeu o efeito de revelação; `era-extincao-presente/john-memorial.css` cuida do retrato, carta, seleção de vozes e layout responsivo.

## Memorial proposto de Gabriel Mercer — noivo de Jully

- `gabriel-memorial.html` é uma página individual ligada a `memorial.html` e `jully-presente.html`. O registro é associado à rota, não altera a contagem de duas baixas da formação dos Hellsings.
- `img-memorial/gabriel-mercer.png` é o retrato novo; `era-extincao-presente/gabriel-memorial.css` cria uma identidade âmbar/oliva e ajustes responsivos para a página.
- A história e a carta de Jully são reconstruções literárias revisáveis. O fato confirmado é a morte do noivo de Jully depois do Dia D, ao salvar Jully e o grupo de uma horda. O nome Gabriel Mercer, a profissão de técnico civil, o encontro e a cena da sirene são propostas documentadas em `JULLY-NOIVO-LORE-PROPOSTA.md`.
- A cena proposta usa um gerador de emergência para reativar o motor e a sirene do veículo de serviço; o grupo escapa pela escada de manutenção enquanto a horda segue o som. A perda gestacional é mencionada com cuidado, seguindo a lore que já existia para Jully.
- Nenhum JavaScript novo foi necessário; a página usa o cursor global e os estilos existentes de memorial.

## Registros visuais novos — 5 de novembro de 2026

- `jully-presente.html` usa `img-jully/jully-presente.png` como retrato de capa. `jully-registros.html` e `js/jully-registros.js` incorporam a mesma imagem como registro 06; o carrossel agora informa seis registros.
- `amelia-arquivo.html` inclui nove imagens novas de `img-amelia.passado.presente/` na galeria, com textos alternativos e legendas por período. As três imagens já existentes foram mantidas.
- `hilary-caldwell-ashford.html` integra cinco novas imagens na seção do presente. O visualizador navega por todos os registros usando a mesma lista de gatilhos; as versões de cache do CSS e do JavaScript foram atualizadas.
- `naomi-registros.html` e `js/naomi-registros.js` integram `roupa-nova.png` e `naomi-hilary.png` ao álbum em looping. O total atual é de 35 imagens: três anteriores e 32 da sequência nova.
- As páginas afetadas e este resumo técnico estão atualizados localmente; nenhuma publicação foi feita nesta etapa.

## Tema musical de Jack no presente — 5 de novembro de 2026

- `audio/theme-jack-presente.mp3` foi ligado somente à página `jack-presente.html`; o dossiê do passado não foi alterado.
- A faixa inicia junto com a página e toca em looping. Não há controle de áudio visível; o carregamento começa com a página.
- `era-extincao-presente/jack-theme.js` tenta iniciar o autoplay e tenta novamente após uma interação geral, caso a política do navegador bloqueie a reprodução automática com som.
- Regra do projeto: nenhuma música terá botão de ligar, desligar ou pausar. A faixa de Britney também permanece automática; o controle antigo foi removido.

## Tema musical do memorial — 5 de novembro de 2026

- `video/theme-memorial.mp4` fornece somente a trilha da página `memorial.html`: é carregado por um elemento `<audio>` oculto, sem exibir o vídeo.
- `era-extincao-presente/memorial-theme.js` tenta iniciar a reprodução automaticamente e retenta após um gesto geral se o navegador bloquear autoplay com som.
- Para não sobrepor a despedida de Brian, a trilha de fundo pausa enquanto o vídeo existente toca e retorna quando ele pausa ou termina. Também pausa quando a página fica oculta.
- Nenhum botão de música foi adicionado; a regra global permanece aplicada.

## Entrada de presença de Jack — 5 de novembro de 2026

- `jack-presente.html` agora abre com uma sequência visual de presença sobre a página atual de Jack. Antes da música, três registros mostram que Jack preparou Mick para assumir o comando antes de seguir para a Interpol, sua leitura de campo e sua liderança protetora. Aos 12 segundos, ele diz: “Sigam-me. Eu abro a rota. Ninguém fica para trás.” A fala permanece até a trilha começar no segundo 14; então o nome surge em fade e depois entra a foto atual dele.
- `era-extincao-presente/jack-presence.js` sincroniza as fases pelo `currentTime` real de `theme-jack-presente.mp3`, evitando descompasso caso a reprodução comece atrasada. Depois da imagem, a sobreposição se dissolve para revelar o dossiê.
- `era-extincao-presente/jack-presence.css` cria o pulso de sinal e o tratamento visual cobre/fumaça, com adaptação mobile e respeito a `prefers-reduced-motion`. A fala e os dois atributos de liderança acrescentados são uma proposta literária revisável, baseada na trajetória já estabelecida de Jack e Mick. A intro não adiciona controles de áudio.

## Filhos de John e Amélia — 5 de novembro de 2026

- Amélia passou a ter 55 anos no presente e aproximadamente 35 no Dia D, uma escolha do autor para conciliar a cronologia com Henry, de 34 anos. Samuel tem 27 anos; Olivia tinha cinco quando morreu com John.
- `amelia-arquivo.html` agora apresenta os três filhos. Henry e Samuel estão vivos; suas funções de organizar rotas e suprimentos e de preservar relatos são propostas revisáveis.
- `img-hellsing/john-olivia-memorial.png` é uma reconstrução visual original de John e Olivia em um momento tranquilo antes da última fuga. A imagem identifica-se como reconstrução na homenagem de Amélia em `john-memorial.html`.
- `js/john-transmission-log.js` ganhou as vozes de Henry e Samuel, com respostas entre irmãos. O mural individual de John totaliza 34 publicações. Brian morreu antes de John e Olivia morreu com ele, portanto nenhum dos dois publica mensagens póstumas.
- O menu Arquivos de `index.html` e os atalhos de memorial nas páginas de John e Brian levam à página central `memorial.html`; não saltam direto à homenagem individual.
- Atualização local, ainda não publicada no GitHub.

## Registros operacionais de Brian e John — 6 de novembro de 2026

- Cânone confirmado pelo autor: Brian Taylor e John Bertolai Winchester eram agentes especiais do FBI na equipe de Jack Connor. Brian era mais velho que Jack e seguia suas ordens sem questionar. Quando Jack saiu do FBI para a Interpol, Brian e John permaneceram no Bureau; Jack os chamou para os Hellsings depois de fundá-los.
- A equipe conjunta realizou mais de 100 missões, com taxa de êxito superior a 90%. Esse balanço é coletivo, cobre FBI e Hellsings e não deve ser tratado como estatística individual.
- `brian-presente.html` e `john-presente.html` agora mostram a trajetória, os tipos de operação, o balanço coletivo e uma frase de cada personagem. O fragmento de Brian é uma reconstrução literária proposta; as últimas palavras de John para Olivia são uma fala confirmada pelo autor.
- `memorial.html` apresenta um resumo desse balanço junto às entradas de Brian e John. Contagens individuais de fracassos, pessoas salvas e infectados neutralizados seguem sem consolidação; a página explicita que dado ausente não equivale a zero.
- O cartão de John em `index.html` passa a exibir **John B. Winchester**; nome completo e metadados usam **John Bertolai Winchester**.
- Em 13 de novembro, o autor confirmou e as páginas foram atualizadas: Naomi Yagami é a irmã mais velha de Bobby Lee Yagami. Ambos são sino-americanos e agentes especiais; Naomi é especialista em infiltração, e Lee atua em inteligência de campo, contrainteligência, comunicações e extração.

## Abertura solene do Memorial dos Hellsings — 6 de novembro de 2026

- `memorial.html` apresenta uma dedicatória em tela cheia antes da navegação e da abertura existente. A camada entra com texto animado, some após 10,5 segundos e pode ser dispensada pelo botão **Entrar no memorial** ou pela tecla Esc. O foco segue para o link de abertura da página; a camada e o texto respeitam `prefers-reduced-motion`.
- Após o hero e antes de `#registros`, a seção `.memorial-journey` traz **A estrada até aqui...** e resume a formação de Jack, Brian e John no FBI e o convite de Jack para os Hellsings.
- `era-extincao-presente/memorial-hellsings.css` contém o visual da dedicatória e da chamada narrativa. `era-extincao-presente/memorial-theme.js` controla a entrada e mantém a lógica de áudio que já existia.
- A música identificada pelo autor como *Nothing Else Matters*, na versão da Apocalyptica, está no caminho `video/theme-memorial.mp4`; `memorial.html` usa o arquivo dentro de `<audio hidden>`, sem mostrar o vídeo nem adicionar botões de áudio. A faixa tenta iniciar automaticamente e pausa durante a despedida de Brian.
- Alteração local, ainda não publicada no GitHub.

## Página final com John e Olivia — 6 de novembro de 2026

- O relato de John em `memorial.html` agora tem oito páginas. Depois da página **A bomba explodiu**, a página 08 exibe `img-hellsing/john-olivia-memorial.png`, a reconstrução visual de John abraçando Olivia em um momento afetuoso anterior à última fuga.
- A legenda esclarece que a imagem representa uma lembrança anterior; o abraço final ocorreu na passagem. O texto de despedida da página 07 foi preservado.
- `js/john-memorial-book.js` já calcula o total a partir das páginas existentes. `memorial.html` atualiza rótulos e barra para oito; `era-extincao-presente/memorial-hellsings.css` organiza a imagem em desktop e mobile.
- Alteração local, ainda não publicada no GitHub.

## Transição das fotografias para preto e branco no memorial — 6 de novembro de 2026

- As fotos principais de Brian, John e John com Olivia receberam `data-memorial-aging-photo`. Elas mantêm a cor ao entrar na tela e passam a preto e branco após uma transição de quatro segundos.
- `js/memorial-photo-aging.js` usa `IntersectionObserver` para começar o efeito quando cada imagem aparece; aplica um atraso ao retrato de John para preservar a sequência das duas falas antes de revelar seu cartão.
- A classe visual `memorial-aging-photo` e `is-monochrome` fica em `era-extincao-presente/memorial-hellsings.css`. A duração é removida quando o visitante prefere movimento reduzido.
- Alteração local, ainda não publicada no GitHub.

## Retrato exclusivo de Brian no memorial — 6 de novembro de 2026

- `img-hellsing/brian-memorial-portrait.png` é um retrato novo gerado com as fotos do presente como referência para manter a aparência de Brian. Ele aparece sozinho na sala de operações, diante de um mapa.
- A imagem substitui `brian-presente.png` somente na abertura do registro de Brian em `memorial.html`; a legenda a identifica como reconstrução visual. As outras páginas e galerias não foram alteradas.
- O retrato novo tem `data-memorial-aging-photo` e participa da transição de cor para preto e branco ao entrar na tela.
- Alteração local, ainda não publicada no GitHub.

## Retratos de Henry, Samuel e Olivia — 6 de novembro de 2026

- `img-winchester/henry-winchester.png`, `img-winchester/samuel-winchester.png` e `img-winchester/olivia-winchester.png` são retratos individuais gerados com referências visuais de John e Amélia; Olivia também usa a imagem existente de pai e filha como referência de aparência.
- Os três retratos estão nos cartões de filhos em `amelia-arquivo.html`, com texto alternativo e legenda **RECONSTRUÇÃO VISUAL**. Henry aparece aos 34 anos organizando rotas, Samuel aos 27 registrando relatos e Olivia aos cinco, em uma lembrança tranquila antes da última fuga.
- A aparência de Henry e Samuel segue provisória/revisável, sem ser adicionada como fato canônico. A imagem de Olivia não representa a cena final de sua morte.
- `era-extincao-presente/amelia-arquivo.css` estiliza os retratos em proporção vertical e mantém os cartões responsivos; a página atualiza a versão de cache para `v=6`.
- Alteração local, ainda não publicada no GitHub.

## Retrato da família Winchester — 6 de novembro de 2026

- `img-winchester/winchester-family-before-last-flight.jpg` reúne John, Amélia, Henry, Samuel e Olivia em um retrato horizontal. Foi gerado com as cinco imagens individuais como referências e convertido para JPEG otimizado.
- `john-presente.html` recebeu a seção responsiva **Cinco nomes. Uma família.** após o registro de John e Amélia. O texto alternativo e a legenda identificam o arquivo como reconstrução visual, sem data documental.
- `era-extincao-presente/john-presente.css` contém os estilos da nova seção; a referência da folha de estilos passou para `v=4` para renovar o cache.
- Alteração local, ainda não publicada no GitHub.

## Trilhas temáticas de Alice e Mark — 6 de novembro de 2026

- `alice-presente.html` toca `audio/theme-alice-presente.mp3`; `mark-presente.html` toca `audio/theme-mark-presente.mp3`. Ambos os elementos usam autoplay, loop, preload e ficam sem controles de interface.
- `js/personagem-theme.js` tenta iniciar a reprodução ao carregar e registra interação de ponteiro, toque ou teclado como fallback para navegadores que bloqueiam autoplay audível.
- Alteração local, ainda não publicada no GitHub.

## Continuidade da música do memorial — 6 de novembro de 2026

- A trilha já usada em `memorial.html` agora também está em `john-memorial.html`, `gabriel-memorial.html`, `brian-presente.html`, `john-presente.html` e `john-registros.html`, com reprodução em loop e sem controles.
- `era-extincao-presente/memorial-theme.js` salva e restaura o tempo atual usando `sessionStorage`, mantendo a pausa durante o vídeo da despedida de Brian e retomando a música nas outras páginas do memorial.
- As páginas exibem somente o áudio de `video/theme-memorial.mp4`; o vídeo não é mostrado. Alteração local, ainda não publicada no GitHub.

## Trilha temática de Naomi — 6 de novembro de 2026

- `naomi-presente.html` toca `audio/theme-naomi-presente.mp3` em loop, sem controles de interface.
- A página reutiliza `js/personagem-theme.js` para iniciar a reprodução ao carregar e tentar novamente após a primeira interação caso o navegador bloqueie o autoplay com som.
- Alteração local, ainda não publicada no GitHub.

## Ajuste do destaque da página de Naomi — 7 de novembro de 2026

- `era-extincao-presente/naomi-presente.css` limita a altura do destaque desktop à janela, remove o mínimo de 650px da imagem vertical e alinha o bloco de texto próximo ao topo. Isso evita que a proporção natural do retrato empurre o título para baixo.
- A regra mobile redefine o destaque para altura automática e preserva a disposição em coluna. `naomi-presente.html` usa a versão de cache `v=4` da folha de estilos.
- Alteração local, ainda não publicada no GitHub.

## Abertura experimental em vídeo de Naomi — 7 de novembro de 2026

- `naomi-presente.html` exibe `video/naomi.mp4` em um overlay modal silencioso antes do dossiê. O título HTML aparece por cima do clipe; a trilha de Naomi continua no elemento de áudio independente.
- `era-extincao-presente/naomi-opening.js` toca o clipe uma vez, permite pular com Esc, restaura o foco no fim, pula a abertura com movimento reduzido e fecha em erro ou após o limite de segurança. O botão visual de pular foi removido; o diálogo recebe o foco no início.
- `era-extincao-presente/naomi-presente.css` estiliza o overlay para desktop e celular; a abertura usa o clipe experimental atual e pode ser refinada após a avaliação visual do autor.
- O perfil também reserva dois quadros para vídeos posteriores: a cena de resgate usa `img-naomi-presente/resgate.png`; a cena dos irmãos usa `img-naomi-presente/naomi-bobby-lee.png`. Os blocos `naomi-scene` são responsivos e apresentam imagens-guia, texto revisável e indicação de vídeo em preparação; as trilhas continuam controladas somente pela música da página.

## Continuidade da trilha de Naomi entre páginas

- O áudio de `naomi-presente.html` e `naomi-registros.html` compartilha a chave `naomi-present-theme-position` em `sessionStorage`; o helper `js/personagem-theme.js` restaura a posição após carregar os metadados e grava em `timeupdate`/`pagehide`.
- O comportamento é opt-in via `data-theme-position-key`, então outras trilhas de personagens não passam a compartilhar a posição. As duas páginas mantêm autoplay/loop e não exibem controles.

## Abertura de Alice em CSS/JS

- `alice-presente.html` mostra `img-presente/personagens/alice-abertura-presente.png` como abertura de nove segundos, sem arquivo de vídeo. `era-extincao-presente/alice-opening.js` controla a camada, fecha ao fim ou com Esc, bloqueia a navegação atrás dela durante a sequência e respeita movimento reduzido.
- `era-extincao-presente/alice-presente.css` anima aproximação lenta, atmosferas de poeira/luz e entrada da frase/nome. A música original da Alice continua no elemento de áudio independente; não há controle visível nem som embutido.

## Efeito de vento após a intro global

- `intro.html` carrega a faixa `audio/efeito-sonoro-vento-intro.mp3`. Quando `audio/intro-ultron-reference.mp3` termina, `era-extincao-presente/extinction-intro.js` inicia o vento imediatamente.
- O evento `playing` do efeito revela **ENTRAR NO SITE** junto com o início do vento; clicar nele navega para a página inicial. Se o autoplay for bloqueado, uma interação geral tenta iniciar o efeito e o botão surge quando ele começa, sem um botão dedicado ao áudio.

## Tema sonoro da facção Dominus

- `faccao-dominus.html` carrega `audio/theme-dominus.mp3` em um elemento de áudio oculto, com autoplay e loop, sem controles visíveis.
- A reprodução usa `js/personagem-theme.js`, que tenta iniciar a faixa ao abrir a página e tenta novamente no primeiro toque, tecla ou clique se o navegador bloquear o autoplay.

## Dossiê presente de Jack — 7 de novembro de 2026

- `jack-presente.html` inclui os blocos `jack-operations` (indicadores e divisão por tipo de missão) e `jack-chronicle` (cronologia do Dia D ao presente). O novo estilo responsivo fica em `era-extincao-presente/jack-dossier.css`.
- `era-extincao-presente/personagem-presente.js` atualiza a apresentação de Jack para tratar do resgate antes dos bombardeios e da chegada ao bunker; referências ao FBI e à Interpol permanecem reservadas à história pré-Dia D.
- As contagens exibidas são propostas ficcionais revisáveis, com 121 operações, 113 objetivos concluídos e oito redirecionamentos. Os ~1.486 registros são entradas de evacuação, não uma contagem confirmada de indivíduos únicos.
- A cronologia informa que Brian Taylor morreu primeiro e John Bertolai Winchester depois, junto de Olivia, na explosão preparada para salvar o comboio. O objetivo atual é combater a Dominus e localizar a estufa governamental.

## Dossiê presente de Alice — 8 de novembro de 2026

- `alice-presente.html` inclui `alice-service-record` (estatísticas de atendimento) e `alice-chronicle` (linha do tempo do Dia D ao presente), além da imagem da ala médica em `img-bunker/enfermaria-bunker.png`.
- `era-extincao-presente/personagem-presente.js` atualiza introdução, cargo, narrativa e frase de Alice; `era-extincao-presente/alice-presente.css` estiliza o registro e a cronologia responsivos em verde-azulado, cobre e areia.
- O registro propõe 386 operações médicas coordenadas, 361 concluídas, 25 redirecionadas, ~4.680 atendimentos, ~3.100 vidas preservadas e 51 socorristas formados. As contagens são estimativas ficcionais para o período após o Dia D; atendimentos podem incluir retornos. Abates não são usados como medida do papel médico.
- O investimento do bunker é apresentado como estimativa narrativa de cerca de US$ 900 milhões. A página mantém o corredor médico da Bacia Branca como realizado e a estufa governamental como objetivo futuro.

## Dossiê presente de Mark — 8 de novembro de 2026

- `mark-presente.html` recebe `mark-operations` (contagens e divisão de tarefas) e `mark-operation-story` (relato narrativo da Travessia sem Faróis). O estilo responsivo usa a paleta laranja, areia e verde-acinzentada existente em `era-extincao-presente/mark-presente.css`.
- `era-extincao-presente/personagem-presente.js` atualiza a apresentação de Mark para focar no comando tático, na defesa do comboio e na família; a carreira na Marinha permanece anterior ao Dia D.
- O painel registra 132 operações, 123 objetivos concluídos, nove redirecionamentos, zero fracassos oficiais, ~1.950 pessoas retiradas de risco, ~1.450 infectados neutralizados e 29 combatentes hostis mortos. As contagens são propostas ficcionais revisáveis; operações individuais podem se sobrepor às registradas no comando de Jack.
- A página mantém Hanson e Salazar como contatos por experiência militar, sem estabelecer uma relação superior-subordinado entre Hanson e Mark.

## Publicação compacta no GitHub Pages — 9 de novembro de 2026

- `/.github/workflows/deploy-pages.yml` publica o site quando há mudanças em `main`, usando o fluxo oficial do GitHub Pages Actions.
- `scripts/build-pages.py` monta `_site/` a partir dos arquivos rastreados pelo Git, exclui somente material de desenvolvimento/documentação e converte PNGs para WebP de alta qualidade quando o resultado fica menor. As referências locais em HTML, CSS e JavaScript acompanham a extensão nova; imagens animadas, incompatíveis ou maiores permanecem PNG.
- A conversão acontece somente no artefato de publicação. As imagens originais do repositório não são substituídas. `_site/` fica ignorado pelo Git e o processo interrompe a publicação se o pacote superar 900 MiB, mantendo margem ante o limite de 1 GB do Pages.
- A configuração do Pages passa de publicação legada da raiz para GitHub Actions; a URL pública permanece a mesma.

## Nova abertura de Ariani — 10 de novembro de 2026

- `ariani-presente.html` usa `video/abertura-ariani-presente-v2.mp4` na abertura do perfil. A versão anterior permanece preservada no repositório, sem ser chamada pela página.
- O vídeo usa `object-fit: contain` em desktop e celular para não cortar a cena; as faixas laterais recebem o fundo escuro da identidade visual.
- A sequência mantém nome e frase marcante ocultos enquanto o vídeo toca. Ao final, revela o nome de Ariani e depois a frase; só então a página principal aparece. O fluxo também trata erro de mídia, bloqueio de autoplay e tempo limite.

## Arquivo íntimo de Britney — 10 de novembro de 2026

- `britney-presente.html` exibe `britney-bobby-lee-mapa.png` e `britney-bobby-lee-patrulha.png`, imagens geradas com referências específicas para Britney e Bobby Lee. A galeria pessoal continua separada.
- A carta para Mark foi ampliada em torno da gravidez, da saída da casa dele e da mudança de Britney para junto de Jully; evita tratar a distância como rompimento definitivo entre irmãos.
- O botão **Diário de campo** abre páginas completas para leitura sem interação, cobrindo o churrasco na mansão de Jack, o acolhimento de Jully, o casamento com Bobby, o nascimento do filho depois do Dia D e a mudança da câmera para ferramenta de memória.
- O diário lacrado é uma experiência separada. Três enigmas de resposta curta abrem fragmentos sobre Bobby, Jully e a câmera; as respostas ficam salvas em `localStorage` junto dos fragmentos BC-05 já existentes. Se o armazenamento estiver indisponível, os fragmentos resolvidos continuam abertos durante a visita atual.
- `era-extincao-presente/britney-presente.js` renderiza as páginas e enigmas, aceita variações de acentuação nas respostas e mantém os fragmentos compartilhados com os demais pontos de descoberta do projeto.

## Dossiê presente de Hellen — 13 de novembro de 2026

- `hellen-presente.html` agora abre com `video/abertura-hellen-presente.mp4`; o nome e a frase de Hellen aparecem no fim da cena antes da página principal.
- `audio/theme-hellen-presente.mp3` toca em loop sem controles visíveis. `js/personagem-theme.js` tenta iniciar a faixa e retoma a tentativa após interação se o navegador bloquear o autoplay.
- `era-extincao-presente/hellen-opening.css` mantém a cena inteira visível em tela larga e móvel, sem corte, com fundo ampliado desfocado. `hellen-opening.js` coordena reprodução, revelação, encerramento, falha de vídeo e preferência por movimento reduzido.
- O dossiê ganhou a trajetória CIA → Dia D → Hellsings, uma cronologia, a Operação Espelho na Dominus e quatro feitos preservados. Estatísticas de missões e resgates ficam qualitativas porque não há contagem oficial.
- A página também ganhou distorções breves em tom fumaça/latão e partículas de poeira em movimento lento, respeitando `prefers-reduced-motion`.
- A Operação Espelho é uma proposta narrativa revisável; não acrescenta contagens nem altera fatos previamente confirmados.

## Dossiê presente de Luke — 13 de novembro de 2026

- `luke-presente.html` agora reúne a trajetória de Luke desde o FBI até o presente: inteligência e tecnologia ao lado de Jack, rotas alternativas, desenvolvimento de armas e equipamentos, permanência no Bureau após a saída de Jack e convite posterior para os Hellsings.
- O bloco principal do perfil foi centralizado verticalmente para trazer o nome de Luke para cima e evitar que ele fique junto ao limite inferior da primeira tela.
- Na revisão móvel, o conteúdo do hero subiu mais; a seção “Inteligência em movimento” empilha título e texto até 1024px para impedir sobreposição em larguras intermediárias.
- A cronologia inclui a **Operação Resgate**, em que Jack recupera o filho sequestrado do governador. O núcleo da missão foi fornecido pelo autor; a contribuição detalhada de Luke por inteligência de rotas é apresentada como reconstrução revisável. O período exato da operação, os participantes e o local permanecem abertos.
- O perfil conecta a experiência profissional à fuga para o bunker e à sobrevivência depois do confinamento. Mantém a passagem secreta como conhecimento exclusivo de Jack e preserva a cronologia familiar confirmada: Luke e Imani já eram casados, e Asha e Nyla já tinham nascido antes do Dia D.
- `era-extincao-presente/luke-presente.css` dá estilo responsivo à nova linha do tempo. Os dados de missões e pessoas salvas permanecem sem totais inventados.
- `video/abertura-luke-presente.mp4` agora abre o perfil em tela cheia, com o vídeo inteiro visível em desktop e celular. Ao final, surgem a frase de Luke, seu nome e sua função antes da página aparecer. A reprodução do vídeo é silenciosa.
- `era-extincao-presente/luke-opening.css` e `luke-opening.js` controlam enquadramento, revelação e encerramento da abertura, com fallback para falha de mídia, Escape e preferência por movimento reduzido.
- `audio/theme-luke-presente.mp3` toca em loop ao entrar no perfil, sem controle visível, usando `js/personagem-theme.js` para tentar iniciar a reprodução e retomá-la após interação se o navegador bloquear autoplay.
- `era-extincao-presente/luke-presente.css` cria poeira e rajadas de areia em tons âmbar por toda a página; a camada não bloqueia cliques e respeita `prefers-reduced-motion`.

## Dossiê e abertura de Dimitri — 15 de novembro de 2026

- `dimitri-arquivo.html` monta a abertura cinematográfica e carrega a camada visual da página. `era-extincao-presente/dimitri-opening.css` e `dimitri-opening.js` controlam o vídeo `video/abertura-dimitri-presente.mp4`, a revelação da frase/nome/função, o encerramento e o estado de sessão. O vídeo fica mudo, centralizado em `contain`, e respeita movimento reduzido.
- `era-extincao-presente/dimitri-arquivo.css` e `dimitri-arquivo.js` criam partículas de poeira fria em canvas, linhas de varredura e breves falhas horizontais de sinal. A camada usa `pointer-events: none`; a taxa de partículas é limitada e a animação pausa quando a aba fica oculta.
- Com movimento reduzido, as partículas ficam estáticas e as animações de interferência são desativadas.
- A publicação foi feita em `main` no commit `1e4956f`, com os seis arquivos da página e da abertura de Dimitri, incluindo o vídeo.

## Atualização de 14 de novembro de 2026 — áudio e imagens do presente

- A galeria de Naomi passou a reunir 88 registros. Entraram 53 imagens inéditas otimizadas em JPEG; quatro duplicatas ou variações próximas ficaram separadas em `img-naomi-presente/Fotos/05_Duplicadas/` com suas correspondências documentadas.
- A capa de Naomi agora mostra o retrato de corpo inteiro com traje inspirado na Kitana. A imagem usa `object-fit: contain`, e o fundo desfocado usa o mesmo retrato.
- Bobby Lee ganhou a abertura `video/abertura-lee-presente.mp4`, seguida pela revelação de seu nome, e a música `audio/theme-lee-presente.mp3` em loop sem controles visíveis. `js/personagem-theme.js` tenta iniciar o autoplay e tenta novamente após interação quando necessário.
- O sobrenome Yagami na página e na abertura de Bobby agora recebe o mesmo contorno lilás e brilho do sobrenome de Naomi.
- Três imagens novas do casal foram adicionadas à galeria de Bobby, que agora tem quinze registros, e à seção de memórias compartilhadas em `britney-presente.html`. A grade responsiva usa três, duas ou uma coluna conforme a largura da tela.
- Os perfis de Luke e Hellen receberam as aberturas e efeitos registrados nesta atualização do projeto; Luke usa `video/abertura2-luke-presente.mp4` e `audio/theme2-luke-presente.mp3`, enquanto Hellen usa seu vídeo, tema musical e efeitos de poeira/interferência.
- As galerias de Jully e os efeitos de distorção das páginas individuais usam seus novos arquivos e referências de mídia. O áudio atualizado de Jully permanece em loop, sem controle visual.
- As imagens de Darius estão sob `img-faccoes/img-darius/`; o perfil visual usa essa nova localização.

## Interatividade narrativa — 3 de dezembro de 2026

| Página | Arquivos | Implementação |
| --- | --- | --- |
| `lana-presente.html` | `era-extincao-presente/lana-frequency-panel.js`, `era-extincao-presente/lana-presente.css` | Quatro canais interativos com trechos da história existente; clique, teclado, layout responsivo e movimento reduzido., `era-extincao-presente/lana-tuning-game.css`, `era-extincao-presente/lana-tuning-game.js` |
| `sally-fotos.html` | `era-extincao-presente/sally-photo-archive.css`, `era-extincao-presente/sally-memory-loop.js` | Sequência automática das sete fotos já cadastradas; controles de pausa, anterior e próximo; pausa durante a ampliação e retomada ao fechar. |
| `sally-presente.html` | `era-extincao-presente/sally-reconstruction-game.css`, `era-extincao-presente/sally-reconstruction-game.js` | Puzzle de ordem da Ocorrência Zero com três fatos já registrados; sem novos acontecimentos. |
| `jack-presente.html` | `era-extincao-presente/jack-evacuation.css`, `era-extincao-presente/jack-evacuation.js` | Minijogo opcional de evacuação em três etapas; contagem fictícia não altera os registros oficiais. |
| `mark-presente.html` | `era-extincao-presente/mark-rollcall.css`, `era-extincao-presente/mark-rollcall.js` | Minijogo opcional de busca e escolta em três etapas; contagem fictícia separada dos registros oficiais. |
| `alice-presente.html` | `era-extincao-presente/alice-triage.css`, `era-extincao-presente/alice-triage.js` | Simulação de três fichas fictícias, escolhas de encaminhamento, retorno, pontuação transitória e repetição. |

- A simulação de Alice é marcada no HTML como **não canônica**; não fornece diagnóstico nem procedimento médico e não altera os dados oficiais da personagem.
- Os controles usam botões nativos, foco visível e navegação por teclado; o CSS adapta o jogo ao celular e respeita `prefers-reduced-motion`.
- Registro de verificação da conversa: sintaxe do JavaScript e diff conferidos; revisão visual da Alice pendente. As mudanças recentes estão locais, sem publicação no GitHub.
- As propostas de minijogos para outros personagens permanecem ideias até uma implementação e revisão próprias.


## Minijogo de evacuação de Jack — 3 de dezembro de 2026

- jack-presente.html carrega jack-evacuation.css e jack-evacuation.js entre o balanço de operações e a cronologia.
- O exercício apresenta três briefings com escolhas de rota, feedback, contagem local de pessoas fictícias encaminhadas ao abrigo e opção para recomeçar.
- As situações e a pontuação são explicitamente não canônicas. Os números não entram no balanço de 121 operações nem alteram qualquer dado do perfil.
- A interface usa botões nativos, foco visível, navegação por teclado, grade responsiva e transições desativadas com prefers-reduced-motion.
- Revisão visual no navegador ainda pendente; mudança local, sem publicação.
## Minijogo de busca e escolta de Mark — 3 de dezembro de 2026

- mark-presente.html carrega mark-rollcall.css e mark-rollcall.js depois do relato da Travessia sem Faróis e antes do arquivo fotográfico.
- Três equipes fictícias passam por localização do chamado, escolha de rota confirmada e conferência dos nomes; o placar soma no máximo 24 pessoas fictícias no abrigo.
- O exercício é opcional, não canônico e independente do balanço de 132 operações e da estimativa de ~1.950 pessoas retiradas do risco.
- Os controles usam botões nativos, foco visível, navegação por teclado, grade responsiva e movimento reduzido.
- Revisão visual ainda pendente; mudança local, sem publicação.
## Minijogos de Lana e Sally — 4 de dezembro de 2026

| Página | Arquivos | Implementação |
| --- | --- | --- |
| lana-presente.html | era-extincao-presente/lana-tuning-game.css, lana-tuning-game.js | Sintonia de três sinais com escala fictícia, controle deslizante, medidor de pulso, feedback e repetição. |
| sally-presente.html | era-extincao-presente/sally-reconstruction-game.css, sally-reconstruction-game.js | Reordenação dos três fatos confirmados da Ocorrência Zero com controles de teclado e comparação ao final. |

- A escala da Lana é inventada para o exercício e não apresenta frequências reais; o minijogo não altera o painel narrativo.
- A sequência da Sally deriva do relato já existente no dossiê e não acrescenta acontecimentos.
- Os dois jogos são opcionais, têm foco visível, controles nativos e layouts responsivos; movimento reduzido desativa as transições.
- Revisão visual no navegador ainda pendente; minijogos sem alteração de lore ou estatísticas oficiais.

## Minijogo de mediação de Ariani — 4 de dezembro de 2026

- ariani-presente.html carrega ariani-mediation-game.css e ariani-mediation-game.js depois da mesa de mediação do perfil.
- Três etapas hipotéticas: comparar relatos antes de aceitar uma versão, negociar condições sem dividir o grupo e pausar para esclarecer pontos pendentes e preservar uma saída.
- O conteúdo deriva das capacidades confirmadas de Ariani. A proposta narrativa Frequência Morta não é usada; a simulação não estabelece missão, cronologia nem resultado canônico.
- Três decisões geram pontuação exclusiva do jogo. Os controles têm foco visível, navegação por teclado, feedback acessível e layout responsivo.
- Revisão visual ainda pendente; não altera estatísticas oficiais.

## Minijogo de leitura de imagens de Britney — 4 de dezembro de 2026

- britney-presente.html carrega britney-caption-game.css e britney-caption-game.js após as memórias compartilhadas com Bobby.
- Três registros existentes — mapa, retorno da patrulha e farmácia — oferecem alternativas para identificar a legenda sustentada por cada imagem.
- A pontuação pertence somente ao exercício. O jogo não desbloqueia o diário fragmentado nem modifica os enigmas existentes.
- Foco visível, navegação por teclado, feedback acessível, imagens com texto alternativo atualizado e layout responsivo.
- Nenhuma lore nova foi criada; revisão visual ainda pendente.

## Exercício de padrões de Jully — 4 de dezembro de 2026

- jully-presente.html carrega jully-pattern-game.css e jully-pattern-game.js antes das cenas preservadas.
- Três rodadas pedem que a pessoa compare uma referência visual com padrões de pulsos curtos, longos e pausas.
- Todos os padrões são fictícios; não representam frequências, códigos ou transmissões reais. A atividade não altera os três canais narrativos nem recorre à proposta revisável sobre o noivo de Jully.
- Controles nativos com suporte a teclado, foco visível, feedback acessível e layout responsivo; placar local limitado ao exercício.
- Nenhuma lore nova foi criada; revisão visual ainda pendente.

## Minijogo de revisão de arquivo de Hellen — 4 de dezembro de 2026

- hellen-presente.html carrega hellen-archive-game.css e hellen-archive-game.js depois da seção de habilidades, mantendo separado o painel de identidades.
- Três fichas fictícias pedem que o jogador escolha um trecho a ocultar: vínculo entre codinome e identidade, detalhe de deslocamento ou ligação a espaço privado.
- A pontuação é local ao exercício. Os dados são inventados e não acrescentam missão, evento ou estatística oficial.
- Botões nativos, foco de teclado, feedback com anúncio acessível, layout responsivo e movimento reduzido.
- Revisão visual no navegador ainda pendente.

## Minijogos individuais dos perfis de membros — 8 de dezembro de 2026

- Os 26 perfis que ainda não tinham jogo receberam desafios de três etapas; Lana e Sally preservam seus minijogos próprios.
- `js/member-profile-mini-games.js` guarda a configuração por página e monta o componente na área principal. `era-extincao-presente/member-profile-mini-games.css` fornece a apresentação responsiva e respeita movimento reduzido.
- `js/page-navigation.js` carrega o módulo compartilhado somente para as 26 rotas pendentes, sem repetir marcação nos arquivos HTML.
- Cenários e placares são locais. Conteúdos marcados como proposta continuam revisáveis e nenhum exercício adiciona lore ou aconselhamento técnico do mundo real.
- MINIJOGOS-MEMBROS.md registra os 28 perfis e o tema de cada jogo. Revisão visual no navegador ainda pendente.

## Minijogo de rede de Naomi — 4 de dezembro de 2026

- naomi-presente.html carrega naomi-network-game.css e naomi-network-game.js depois do terminal de sinais, sem substituir seus três canais.
- Três circuitos direcionais inventados pedem que a pessoa percorra nós conectados até o destino; caminhos interrompidos podem ser reiniciados.
- Nós, conexões e pontuação são fictícios e locais ao exercício. Não há frequência, coordenada, missão ou estatística real.
- Controles nativos, navegação por teclado, feedback acessível, layout responsivo e movimento reduzido.
- Revisão visual no navegador ainda pendente.

## Minijogo de revisão do plano de Luke — 4 de dezembro de 2026

- luke-presente.html carrega luke-plan-game.css e luke-plan-game.js depois das competências, sem alterar os canais de rádio e mapa.
- Três checklists inventados pedem que a pessoa identifique uma alternativa de retorno pendente, um teste de ferramenta ausente ou uma revisão necessária após informação nova.
- O jogo não reconstrói a Operação Resgate nem qualquer outra missão; pontuação local, sem alteração de lore ou dados do perfil.
- Controles nativos, foco de teclado, feedback acessível, layout responsivo e movimento reduzido.
- Revisão visual no navegador ainda pendente.

## Minijogo de confiança de Dimitri — 4 de dezembro de 2026

- dimitri-arquivo.html carrega dimitri-trust-game.css e dimitri-trust-game.js após as competências, mantendo o painel de família, Anya e KGB intacto.
- Três respostas em situações hipotéticas exploram escuta, apoio e respeito à autonomia adulta de Anya.
- As cenas são inventadas, a pontuação é local e a atividade não cria acontecimento, missão, função na KGB ou estatística.
- Controles nativos, foco de teclado, feedback acessível, layout responsivo e movimento reduzido.
- Revisão visual no navegador ainda pendente.

## Minijogo de carga de retorno de Joey — 7 de dezembro de 2026

- `joey-presente.html` carrega `era-extincao-presente/joey-recovery-game.css` e `joey-recovery-game.js` depois dos painéis, antes do arquivo visual.
- Três estoques simulados pedem dois itens por etapa, com limite de três espaços; as escolhas alteram somente a pontuação local.
- Cenários, necessidades e placar são fictícios. O jogo não cria missão ou estatística, não altera o dossiê e não transforma a função provisória de Joey em fato confirmado.
- Controles nativos, seleção por teclado, foco visível, feedback com anúncio acessível, layout responsivo e movimento reduzido.
- Revisão visual no navegador ainda pendente.

## Minijogo de recuperação de perfis dos membros — 7 de dezembro de 2026

- `membros-hellsings.html` carrega `era-extincao-presente/members-archive-game.css` e `js/members-archive-game.js`, em seção própria antes do diretório.
- Três pistas reproduzem dados visíveis das fichas para identificar Kelly Sullivan, Leona e Lana Whitmore; cada rodada oferece o link para o dossiê.
- O placar é local e não modifica a árvore de vínculos, a busca, os filtros ou os registros existentes. Nenhuma proposta de lore foi promovida a fato.
- Controles nativos, seleção por teclado, foco visível, feedback acessível, layout responsivo e movimento reduzido.
- Revisão visual no navegador ainda pendente.
