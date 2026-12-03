(() => {
  const game = document.querySelector('[data-mark-rollcall]');
  if (!game) return;

  const briefing = game.querySelector('[data-mark-briefing]');
  const run = game.querySelector('[data-mark-run]');
  const result = game.querySelector('[data-mark-result]');
  const startButton = game.querySelector('[data-mark-start]');
  const nextButton = game.querySelector('[data-mark-next]');
  const replayButton = game.querySelector('[data-mark-replay]');
  const stageLabel = game.querySelector('[data-mark-stage]');
  const scoreLabel = game.querySelector('[data-mark-score]');
  const caseTitle = game.querySelector('[data-mark-case-title]');
  const caseCopy = game.querySelector('[data-mark-case-copy]');
  const feedback = game.querySelector('[data-mark-feedback]');
  const resultTitle = game.querySelector('[data-mark-result-title]');
  const resultCopy = game.querySelector('[data-mark-result-copy]');
  const choices = [...game.querySelectorAll('[data-mark-choice]')];

  if (!briefing || !run || !result || !startButton || !nextButton || !replayButton || choices.length !== 3) return;

  const stages = [
    {
      title: 'O ponto que respondeu',
      note: 'Equipe MC-01: oito pessoas aguardam. A chamada recebeu resposta no Ponto de Água; o Depósito está sem retorno e o Viaduto não consta no mapa atualizado.',
      answer: 'water',
      correctLabel: 'Ponto de Água — resposta confirmada',
      options: [
        { id: 'water', label: 'Ponto de Água — resposta confirmada', people: 8, response: 'A equipe encontra o grupo no ponto confirmado e conduz as oito pessoas ao abrigo.' },
        { id: 'depot', label: 'Depósito — sem retorno', people: 2, response: 'A equipe encontra duas pessoas no trajeto e as leva ao abrigo; o restante do chamado precisa ser localizado.' },
        { id: 'viaduct', label: 'Viaduto — fora do mapa', people: 0, response: 'O local não aparece no mapa atualizado; a equipe retorna ao ponto de encontro para revisar o chamado.' }
      ]
    },
    {
      title: 'Escolta com rota confirmada',
      note: 'Equipe MC-02: sete pessoas foram localizadas. O rádio confirma a Rota da Oficina até o abrigo; o Caminho do Canal perdeu contato e o Corredor Norte está bloqueado.',
      answer: 'workshop',
      correctLabel: 'Rota da Oficina — confirmada',
      options: [
        { id: 'canal', label: 'Caminho do Canal — sem contato', people: 1, response: 'Uma pessoa alcança o abrigo antes de a equipe retornar ao ponto de encontro.' },
        { id: 'workshop', label: 'Rota da Oficina — confirmada', people: 7, response: 'A confirmação mantém a equipe conectada e as sete pessoas chegam ao abrigo.' },
        { id: 'north', label: 'Corredor Norte — bloqueado', people: 0, response: 'O bloqueio interrompe a passagem; o grupo permanece reunido enquanto a rota é revista.' }
      ]
    },
    {
      title: 'A última resposta',
      note: 'Equipe MC-03: nove pessoas estão no ponto protegido. Oito nomes responderam à chamada; o informe diz que há tempo para confirmar o nome que falta antes de partir.',
      answer: 'recount',
      correctLabel: 'Conferir novamente a chamada',
      options: [
        { id: 'leave', label: 'Partir com os oito confirmados', people: 8, response: 'Oito pessoas chegam ao abrigo; a equipe retorna depois para procurar o nome que faltou.' },
        { id: 'recount', label: 'Conferir novamente a chamada', people: 9, response: 'A equipe confirma o último nome e conduz as nove pessoas juntas ao abrigo.' },
        { id: 'divide', label: 'Dividir a equipe e seguir', people: 3, response: 'Três pessoas chegam ao abrigo; as demais aguardam um novo contato no ponto protegido.' }
      ]
    }
  ];

  let stage = 0;
  let peopleSheltered = 0;
  let answered = false;

  const renderStage = () => {
    const record = stages[stage];
    answered = false;
    stageLabel.textContent = 'ETAPA ' + String(stage + 1).padStart(2, '0') + ' // ' + String(stages.length).padStart(2, '0');
    scoreLabel.textContent = peopleSheltered + ' / 24 NO ABRIGO';
    caseTitle.textContent = record.title;
    caseCopy.textContent = record.note;
    feedback.textContent = '';
    nextButton.hidden = true;
    nextButton.innerHTML = stage === stages.length - 1 ? 'VER RESULTADO <span aria-hidden="true">→</span>' : 'PRÓXIMA ETAPA <span aria-hidden="true">→</span>';

    choices.forEach((button, index) => {
      const option = record.options[index];
      button.textContent = option.label;
      button.dataset.markChoice = option.id;
      button.disabled = false;
      button.classList.remove('is-correct', 'is-incorrect');
    });
  };

  const begin = () => {
    stage = 0;
    peopleSheltered = 0;
    briefing.hidden = true;
    result.hidden = true;
    run.hidden = false;
    renderStage();
    choices[0].focus();
  };

  const showResult = () => {
    run.hidden = true;
    result.hidden = false;
    resultTitle.textContent = peopleSheltered === 24 ? 'Todos chegaram ao abrigo.' : peopleSheltered >= 16 ? 'A maioria das equipes chegou.' : 'A chamada pede outra revisão.';
    resultCopy.textContent = 'Nesta simulação, ' + peopleSheltered + ' de 24 pessoas fictícias chegaram ao abrigo. A pontuação pertence apenas ao exercício e não altera a história nem as estatísticas oficiais de Mark.';
    replayButton.focus();
  };

  choices.forEach((button) => button.addEventListener('click', () => {
    if (answered) return;
    answered = true;
    const record = stages[stage];
    const selected = record.options.find((option) => option.id === button.dataset.markChoice);
    if (!selected) return;
    peopleSheltered += selected.people;

    choices.forEach((optionButton) => {
      optionButton.disabled = true;
      if (optionButton.dataset.markChoice === record.answer) optionButton.classList.add('is-correct');
      else if (optionButton === button) optionButton.classList.add('is-incorrect');
    });

    scoreLabel.textContent = peopleSheltered + ' / 24 NO ABRIGO';
    const outcome = selected.response + ' ' + selected.people + (selected.people === 1 ? ' pessoa fictícia' : ' pessoas fictícias') + ' encaminhada' + (selected.people === 1 ? '' : 's') + ' nesta etapa.';
    feedback.textContent = selected.id === record.answer ? outcome : outcome + ' A chamada indicava: ' + record.correctLabel + '.';
    nextButton.hidden = false;
    nextButton.focus();
  }));

  startButton.addEventListener('click', begin);
  nextButton.addEventListener('click', () => {
    if (!answered) return;
    if (stage < stages.length - 1) {
      stage += 1;
      renderStage();
      choices[0].focus();
    } else showResult();
  });
  replayButton.addEventListener('click', () => {
    result.hidden = true;
    briefing.hidden = false;
    startButton.focus();
  });
})();