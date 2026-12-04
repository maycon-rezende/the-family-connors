(() => {
  const game = document.querySelector('[data-jully-pattern-game]');
  if (!game) return;

  const briefing = game.querySelector('[data-jully-pattern-briefing]');
  const run = game.querySelector('[data-jully-pattern-run]');
  const result = game.querySelector('[data-jully-pattern-result]');
  const startButton = game.querySelector('[data-jully-pattern-start]');
  const nextButton = game.querySelector('[data-jully-pattern-next]');
  const replayButton = game.querySelector('[data-jully-pattern-replay]');
  const stageLabel = game.querySelector('[data-jully-pattern-stage]');
  const scoreLabel = game.querySelector('[data-jully-pattern-score]');
  const reference = game.querySelector('[data-jully-pattern-reference]');
  const feedback = game.querySelector('[data-jully-pattern-feedback]');
  const resultTitle = game.querySelector('[data-jully-pattern-result-title]');
  const resultCopy = game.querySelector('[data-jully-pattern-result-copy]');
  const choices = [...game.querySelectorAll('[data-jully-pattern-choice]')];

  if (!briefing || !run || !result || !startButton || !nextButton || !replayButton || !reference || choices.length !== 3) return;

  const rounds = [
    {
      reference: ['short', 'long', 'pause', 'short'],
      answer: 'b',
      choices: [
        { id: 'a', tokens: ['short', 'pause', 'long', 'short'] },
        { id: 'b', tokens: ['short', 'long', 'pause', 'short'] },
        { id: 'c', tokens: ['long', 'short', 'pause', 'short'] }
      ]
    },
    {
      reference: ['long', 'pause', 'short', 'short'],
      answer: 'c',
      choices: [
        { id: 'a', tokens: ['long', 'pause', 'short', 'long'] },
        { id: 'b', tokens: ['short', 'pause', 'long', 'short'] },
        { id: 'c', tokens: ['long', 'pause', 'short', 'short'] }
      ]
    },
    {
      reference: ['pause', 'short', 'long', 'long'],
      answer: 'a',
      choices: [
        { id: 'a', tokens: ['pause', 'short', 'long', 'long'] },
        { id: 'b', tokens: ['pause', 'long', 'short', 'long'] },
        { id: 'c', tokens: ['short', 'pause', 'long', 'long'] }
      ]
    }
  ];

  const tokenLabels = {
    short: 'pulso curto',
    long: 'pulso longo',
    pause: 'pausa'
  };
  let roundIndex = 0;
  let matchedSignals = 0;
  let answered = false;

  const describePattern = (tokens) => tokens.map((token) => tokenLabels[token]).join(', ');

  const drawPattern = (element, tokens) => {
    element.replaceChildren();
    tokens.forEach((token) => {
      const pulse = document.createElement('span');
      pulse.className = 'jully-pattern-game__pulse jully-pattern-game__pulse--' + token;
      pulse.setAttribute('aria-hidden', 'true');
      element.append(pulse);
    });
  };

  const renderRound = () => {
    const record = rounds[roundIndex];
    answered = false;
    stageLabel.textContent = 'ETAPA ' + String(roundIndex + 1).padStart(2, '0') + ' // ' + String(rounds.length).padStart(2, '0');
    scoreLabel.textContent = 'PADRÕES RECONHECIDOS ' + matchedSignals + ' / ' + rounds.length;
    drawPattern(reference, record.reference);
    reference.setAttribute('aria-label', 'Sequência de referência: ' + describePattern(record.reference) + '.');
    feedback.textContent = '';
    nextButton.hidden = true;
    nextButton.innerHTML = roundIndex === rounds.length - 1 ? 'ENCERRAR LEITURA <span aria-hidden="true">→</span>' : 'PRÓXIMA LEITURA <span aria-hidden="true">→</span>';

    choices.forEach((button, index) => {
      const option = record.choices[index];
      const visual = button.querySelector('[data-jully-pattern-candidate]');
      const optionIndex = button.querySelector('[data-jully-pattern-index]');
      if (!visual || !optionIndex) return;
      optionIndex.textContent = 'LEITURA ' + String.fromCharCode(65 + index);
      button.dataset.jullyPatternChoice = option.id;
      button.setAttribute('aria-label', 'Leitura ' + String.fromCharCode(65 + index) + ': ' + describePattern(option.tokens) + '.');
      drawPattern(visual, option.tokens);
      button.disabled = false;
      button.classList.remove('is-correct', 'is-incorrect');
    });
  };

  const begin = () => {
    roundIndex = 0;
    matchedSignals = 0;
    briefing.hidden = true;
    result.hidden = true;
    run.hidden = false;
    renderRound();
    choices[0].focus();
  };

  const showResult = () => {
    run.hidden = true;
    result.hidden = false;
    resultTitle.textContent = matchedSignals === rounds.length
      ? 'O padrão respondeu sem ruído.'
      : matchedSignals > 0
        ? 'Parte da leitura foi recuperada.'
        : 'O sinal pede outra tentativa.';
    resultCopy.textContent = 'Você identificou ' + matchedSignals + ' de ' + rounds.length + ' padrões deste exercício. Os pulsos são fictícios: não representam frequências, códigos ou transmissões reais e não acrescentam acontecimentos à história de Jully.';
    replayButton.focus();
  };

  choices.forEach((button) => button.addEventListener('click', () => {
    if (answered) return;
    const record = rounds[roundIndex];
    const selected = record.choices.find((option) => option.id === button.dataset.jullyPatternChoice);
    if (!selected) return;

    answered = true;
    const isCorrect = selected.id === record.answer;
    if (isCorrect) matchedSignals += 1;

    choices.forEach((optionButton) => {
      optionButton.disabled = true;
      if (optionButton.dataset.jullyPatternChoice === record.answer) optionButton.classList.add('is-correct');
      else if (optionButton === button) optionButton.classList.add('is-incorrect');
    });

    scoreLabel.textContent = 'PADRÕES RECONHECIDOS ' + matchedSignals + ' / ' + rounds.length;
    feedback.textContent = isCorrect
      ? 'Leitura coincidente. A ordem de pulsos corresponde à referência.'
      : 'Leitura divergente. A referência contém: ' + describePattern(record.reference) + '.';
    nextButton.hidden = false;
    nextButton.focus();
  }));

  startButton.addEventListener('click', begin);
  nextButton.addEventListener('click', () => {
    if (!answered) return;
    if (roundIndex < rounds.length - 1) {
      roundIndex += 1;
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