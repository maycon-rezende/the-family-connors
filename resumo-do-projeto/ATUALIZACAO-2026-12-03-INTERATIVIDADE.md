# Atualização de 3 de dezembro de 2026 — continuidade de A Era da Extinção

## Contexto preservado

O `README.md`, `UNIVERSO-E-LORE.md` e `LORE-PRESENTE.md` continuam sendo as referências do projeto. A conversa recuperada avançou as interações das páginas individuais sem acrescentar fatos ao cânone.

- O usuário quer experiências curtas, opcionais e próprias para cada personagem, acessíveis em celular e por teclado.
- Uma simulação não canônica não altera estatísticas oficiais, biografias nem acontecimentos da história.
- O contexto já registrado confirma John como morto e suas imagens de presente como anteriores à morte; decisões de lore ainda abertas permanecem sujeitas à revisão do autor.

## Estado das páginas

### Lana — painel de frequências

`lana-presente.html` usa `era-extincao-presente/lana-frequency-panel.js` e `lana-presente.css`. O painel oferece quatro canais — Bristol, Rede morta, Repetidor e Comboio — para revelar trechos da história já estabelecida. A conversa registrou suporte a clique, teclado, celular e movimento reduzido. Nenhum minijogo separado foi feito para Lana.

### Sally — sequência de fotos

`sally-fotos.html` usa `era-extincao-presente/sally-memory-loop.js` e `sally-photo-archive.css`. A página alterna os sete registros existentes e oferece pausa, anterior, próximo e ampliação. A sequência pausa durante a ampliação e retoma quando a foto é fechada.

### Alice — minijogo de triagem

`alice-presente.html` contém **Um plantão de cada vez**, com três fichas fictícias e escolhas de encaminhamento. O exercício mostra retorno e uma pontuação transitória; as situações não fornecem instruções médicas, não alteram o prontuário nem as estatísticas oficiais de Alice e são explicitamente identificadas como não canônicas.

## Jack — minijogo de evacuação

A página jack-presente.html agora tem **A saída começa no rádio**, uma simulação curta com três briefings. A pessoa escolhe entre rotas e decisões de comboio; o jogo apresenta feedback em cada etapa e soma quantas pessoas fictícias chegam ao abrigo (máximo de 28).

Arquivos: jack-presente.html, era-extincao-presente/jack-evacuation.css e era-extincao-presente/jack-evacuation.js. O jogo é opcional, funciona com botões e teclado, reorganiza as opções no celular, mostra foco e respeita movimento reduzido. Rotas, pessoas e resultados são ficcionais; não alteram o cânone, a cronologia nem as estatísticas oficiais do Jack.

## Mark — minijogo de busca e escolta

A página mark-presente.html agora tem **A chamada segue aberta**, uma simulação de três etapas: localizar um chamado confirmado, conduzir o grupo por uma rota verificada e conferir os nomes antes da saída. O exercício soma até 24 pessoas fictícias encaminhadas ao abrigo.

Arquivos: mark-presente.html, era-extincao-presente/mark-rollcall.css e era-extincao-presente/mark-rollcall.js. O minijogo é opcional, funciona com botões e teclado, adapta-se ao celular e respeita movimento reduzido. Locais, equipes, rotas e contagens são ficcionais; a simulação não altera o cânone nem as estatísticas oficiais de Mark.

## Ideias discutidas, ainda não implementadas

- Lana: sintonizar frequências — possibilidade distinta do painel narrativo já existente.
- Sally: reconstruir a sequência de uma ocorrência.

Esses conceitos permanecem ideias e não definem acontecimentos da história.

## Revisão pendente e próximos passos

- A conversa anterior registrou conferência da sequência de Sally; a captura de tela falhou por timeout.
- A conversa anterior informou revisão de sintaxe e diff para o JavaScript da Alice; ainda falta conferência visual no navegador.
- Os minijogos do Jack e do Mark estão integrados; a revisão visual das páginas deles e da Alice permanece pendente.
- As alterações continuam locais e não foram publicadas no GitHub.
- Próximo passo: revisar Alice, Jack e Mark em uma prévia local; depois atualizar RETOMADA-2026-12-03.md com o resultado e decidir com o autor se o próximo minijogo será de Lana ou Sally.
- Nenhuma lore nova foi estabelecida.