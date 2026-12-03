(() => {
  const game = document.querySelector('[data-jack-evacuation]');
  if (!game) return;

  const briefing = game.querySelector('[data-jack-briefing]');
  const run = game.querySelector('[data-jack-run]');
  const result = game.querySelector('[data-jack-result]');
  const startButton = game.querySelector('[data-jack-start]');
  const nextButton = game.querySelector('[data-jack-next]');
  const replayButton = game.querySelector('[data-jack-replay]');
  const stageLabel = game.querySelector('[data-jack-stage]');
  const scoreLabel = game.querySelector('[data-jack-score]');
  const caseTitle = game.querySelector('[data-jack-case-title]');
  const caseCopy = game.querySelector('[data-jack-case-copy]');
  const feedback = game.querySelector('[data-jack-feedback]');
  const resultTitle = game.querySelector('[data-jack-result-title]');
  const resultCopy = game.querySelector('[data-jack-result-copy]');
  const choices = [...game.querySelectorAll('[data-jack-choice]')];

  if (!briefing || !run || !result || !startButton || !nextButton || !replayButton || choices.length !== 3) return;

  const stages = [
    {
      title: 'O corredor confirmado',
      note: 'Nove pessoas aguardam no ponto de encontro. O rádio confirma o corredor norte livre; a ponte leste perdeu sinal e o acesso oeste consta como bloqueado.',
      answer: 'north',
      correctLabel: 'Corredor norte — confirmado',
      options: [
        { id: 'north', label: 'Corredor norte — confirmado', people: 9, response: 'O corredor confirmado leva as nove pessoas do briefing ao abrigo.' },
        { id: 'east', label: 'Ponte leste — sem sinal', people: 2, response: 'Com o sinal perdido, duas pessoas alcançam o abrigo antes de o comboio retornar ao ponto seguro.' },
        { id: 'west', label: 'Acesso oeste — bloqueado', people: 0, response: 'A passagem bloqueada impede o avanço; o grupo aguarda no ponto seguro.' }
      ]
    },
    {
      title: 'Todos no ponto de encontro',
      note: 'Sete pessoas aguardam em um local protegido. Uma família ainda está chegando; o informe confirma que o grupo pode esperar reunido antes de seguir.',
      answer: 'wait',
      correctLabel: 'Aguardar todos reunidos',
      options: [
        { id: 'advance', label: 'Avançar com quem chegou', people: 4, response: 'Parte do grupo alcança o abrigo, mas três pessoas permanecem no ponto de encontro.' },
        { id: 'wait', label: 'Aguardar todos reunidos', people: 7, response: 'O comboio segue junto e conduz as sete pessoas ao abrigo.' },
        { id: 'split', label: 'Separar o grupo', people: 2, response: 'Duas pessoas alcançam o abrigo; as demais aguardam o restabelecimento do contato.' }
      ]
    },
    {
      title: 'Uma rota revisada',
      note: 'Doze viajantes seguem no comboio. Um alerta cancela o caminho mais curto; o trajeto de retorno tem confirmação do abrigo, mas o atalho ainda não respondeu.',
      answer: 'return',
      correctLabel: 'Trajeto de retorno — confirmado',
      options: [
        { id: 'shortcut', label: 'Usar o atalho sem confirmação', people: 1, response: 'Só uma pessoa chega ao abrigo antes de o comboio recuar para recuperar o contato.' },
        { id: 'return', label: 'Seguir pelo retorno confirmado', people: 12, response: 'A rota atualizada mantém o comboio conectado e leva as doze pessoas ao abrigo.' },
        { id: 'cancelled', label: 'Manter o caminho cancelado', people: 0, response: 'O alerta interrompe o avanço; todos permanecem no ponto seguro enquanto a rota é revista.' }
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
    scoreLabel.textContent = peopleSheltered + ' / 28 NO ABRIGO';
    caseTitle.textContent = record.title;
    caseCopy.textContent = record.note;
    feedback.textContent = '';
    nextButton.hidden = true;
    nextButton.innerHTML = stage === stages.length - 1 ? 'VER RESULTADO <span aria-hidden="true">→</span>' : 'PRÓXIMA ETAPA <span aria-hidden="true">→</span>';

    choices.forEach((button, index) => {
      const option = record.options[index];
      button.textContent = option.label;
      button.dataset.jackChoice = option.id;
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
    resultTitle.textContent = peopleSheltered === 28 ? 'Ninguém ficou para trás.' : peopleSheltered >= 18 ? 'A maior parte chegou ao abrigo.' : 'A rota pediu outra revisão.';
    resultCopy.textContent = 'Nesta simulação, ' + peopleSheltered + ' de 28 pessoas fictícias chegaram ao abrigo. O resultado vale apenas para este exercício e não altera a história nem as estatísticas oficiais de Jack.';
    replayButton.focus();
  };

  choices.forEach((button) => button.addEventListener('click', () => {
    if (answered) return;
    answered = true;
    const record = stages[stage];
    const selected = record.options.find((option) => option.id === button.dataset.jackChoice);
    if (!selected) return;
    peopleSheltered += selected.people;

    choices.forEach((optionButton) => {
      optionButton.disabled = true;
      if (optionButton.dataset.jackChoice === record.answer) optionButton.classList.add('is-correct');
      else if (optionButton === button) optionButton.classList.add('is-incorrect');
    });

    scoreLabel.textContent = peopleSheltered + ' / 28 NO ABRIGO';
    const outcome = selected.response + ' ' + selected.people + (selected.people === 1 ? ' pessoa fictícia' : ' pessoas fictícias') + ' encaminhada' + (selected.people === 1 ? '' : 's') + ' nesta etapa.';
    feedback.textContent = selected.id === record.answer ? outcome : outcome + ' O briefing indicava: ' + record.correctLabel + '.';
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