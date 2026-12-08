(() => {
  'use strict';

  const q = (prompt, choices, answer) => ({ prompt, choices, answer });
  const game = (title, accent, proposal, rounds) => ({ title, accent, proposal, rounds });
  const profiles = {
    'hilary-caldwell-ashford.html': game('Acolher sem apagar escolhas', '#86c9a9', false, [
      q('Uma pessoa recém-chegada pede privacidade. Qual opção preserva sua escolha?', ['Oferecer um local reservado e perguntar como prefere continuar.', 'Chamar o grupo para decidir por ela.', 'Registrar detalhes num mural aberto.'], 0),
      q('Um detalhe do relato ainda não foi confirmado. Como registrá-lo?', ['Como fato certo.', 'Como informação pendente, com a fonte identificada.', 'Sem anotar a dúvida.'], 1),
      q('A pessoa quer chamar alguém de confiança. Qual resposta respeita sua autonomia?', ['Decidir por ela.', 'Compartilhar o relato com todos.', 'Perguntar quem deseja chamar e confirmar antes de envolver a pessoa.'], 2),
    ]),
    'nathalia-presente.html': game('Fragmentos de uma formação', '#d6a267', false, [
      q('Qual área Sophie estudava antes de o Dia D interromper sua formação?', ['Arquitetura.', 'Fisioterapia.', 'Comunicações de rádio.'], 1),
      q('Qual acontecimento interrompeu esse percurso?', ['A mudança de cidade.', 'A entrada para uma nova equipe.', 'O Dia D.'], 2),
      q('Qual propósito o perfil associa à escolha de Sophie?', ['Ajudar pessoas a recuperar movimento.', 'Conduzir comboios.', 'Manter registros de suprimentos.'], 0),
    ]),
    'leona-presente.html': game('Rota de retorno', '#e6c94e', true, [
      q('Antes de entrar num espaço desconhecido, o que ajuda a manter uma saída?', ['Escolher o caminho curto e ignorar o restante.', 'Identificar acessos, saída e pontos ainda não observados.', 'Separar-se do grupo para cobrir mais área.'], 1),
      q('A passagem prevista deixa de estar disponível. Qual decisão tomar?', ['Forçar a passagem.', 'Avançar sem avisar.', 'Parar, reavaliar e escolher uma alternativa de retorno.'], 2),
      q('O arquivo descreve Leona no Dia D como:', ['Uma criança tentando permanecer perto da família.', 'Uma soldado adulta liderando a equipe.', 'Uma agente dos Hellsings.'], 0),
    ]),
    'darius-bennett.html': game('Rede de relés', '#9cbbb2', true, [
      q('No diagrama fictício, a mensagem passa por um relé. Qual sequência chega ao destino?', ['Destino → origem → relé.', 'Origem → relé → destino.', 'Relé → destino → origem.'], 1),
      q('O envio terminou, mas não há confirmação do destino. Como marcar?', ['Recebido.', 'Apagado.', 'Enviado; confirmação pendente.'], 2),
      q('Uma rota simulada falha. Qual opção combina com a manutenção da rede?', ['Verificar a alternativa prevista e avisar a equipe.', 'Criar uma frequência pública.', 'Repetir sem identificar a origem.'], 0),
    ]),
    'micah-bennett.html': game('Registro de percurso', '#5d89ff', true, [
      q('O que deixa uma mensagem de percurso verificável?', ['A opinião de quem escreveu.', 'Origem, destino, horário e situação do envio.', 'Uma lista de nomes sem contexto.'], 1),
      q('Uma pessoa ainda não chegou ao ponto previsto. Como marcar o estado?', ['Desaparecida, sem confirmação.', 'Chegada concluída.', 'Pendente, aguardando confirmação.'], 2),
      q('Uma informação nova corrige o registro anterior. Como preservar a trilha?', ['Anotar correção, data e fonte, mantendo o registro antigo.', 'Apagar a página antiga.', 'Trocar o texto sem indicar a mudança.'], 0),
    ]),
    'imani-carver.html': game('Biblioteca de abrigo', '#65c2b2', true, [
      q('Uma família chega ao espaço de leitura. Como começar?', ['Entregar a mesma tarefa obrigatória a todos.', 'Oferecer opções e deixar que escolham.', 'Impedir que as crianças escolham livros.'], 1),
      q('O abrigo está barulhento. Qual ajuste pode ajudar?', ['Aumentar o volume.', 'Fechar o espaço sem explicar.', 'Oferecer um canto tranquilo e perguntar se serve.'], 2),
      q('A atividade termina. Qual anotação ajuda a planejar outra?', ['O que as pessoas escolheram e pediram para a próxima vez.', 'Uma avaliação permanente de cada participante.', 'Uma lista pública de quem não participou.'], 0),
    ]),
    'asha-carver.html': game('Plano com alternativa', '#c5dc58', true, [
      q('A ponte desenhada fica indisponível. O que fazer antes de avançar?', ['Seguir porque o mapa original indicava a ponte.', 'Rever a rota alternativa e atualizá-la com o grupo.', 'Esconder a mudança.'], 1),
      q('Uma ferramenta prevista não está disponível. Qual revisão faz sentido?', ['Manter a tarefa idêntica.', 'Atribuir a ferramenta a alguém que não a tem.', 'Rever a etapa e buscar uma alternativa compatível.'], 2),
      q('O plano já não atende às pessoas que estão nele. O que vem primeiro?', ['Pausar, ouvir e ajustar o plano.', 'Acelerar para cumprir o plano original.', 'Ignorar a mudança.'], 0),
    ]),
    'nyla-carver.html': game('Caderno de lembranças', '#e5b94f', true, [
      q('Um fragmento de história chega sem data. Como guardá-lo?', ['Escolher uma data provável como certa.', 'Preservar o relato e marcar a data como desconhecida.', 'Descartar o fragmento.'], 1),
      q('Duas pessoas lembram o lugar de formas diferentes. Como registrar?', ['Manter as duas versões e identificar as fontes.', 'Escolher a versão mais dramática.', 'Fundir as falas como se fossem iguais.'], 0),
      q('Um nome pode identificar alguém que prefere ficar fora do registro. Qual opção respeita isso?', ['Publicar o nome porque já foi anotado.', 'Compartilhar com todo o grupo.', 'Perguntar antes de incluir e limitar o acesso.'], 2),
    ]),
    'amelia-arquivo.html': game('Planta de evacuação', '#b7a47f', false, [
      q('Uma planta simulada mostra saídas e uma passagem desconhecida. Qual anotação é responsável?', ['Marcar a passagem desconhecida como verificada.', 'Listar as saídas registradas e deixar a passagem pendente.', 'Apagar a planta.'], 1),
      q('Uma rota fica bloqueada no esquema. Qual revisão ajuda?', ['Destacar uma alternativa e avisar quem usa o mapa.', 'Apagar a saída do registro.', 'Manter a rota como livre.'], 0),
      q('Uma mudança estrutural não foi avaliada no cenário. Como sinalizar o trecho?', ['Aprovado.', 'Liberado porque parece estável.', 'Aguardando avaliação; não marcar como liberado.'], 2),
    ]),
    'kelly-presente.html': game('Busca e retorno', '#c8a57a', false, [
      q('Uma busca simulada começa numa comunidade que conhece o terreno. Qual informação registrar primeiro?', ['Só o destino final.', 'Entrada, objetivo e caminho de retorno.', 'A rota mais longa sem explicação.'], 1),
      q('Uma referência no mapa não corresponde ao local encontrado. O que fazer?', ['Parar e rever a referência antes de continuar.', 'Seguir adiante para não atrasar.', 'Apagar o mapa.'], 0),
      q('Uma pessoa da equipe fica para trás. Qual prioridade mantém a busca coordenada?', ['Continuar sem avisar.', 'Dividir o grupo sem combinar reencontro.', 'Reagrupar e confirmar as posições antes de mudar o plano.'], 2),
    ]),
    'sutura-presente.html': game('Apoio em dupla', '#d28f82', true, [
      q('Uma pessoa pede ajuda sem especificar qual. Como começar?', ['Perguntar o que seria útil e explicar quem pode ajudar.', 'Assumir o controle sem conversar.', 'Prometer resolver tudo.'], 0),
      q('Um pedido ultrapassa o papel da equipe presente no cenário. Qual saída é melhor?', ['Fingir que está resolvido.', 'Acionar a pessoa responsável e manter a comunicação.', 'Encerrar sem orientar.'], 1),
      q('A pessoa aceita companhia até outro ponto de apoio. O que registrar?', ['Conclusões sobre sua vida pessoal.', 'Detalhes num mural público.', 'A transferência combinada e o consentimento dado.'], 2),
    ]),
    'lacre-presente.html': game('Inventário confiável', '#d6a267', true, [
      q('A lista diz dez caixas, mas a contagem mostra nove. Qual anotação é fiel?', ['Nove contadas e uma diferença pendente.', 'Dez confirmadas para combinar com a lista.', 'Apagar a primeira contagem.'], 0),
      q('Uma etiqueta está ilegível. Como evitar a troca de lotes?', ['Adivinhar o conteúdo.', 'Separar a caixa e marcar a identificação pendente.', 'Juntar ao lote vizinho.'], 1),
      q('Uma caixa muda de responsável. O que fecha a transferência?', ['A memória de quem entregou.', 'Uma nota sem data.', 'Registro de saída, recebimento e responsáveis.'], 2),
    ]),
    'afiador-presente.html': game('Estado da ferramenta', '#b8a07c', true, [
      q('A ficha não informa quando uma ferramenta foi revisada. Qual estado usar?', ['Pendente de inspeção.', 'Aprovada automaticamente.', 'Descartada sem nota.'], 0),
      q('Um teste simulado mostra que o item falha. Qual próximo passo?', ['Continuar usando.', 'Marcar fora de uso e registrar para revisão.', 'Apagar o resultado.'], 1),
      q('O item retorna ao estoque após avaliação. O que acompanhar?', ['Só quem o guardou.', 'Uma nota sem condição.', 'Identificação, estado e resultado da avaliação.'], 2),
    ]),
    'bastiao-presente.html': game('Corredor protegido', '#d17b52', true, [
      q('Um corredor de passagem está ocupado no cenário. O que prioriza o fluxo do grupo?', ['Reorganizar a passagem e comunicar por onde seguir.', 'Enviar todos por uma rota sem conferência.', 'Fechar sem indicar alternativa.'], 0),
      q('A equipe perdeu contato entre duas partes do trajeto. O que fazer?', ['Cada parte segue por conta própria.', 'Confirmar posições e restabelecer coordenação.', 'Esconder a perda de contato.'], 1),
      q('Uma instrução ficou ambígua. Qual resposta é melhor?', ['Interpretar sem confirmar.', 'Escolher a ordem mais rápida.', 'Pedir confirmação e repassar a orientação clara.'], 2),
    ]),
    'fio-presente.html': game('Sinal confirmado', '#d2ae5f', true, [
      q('Uma mensagem foi enviada, mas não há confirmação de recebimento. Como marcar?', ['Entregue e confirmada.', 'Enviada; confirmação pendente.', 'Cancelada sem nota.'], 1),
      q('O canal principal do exercício fica indisponível. Qual opção respeita o plano?', ['Usar a alternativa combinada e avisar a equipe.', 'Criar uma frequência pública.', 'Enviar dados pessoais a todos os canais.'], 0),
      q('Qual mensagem simulada é mais fácil de confirmar?', ['Relato longo sem origem.', 'Lista de nomes sem destino.', 'Nota curta com origem, destino e pedido de confirmação.'], 2),
    ]),
    'poco-presente.html': game('Reserva identificada', '#67b8b1', true, [
      q('Um recipiente está sem identificação. Como tratá-lo no inventário?', ['Marcar como não verificado e manter separado.', 'Juntá-lo ao lote identificado.', 'Registrar como pronto sem conferir.'], 0),
      q('Um lote foi coletado em mais de um ponto. Qual nota ajuda a rastreá-lo?', ['Só a quantidade total.', 'Ponto, horário e identificação do recipiente.', 'Uma estimativa sem fonte.'], 1),
      q('Dois lotes têm estados diferentes. O que fazer?', ['Apagar os rótulos antigos.', 'Misturá-los e usar uma única nota.', 'Manter identificações separadas e revisar antes da transferência.'], 2),
    ]),
    'viga-presente.html': game('Status de estrutura', '#e0b14f', true, [
      q('O painel fictício não tem avaliação registrada para este espaço. Qual etiqueta usar?', ['Pendente de avaliação.', 'Liberado por aparência.', 'Seguro para qualquer uso.'], 0),
      q('Uma atualização muda o estado de um setor no mapa. O que fazer?', ['Deixar o mapa antigo sem nota.', 'Atualizar o estado e comunicar a mudança.', 'Marcar como aberto até alguém reclamar.'], 1),
      q('Uma saída passa por setor ainda não liberado no cenário. Qual escolha mantém alternativa?', ['Entrar para verificar.', 'Apagar a saída do plano.', 'Usar a alternativa registrada e pedir avaliação do setor.'], 2),
    ]),
    'lastro-presente.html': game('Comboio em movimento', '#b66b63', true, [
      q('Uma rota de veículos termina num trecho fechado no mapa simulado. Qual decisão vem primeiro?', ['Rever a rota e comunicar uma alternativa.', 'Seguir até o bloqueio sem avisar.', 'Dividir o comboio em caminhos desconhecidos.'], 0),
      q('Um veículo para no cenário. Qual registro ajuda a coordenar a equipe?', ['Só o apelido de quem dirigia.', 'Local, situação relatada e pedido de apoio.', 'Marcar como recuperado.'], 1),
      q('O ponto de encontro do comboio mudou. Como manter a equipe alinhada?', ['Esperar que todos descubram.', 'Usar o ponto anterior.', 'Confirmar o novo ponto e receber confirmação do grupo.'], 2),
    ]),
    'norte-presente.html': game('Pontos de referência', '#8c9fc7', true, [
      q('No mapa abstrato, qual rota liga os marcos A, B e C na ordem indicada?', ['A → B → C.', 'B → A → C.', 'C → B → A.'], 0),
      q('O segundo marco não corresponde ao desenho. Qual próximo passo?', ['Acelerar para compensar.', 'Voltar ao último ponto confirmado e revisar.', 'Marcar o destino como alcançado.'], 1),
      q('Nenhum marco combina com o mapa. Como registrar a posição?', ['Escolher um nome ao acaso.', 'Apagar o trajeto.', 'Marcar como não confirmada e refazer a leitura.'], 2),
    ]),
    'corda-presente.html': game('Coordenação em altura', '#e18b53', true, [
      q('Falta uma etiqueta de inspeção no equipamento do cenário. O que fazer?', ['Pausar e pedir avaliação da pessoa responsável.', 'Usar e preencher a etiqueta depois.', 'Supor que outra equipe conferiu.'], 0),
      q('A comunicação entre duas partes da equipe falha. Qual resposta?', ['Continuar sem sinalizar.', 'Pausar até recuperar a coordenação prevista.', 'Trocar o plano sem avisar.'], 1),
      q('A rota muda depois de uma revisão. Como alinhar a equipe?', ['Manter a orientação antiga.', 'Escolher qualquer acesso.', 'Repassar a mudança e confirmar entendimento.'], 2),
    ]),
    'cronista-presente.html': game('Fonte e data', '#c5ad7a', true, [
      q('Dois relatos sobre o mesmo trajeto divergem. Como preservar o arquivo?', ['Guardar ambas as versões com as fontes.', 'Escolher uma e apagar a outra.', 'Fundir falas sem identificar quem contou.'], 0),
      q('Uma lembrança não traz data. O que escrever?', ['Uma data estimada como certa.', 'Data não identificada.', 'A data de outro registro.'], 1),
      q('Um relato contém informação pessoal que não precisa circular. Qual cópia arquivar para consulta geral?', ['A íntegra em mural aberto.', 'Uma cópia com o nome em destaque.', 'Um resumo sem o detalhe e com acesso controlado ao original.'], 2),
    ]),
    'caldeira-presente.html': game('Giro de provisões', '#cb7057', true, [
      q('Dois lotes têm datas diferentes no inventário fictício. Qual vai primeiro para a lista?', ['O lote sem data.', 'O lote identificado com a data mais próxima.', 'O último que chegou, sem conferir.'], 1),
      q('Um rótulo está ausente. Como manter a rastreabilidade?', ['Marcar o lote como pendente e separar sua identificação.', 'Adivinhar a data.', 'Copiar o rótulo do lote ao lado.'], 0),
      q('Uma caixa foi movida para outro estoque. Qual registro completa a mudança?', ['Apagar o lote antigo.', 'Atualizar só a contagem final.', 'Anotar origem, destino e data.'], 2),
    ]),
    'farol-presente.html': game('Prioridade de energia', '#f0b949', true, [
      q('O painel de energia fictício excedeu o limite de pontos. Qual ajuste preserva usos prioritários?', ['Desligar primeiro as funções essenciais.', 'Reduzir o item decorativo de menor prioridade e recalcular.', 'Ignorar o limite.'], 1),
      q('Um equipamento aparece sem estado de inspeção. Como marcá-lo?', ['Disponível por padrão.', 'Em uso até falhar.', 'Pendente; não presumir disponibilidade.'], 2),
      q('Duas solicitações disputam os últimos pontos. Qual critério usar?', ['A prioridade escrita no painel e a necessidade da equipe.', 'A ordem de quem pediu mais alto.', 'Escolher sem informar o grupo.'], 0),
    ]),
    'semente-presente.html': game('Arquivo de sementes', '#9cb17a', true, [
      q('Um lote perdeu a etiqueta. Qual anotação evita inventar sua identificação?', ['Escolher a variedade mais provável.', 'Marcar como desconhecida até confirmar.', 'Juntar ao primeiro recipiente.'], 1),
      q('Dois registros de plantio têm fontes diferentes. Como preservar o histórico?', ['Substituir o antigo sem rastro.', 'Apagar as fontes.', 'Guardar ambas as notas com suas datas.'], 2),
      q('O arquivo reserva parte de um lote para consulta futura. Qual escolha é clara?', ['Separar a reserva e identificá-la no inventário.', 'Misturar tudo e confiar na memória.', 'Marcar o lote inteiro como usado.'], 0),
    ]),
    'chave-presente.html': game('Acesso com saída', '#7fb3c1', true, [
      q('Um pedido de acesso não aparece na lista simulada. Qual resposta respeita o controle do abrigo?', ['Abrir sem registrar.', 'Confirmar autorização e indicar a rota permitida.', 'Tentar contornar a trava.'], 1),
      q('A passagem principal está bloqueada no mapa. O que manter no plano?', ['Um caminho alternativo autorizado e uma saída clara.', 'A mesma passagem sem nota.', 'Uma rota que ninguém conhece.'], 0),
      q('Um mecanismo apresenta estado desconhecido. Como registrá-lo?', ['Disponível.', 'Consertado.', 'Pendente de avaliação da pessoa responsável.'], 2),
    ]),
    'mastim-presente.html': game('Busca coordenada', '#d19b63', true, [
      q('Uma equipe simulada trabalha com um cão e seu condutor. Como reduzir confusão?', ['Manter a coordenação combinada com o condutor.', 'Várias pessoas chamam o cão ao mesmo tempo.', 'Entrar na área sem avisar.'], 0),
      q('Um setor já foi percorrido. O que registrar no mapa?', ['Apagar o setor.', 'Marcar como verificado e indicar a equipe.', 'Deixar sem estado.'], 1),
      q('O condutor pede uma pausa. Qual resposta respeita a dupla?', ['Continuar sem o cão.', 'Ignorar o pedido.', 'Pausar, combinar o próximo passo e retomar quando a equipe estiver pronta.'], 2),
    ]),
  };

  const filename = decodeURIComponent(location.pathname.split('/').pop() || '').toLowerCase();
  const profile = profiles[filename];
  const host = document.querySelector('main');
  if (!profile || !host) return;

  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = 'era-extincao-presente/member-profile-mini-games.css?v=1';
  document.head.append(stylesheet);

  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const section = make('section', 'member-profile-game');
  section.style.setProperty('--profile-game-accent', profile.accent);
  section.setAttribute('aria-labelledby', 'member-profile-game-title');
  const heading = make('header', 'member-profile-game__heading');
  heading.append(make('span', 'member-profile-game__kicker', profile.proposal ? 'EXERCÍCIO REVISÁVEL // CENÁRIOS HIPOTÉTICOS' : 'EXERCÍCIO DE PERFIL // CENÁRIOS HIPOTÉTICOS'));
  const h2 = make('h2', '', profile.title);
  h2.id = 'member-profile-game-title';
  heading.append(h2, make('p', '', 'Três desafios curtos inspirados nos temas desta página. A pontuação é local; o exercício não acrescenta acontecimentos ou dados ao dossiê.'));

  const consolePanel = make('div', 'member-profile-game__console');
  const intro = make('div', 'member-profile-game__intro');
  intro.append(make('h3', '', profile.title));
  intro.append(make('p', '', profile.proposal
    ? 'A função e os detalhes desta ficha continuam revisáveis. Este jogo é uma simulação, não uma confirmação de lore.'
    : 'Escolha uma resposta por desafio e confira o resultado antes de seguir.'));
  const start = make('button', 'member-profile-game__action', 'INICIAR EXERCÍCIO');
  start.type = 'button';
  intro.append(start);

  const roundPanel = make('div', 'member-profile-game__round');
  roundPanel.hidden = true;
  const meta = make('div', 'member-profile-game__meta');
  const progress = make('span', '', '');
  const mode = make('span', '', profile.proposal ? 'PROPOSTA // SIMULAÇÃO' : 'PONTUAÇÃO LOCAL');
  meta.append(progress, mode);
  const prompt = make('h3', '', '');
  prompt.tabIndex = -1;
  const options = make('div', 'member-profile-game__options');
  options.setAttribute('role', 'group');
  options.setAttribute('aria-label', 'Alternativas para o desafio');
  const feedback = make('p', 'member-profile-game__feedback', '');
  feedback.setAttribute('role', 'status');
  feedback.setAttribute('aria-live', 'polite');
  const controls = make('div', 'member-profile-game__controls');
  const confirm = make('button', 'member-profile-game__action', 'CONFIRMAR RESPOSTA');
  confirm.type = 'button';
  confirm.disabled = true;
  const next = make('button', 'member-profile-game__action', 'PRÓXIMO DESAFIO');
  next.type = 'button';
  next.hidden = true;
  controls.append(confirm, next);
  roundPanel.append(meta, prompt, options, feedback, controls);

  const result = make('div', 'member-profile-game__result');
  result.hidden = true;
  result.setAttribute('aria-live', 'polite');
  result.append(make('span', 'member-profile-game__kicker', 'EXERCÍCIO ENCERRADO // RESULTADO LOCAL'));
  const resultTitle = make('h3', '', '');
  const resultCopy = make('p', '', 'O placar pertence somente a esta atividade; não avalia o personagem nem altera o arquivo.');
  const score = make('strong', 'member-profile-game__score', '');
  const replay = make('button', 'member-profile-game__action', 'REFAZER EXERCÍCIO');
  replay.type = 'button';
  result.append(resultTitle, resultCopy, score, replay);
  consolePanel.append(intro, roundPanel, result);
  section.append(heading, consolePanel);
  host.append(section);

  let current = 0;
  let total = 0;
  let selected = -1;

  const renderRound = () => {
    const data = profile.rounds[current];
    selected = -1;
    progress.textContent = `DESAFIO ${String(current + 1).padStart(2, '0')} / 03`;
    prompt.textContent = data.prompt;
    feedback.textContent = '';
    confirm.disabled = true;
    confirm.hidden = false;
    next.hidden = true;
    options.replaceChildren();
    data.choices.forEach((choice, index) => {
      const button = make('button', 'member-profile-game__choice', choice);
      button.type = 'button';
      button.setAttribute('aria-pressed', 'false');
      button.addEventListener('click', () => {
        selected = selected === index ? -1 : index;
        options.querySelectorAll('button').forEach((option, optionIndex) => {
          const active = optionIndex === selected;
          option.classList.toggle('is-selected', active);
          option.setAttribute('aria-pressed', String(active));
        });
        confirm.disabled = selected < 0;
      });
      options.append(button);
    });
    roundPanel.hidden = false;
    prompt.focus();
  };

  start.addEventListener('click', () => {
    current = 0;
    total = 0;
    intro.hidden = true;
    result.hidden = true;
    renderRound();
  });
  confirm.addEventListener('click', () => {
    const data = profile.rounds[current];
    const correct = selected === data.answer;
    if (correct) total += 1;
    feedback.textContent = correct
      ? 'Resposta adequada à simulação.'
      : `A resposta esperada era: ${data.choices[data.answer]}.`;
    options.querySelectorAll('button').forEach((button) => { button.disabled = true; });
    confirm.hidden = true;
    next.textContent = current === profile.rounds.length - 1 ? 'VER RESULTADO' : 'PRÓXIMO DESAFIO';
    next.hidden = false;
    next.focus();
  });
  next.addEventListener('click', () => {
    if (current < profile.rounds.length - 1) {
      current += 1;
      renderRound();
      return;
    }
    roundPanel.hidden = true;
    result.hidden = false;
    score.textContent = `ACERTOS // ${total} DE 3`;
    resultTitle.textContent = total === 3 ? 'Desafios concluídos.' : total === 0 ? 'Tente outra leitura.' : 'Parte dos desafios concluída.';
    replay.focus();
  });
  replay.addEventListener('click', () => {
    result.hidden = true;
    intro.hidden = false;
    start.focus();
  });
})();
