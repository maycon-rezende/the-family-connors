(() => {
  'use strict';

  const game = document.querySelector('[data-recovery-game]');
  if (!game) return;

  const scenarios = [
    {
      title: 'RESERVA DE ÁGUA // ESTOQUE A',
      brief: 'Um abrigo simulado precisa de água segura. Escolha dois itens em boas condições.',
      best: ['sealed-water', 'compact-filter'],
      review: 'Água lacrada e filtro compacto atendem à prioridade deste cenário.',
      items: [
        { id: 'sealed-water', name: 'Recipiente lacrado', detail: 'Íntegro e pronto para transporte.', spaces: 2 },
        { id: 'compact-filter', name: 'Filtro compacto', detail: 'Embalagem fechada; ocupa pouco espaço.', spaces: 1 },
        { id: 'sealed-ration', name: 'Ração embalada', detail: 'Conservada, mas não atende à necessidade indicada.', spaces: 1 },
        { id: 'open-bottle', name: 'Garrafa aberta', detail: 'Condição do conteúdo desconhecida.', spaces: 1 },
      ],
    },
    {
      title: 'VEDAÇÃO DE ABRIGO // ESTOQUE B',
      brief: 'A cobertura precisa ser reparada. Priorize materiais secos e próprios para vedação.',
      best: ['intact-tarp', 'repair-tape'],
      review: 'A lona íntegra e a fita de reparo resolvem a tarefa simulada com três espaços.',
      items: [
        { id: 'intact-tarp', name: 'Lona dobrada', detail: 'Seca, sem rasgos visíveis.', spaces: 2 },
        { id: 'repair-tape', name: 'Fita de reparo', detail: 'Rolo fechado para vedação temporária.', spaces: 1 },
        { id: 'water-container', name: 'Recipiente de água', detail: 'Útil em outra necessidade, não para esta cobertura.', spaces: 2 },
        { id: 'wet-cloth', name: 'Tecido encharcado', detail: 'Não oferece vedação neste cenário.', spaces: 1 },
      ],
    },
    {
      title: 'RETORNO COM POUCA LUZ // ESTOQUE C',
      brief: 'A rota simulada está escurecendo. Monte uma carga de iluminação que possa ser usada.',
      best: ['working-lantern', 'sealed-batteries'],
      review: 'A lanterna funcional e as pilhas lacradas formam a carga adequada para esta etapa.',
      items: [
        { id: 'working-lantern', name: 'Lanterna testada', detail: 'Acende e cabe no equipamento.', spaces: 2 },
        { id: 'sealed-batteries', name: 'Pilhas lacradas', detail: 'Compatíveis com a lanterna do cenário.', spaces: 1 },
        { id: 'signal-whistle', name: 'Apito de sinalização', detail: 'Pode sinalizar, mas não ilumina a rota.', spaces: 1 },
        { id: 'broken-headlamp', name: 'Luz de cabeça danificada', detail: 'O encaixe não funciona.', spaces: 2 },
      ],
    },
  ];

  const intro = game.querySelector('[data-recovery-intro]');
  const round = game.querySelector('[data-recovery-round]');
  const result = game.querySelector('[data-recovery-result]');
  const title = game.querySelector('[data-recovery-title]');
  const brief = game.querySelector('[data-recovery-brief]');
  const progress = game.querySelector('[data-recovery-progress]');
  const options = game.querySelector('[data-recovery-options]');
  const load = game.querySelector('[data-recovery-load]');
  const feedback = game.querySelector('[data-recovery-feedback]');
  const confirm = game.querySelector('[data-recovery-confirm]');
  const next = game.querySelector('[data-recovery-next]');
  const resultTitle = game.querySelector('[data-recovery-result-title]');
  const resultCopy = game.querySelector('[data-recovery-result-copy]');
  const scoreLabel = game.querySelector('[data-recovery-score]');
  let current = 0;
  let score = 0;
  let selected = [];

  const updateLoad = () => {
    const spaces = selected.reduce((total, item) => total + item.spaces, 0);
    load.textContent = `CARGA SELECIONADA // ${spaces} DE 3 ESPAÇOS · ${selected.length} DE 2 ITENS`;
    confirm.disabled = selected.length !== 2;
    options.querySelectorAll('button').forEach((button) => {
      const active = selected.some((item) => item.id === button.dataset.recoveryItem);
      button.classList.toggle('is-selected', active);
      button.setAttribute('aria-pressed', String(active));
    });
  };

  const renderScenario = () => {
    const scenario = scenarios[current];
    selected = [];
    progress.textContent = `ETAPA ${String(current + 1).padStart(2, '0')} / 03`;
    title.textContent = scenario.title;
    brief.textContent = scenario.brief;
    feedback.textContent = '';
    options.replaceChildren();
    scenario.items.forEach((item) => {
      const button = document.createElement('button');
      button.className = 'joey-recovery-game__card';
      button.type = 'button';
      button.dataset.recoveryItem = item.id;
      button.setAttribute('aria-pressed', 'false');

      const name = document.createElement('strong');
      name.textContent = item.name;
      const description = document.createElement('span');
      description.textContent = item.detail;
      const size = document.createElement('small');
      size.textContent = `${item.spaces} ${item.spaces === 1 ? 'ESPAÇO' : 'ESPAÇOS'}`;
      button.append(name, description, size);

      button.addEventListener('click', () => {
        const existing = selected.findIndex((choice) => choice.id === item.id);
        if (existing >= 0) {
          selected.splice(existing, 1);
          feedback.textContent = '';
        } else if (selected.length < 2) {
          const used = selected.reduce((total, choice) => total + choice.spaces, 0);
          if (used + item.spaces > 3) {
            feedback.textContent = 'Essa combinação ultrapassa os três espaços disponíveis. Remova um item e tente outra carga.';
            return;
          }
          selected.push(item);
          feedback.textContent = '';
        }
        updateLoad();
      });
      options.append(button);
    });

    load.textContent = 'CARGA SELECIONADA // 0 DE 3 ESPAÇOS · 0 DE 2 ITENS';
    confirm.hidden = false;
    confirm.disabled = true;
    next.hidden = true;
    round.hidden = false;
    title.focus();
  };

  game.querySelector('[data-recovery-start]').addEventListener('click', () => {
    intro.hidden = true;
    result.hidden = true;
    current = 0;
    score = 0;
    renderScenario();
  });

  confirm.addEventListener('click', () => {
    const scenario = scenarios[current];
    const hits = selected.filter((item) => scenario.best.includes(item.id)).length;
    score += hits;
    feedback.textContent = hits === 2
      ? `${scenario.review} Carga adequada nesta simulação.`
      : hits === 1
        ? `Uma escolha atende à prioridade. ${scenario.review}`
        : `Revise a necessidade descrita. ${scenario.review}`;
    options.querySelectorAll('button').forEach((button) => { button.disabled = true; });
    confirm.hidden = true;
    next.textContent = current === scenarios.length - 1 ? 'VER RESULTADO' : 'PRÓXIMA ETAPA';
    next.hidden = false;
    next.focus();
  });

  next.addEventListener('click', () => {
    if (current < scenarios.length - 1) {
      current += 1;
      renderScenario();
      return;
    }

    round.hidden = true;
    result.hidden = false;
    scoreLabel.textContent = `CARGA ADEQUADA // ${score} DE 6`;
    resultTitle.textContent = score === 6
      ? 'Boa leitura das prioridades.'
      : score >= 3
        ? 'Parte da carga foi bem escolhida.'
        : 'Há espaço para rever cada necessidade.';
    resultCopy.textContent = 'Este placar pertence apenas à simulação. Ele não representa uma missão, estatística ou avaliação oficial de Joey.';
    result.querySelector('[data-recovery-restart]').focus();
  });

  game.querySelector('[data-recovery-restart]').addEventListener('click', () => {
    result.hidden = true;
    intro.hidden = false;
    intro.querySelector('[data-recovery-start]').focus();
  });
})();
