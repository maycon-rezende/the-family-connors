(() => {
  const game = document.querySelector('[data-alice-triage]');
  if (!game) return;

  const briefing = game.querySelector('[data-alice-briefing]');
  const run = game.querySelector('[data-alice-run]');
  const result = game.querySelector('[data-alice-result]');
  const startButton = game.querySelector('[data-alice-start]');
  const nextButton = game.querySelector('[data-alice-next]');
  const replayButton = game.querySelector('[data-alice-replay]');
  const roundCount = game.querySelector('[data-alice-round-count]');
  const runStatus = game.querySelector('[data-alice-run-status]');
  const caseTitle = game.querySelector('[data-alice-case-title]');
  const caseCopy = game.querySelector('[data-alice-case-copy]');
  const feedback = game.querySelector('[data-alice-feedback]');
  const resultTitle = game.querySelector('[data-alice-result-title]');
  const resultCopy = game.querySelector('[data-alice-result-copy]');
  const choices = [...game.querySelectorAll('[data-alice-choice]')];
  if (!briefing || !run || !result || !startButton || !nextButton || !replayButton || choices.length !== 3) return;

  const cases = [
    {
      title: 'Antes de seguir com o comboio',
      note: 'A ficha pede avaliação prioritária antes de a pessoa seguir com o grupo.',
      answer: 'assessment',
      correctLabel: 'avaliação prioritária',
      feedback: 'Encaminhamento alinhado à indicação registrada. A equipe pode seguir para a próxima ficha.'
    },
    {
      title: 'Uma espera protegida',
      note: 'A equipe já registrou a pessoa como estável e orientou que aguarde sob observação protegida.',
      answer: 'observation',
      correctLabel: 'observação protegida',
      feedback: 'A indicação foi respeitada. A pessoa permanece acompanhada enquanto o transporte é organizado.'
    },
    {
      title: 'A caminho do abrigo',
      note: 'A equipe de busca confirmou que a pessoa pode seguir acompanhada até o abrigo.',
      answer: 'evacuation',
      correctLabel: 'evacuação acompanhada',
      feedback: 'A rota de cuidado foi mantida. A equipe continua junto durante o deslocamento.'
    }
  ];

  const options = [
    { id: 'assessment', label: 'Avaliação prioritária' },
    { id: 'observation', label: 'Observação protegida' },
    { id: 'evacuation', label: 'Evacuação acompanhada' }
  ];

  let round = 0;
  let score = 0;
  let answered = false;

  const renderCase = () => {
    const record = cases[round];
    answered = false;
    roundCount.textContent = `FICHA ${String(round + 1).padStart(2, '0')} // ${String(cases.length).padStart(2, '0')}`;
    runStatus.textContent = 'SIMULAÇÃO ATIVA';
    caseTitle.textContent = record.title;
    caseCopy.textContent = record.note;
    feedback.textContent = '';
    nextButton.hidden = true;
    nextButton.innerHTML = round === cases.length - 1 ? 'VER RESULTADO <span aria-hidden="true">→</span>' : 'PRÓXIMA FICHA <span aria-hidden="true">→</span>';
    choices.forEach((button, index) => {
      button.textContent = options[index].label;
      button.dataset.aliceChoice = options[index].id;
      button.disabled = false;
      button.classList.remove('is-correct', 'is-incorrect');
    });
  };

  const begin = () => {
    round = 0;
    score = 0;
    briefing.hidden = true;
    result.hidden = true;
    run.hidden = false;
    renderCase();
    choices[0].focus();
  };

  const showResult = () => {
    run.hidden = true;
    result.hidden = false;
    resultTitle.textContent = score === cases.length ? 'Plantão organizado.' : score > 0 ? 'Prioridades revistas.' : 'Simulação encerrada.';
    resultCopy.textContent = `Você encaminhou ${score} de ${cases.length} fichas conforme as indicações desta simulação. O resultado é apenas do exercício e não altera o prontuário nem as estatísticas oficiais de Alice.`;
    replayButton.focus();
  };

  choices.forEach((button) => button.addEventListener('click', () => {
    if (answered) return;
    answered = true;
    const record = cases[round];
    const selected = button.dataset.aliceChoice;
    const correct = selected === record.answer;
    if (correct) score += 1;

    choices.forEach((option) => {
      option.disabled = true;
      if (option.dataset.aliceChoice === record.answer) option.classList.add('is-correct');
      else if (option === button) option.classList.add('is-incorrect');
    });

    feedback.textContent = correct ? record.feedback : `A ficha indicava ${record.correctLabel}. Reveja o registro e continue a simulação.`;
    nextButton.hidden = false;
    nextButton.focus();
  }));

  startButton.addEventListener('click', begin);
  nextButton.addEventListener('click', () => {
    if (!answered) return;
    if (round < cases.length - 1) {
      round += 1;
      renderCase();
      choices[0].focus();
    } else showResult();
  });
  replayButton.addEventListener('click', () => {
    result.hidden = true;
    briefing.hidden = false;
    startButton.focus();
  });
})();
