(() => {
  const game = document.querySelector('[data-ariani-mediation-game]');
  if (!game) return;

  const briefing = game.querySelector('[data-ariani-mediation-briefing]');
  const run = game.querySelector('[data-ariani-mediation-run]');
  const result = game.querySelector('[data-ariani-mediation-result]');
  const startButton = game.querySelector('[data-ariani-mediation-start]');
  const nextButton = game.querySelector('[data-ariani-mediation-next]');
  const replayButton = game.querySelector('[data-ariani-mediation-replay]');
  const stageLabel = game.querySelector('[data-ariani-mediation-stage]');
  const scoreLabel = game.querySelector('[data-ariani-mediation-score]');
  const caseTitle = game.querySelector('[data-ariani-mediation-title]');
  const caseCopy = game.querySelector('[data-ariani-mediation-copy]');
  const feedback = game.querySelector('[data-ariani-mediation-feedback]');
  const resultTitle = game.querySelector('[data-ariani-mediation-result-title]');
  const resultCopy = game.querySelector('[data-ariani-mediation-result-copy]');
  const choices = [...game.querySelectorAll('[data-ariani-mediation-choice]')];

  if (!briefing || !run || !result || !startButton || !nextButton || !replayButton || choices.length !== 3) return;

  const rounds = [
    {
      title: 'Relatos incompatíveis',
      note: 'Duas fontes descrevem prazos diferentes para a mesma passagem. O documento disponível não confirma nenhuma das versões.',
      answer: 'compare',
      options: [
        { id: 'trust', label: 'Assinar a versão que parece mais detalhada.', response: 'Detalhe e confiança não confirmam, por si, uma informação.' },
        { id: 'compare', label: 'Comparar os relatos e buscar uma confirmação independente antes de decidir.', response: 'Cruzar versões e evidências esclarece o que ainda não foi confirmado.' },
        { id: 'reject', label: 'Encerrar a conversa e tratar os dois relatos como falsos.', response: 'Sem confirmação, ainda não há base para concluir que ambos mentiram.' }
      ]
    },
    {
      title: 'Uma proposta incompleta',
      note: 'Uma troca oferece recursos, mas exige que o grupo se divida e atravesse um ponto sem confirmação.',
      answer: 'renegotiate',
      options: [
        { id: 'accept', label: 'Aceitar a condição inteira para garantir os recursos.', response: 'O recurso não compensa colocar a segurança do grupo como condição.' },
        { id: 'walk', label: 'Recusar qualquer conversa, sem propor outra condição.', response: 'A pausa evita aceitar o risco, mas deixa de testar uma alternativa segura.' },
        { id: 'renegotiate', label: 'Separar o que pode ser negociado e pedir uma alternativa que mantenha todos juntos.', response: 'Negociar os termos preserva o grupo e mantém aberta uma saída.' }
      ]
    },
    {
      title: 'A conversa perde o ritmo',
      note: 'As pessoas falam ao mesmo tempo, um ponto do acordo ainda não foi lido e a rota de saída não está confirmada.',
      answer: 'pause',
      options: [
        { id: 'pause', label: 'Pausar, resumir o que foi confirmado e revisar o ponto pendente e a alternativa de saída.', response: 'A pausa organiza os fatos e mantém uma rota de segurança antes de qualquer acordo.' },
        { id: 'pressure', label: 'Aumentar a pressão para conseguir uma resposta imediata.', response: 'Pressa pode ampliar a tensão sem esclarecer o ponto pendente.' },
        { id: 'sign', label: 'Assinar a parte pronta e deixar o restante para depois.', response: 'Um acordo incompleto pode esconder justamente a condição ainda não esclarecida.' }
      ]
    }
  ];

  let round = 0;
  let alignedChoices = 0;
  let answered = false;

  const renderRound = () => {
    const record = rounds[round];
    answered = false;
    stageLabel.textContent = 'ETAPA ' + String(round + 1).padStart(2, '0') + ' // ' + String(rounds.length).padStart(2, '0');
    scoreLabel.textContent = 'ESCOLHAS ALINHADAS ' + alignedChoices + ' / ' + rounds.length;
    caseTitle.textContent = record.title;
    caseCopy.textContent = record.note;
    feedback.textContent = '';
    nextButton.hidden = true;
    nextButton.innerHTML = round === rounds.length - 1 ? 'VER RESULTADO <span aria-hidden="true">→</span>' : 'PRÓXIMO CENÁRIO <span aria-hidden="true">→</span>';

    choices.forEach((button, index) => {
      button.textContent = record.options[index].label;
      button.dataset.arianiMediationChoice = record.options[index].id;
      button.disabled = false;
      button.classList.remove('is-correct', 'is-incorrect');
    });
  };

  const begin = () => {
    round = 0;
    alignedChoices = 0;
    briefing.hidden = true;
    result.hidden = true;
    run.hidden = false;
    renderRound();
    choices[0].focus();
  };

  const showResult = () => {
    run.hidden = true;
    result.hidden = false;
    resultTitle.textContent = alignedChoices === rounds.length
      ? 'O acordo preservou suas bases.'
      : alignedChoices > 0
        ? 'A mesa continua aberta.'
        : 'Pausa também é uma decisão.';
    resultCopy.textContent = 'Você alinhou ' + alignedChoices + ' de ' + rounds.length + ' escolhas aos princípios deste exercício. Cenários e resultados são fictícios: não alteram a história de Ariani nem dados oficiais.';
    replayButton.focus();
  };

  choices.forEach((button) => button.addEventListener('click', () => {
    if (answered) return;
    const record = rounds[round];
    const selected = record.options.find((option) => option.id === button.dataset.arianiMediationChoice);
    if (!selected) return;

    answered = true;
    const correctOption = record.options.find((option) => option.id === record.answer);
    const isCorrect = selected.id === record.answer;
    if (isCorrect) alignedChoices += 1;

    choices.forEach((optionButton) => {
      optionButton.disabled = true;
      if (optionButton.dataset.arianiMediationChoice === record.answer) optionButton.classList.add('is-correct');
      else if (optionButton === button) optionButton.classList.add('is-incorrect');
    });

    scoreLabel.textContent = 'ESCOLHAS ALINHADAS ' + alignedChoices + ' / ' + rounds.length;
    feedback.textContent = selected.response + (isCorrect ? '' : ' Princípio do cenário: ' + correctOption.label);
    nextButton.hidden = false;
    nextButton.focus();
  }));

  startButton.addEventListener('click', begin);
  nextButton.addEventListener('click', () => {
    if (!answered) return;
    if (round < rounds.length - 1) {
      round += 1;
      renderRound();
      choices[0].focus();
    } else showResult();
  });
  replayButton.addEventListener('click', () => {
    result.hidden = true;
    run.hidden = true;
    briefing.hidden = false;
    startButton.focus();
  });
})();