(() => {
  const game = document.querySelector('[data-britney-caption-game]');
  if (!game) return;

  const briefing = game.querySelector('[data-britney-caption-briefing]');
  const run = game.querySelector('[data-britney-caption-run]');
  const result = game.querySelector('[data-britney-caption-result]');
  const startButton = game.querySelector('[data-britney-caption-start]');
  const nextButton = game.querySelector('[data-britney-caption-next]');
  const replayButton = game.querySelector('[data-britney-caption-replay]');
  const stageLabel = game.querySelector('[data-britney-caption-stage]');
  const scoreLabel = game.querySelector('[data-britney-caption-score]');
  const image = game.querySelector('[data-britney-caption-image]');
  const frameLabel = game.querySelector('[data-britney-caption-frame-label]');
  const question = game.querySelector('[data-britney-caption-question]');
  const feedback = game.querySelector('[data-britney-caption-feedback]');
  const resultTitle = game.querySelector('[data-britney-caption-result-title]');
  const resultCopy = game.querySelector('[data-britney-caption-result-copy]');
  const choices = [...game.querySelectorAll('[data-britney-caption-choice]')];

  if (!briefing || !run || !result || !startButton || !nextButton || !replayButton || !image || choices.length !== 3) return;

  const records = [
    {
      src: 'img-presente/personagens/britney-bobby-lee-mapa.png',
      alt: 'Britney e Bobby Lee estudam um mapa juntos no acampamento.',
      label: 'REGISTRO 01 // ROTA COMPARTILHADA',
      answer: 'map',
      options: [
        { id: 'north', label: 'A imagem mostra a equipe escolhendo o corredor norte para a próxima saída.', response: 'O arquivo não identifica uma rota específica nem uma próxima saída.' },
        { id: 'map', label: 'Antes de confiar numa rota, eles conferiam o mapa juntos — cada um procurando o que o outro talvez não visse.', response: 'A legenda mantém o que o registro descreve: os dois examinam o mapa em conjunto.' },
        { id: 'meeting', label: 'A foto comprova o dia em que os dois se conheceram.', response: 'A imagem não informa quando eles se conheceram.' }
      ]
    },
    {
      src: 'img-presente/personagens/britney-bobby-lee-patrulha.png',
      alt: 'Bobby Lee oferece água a Britney depois de uma patrulha, enquanto ela observa o perímetro.',
      label: 'REGISTRO 02 // DEPOIS DA PATRULHA',
      answer: 'water',
      options: [
        { id: 'water', label: 'Ele ofereceu água e ficou ao lado enquanto ela examinava o horizonte.', response: 'A legenda descreve o gesto e a atenção de Britney ao horizonte.' },
        { id: 'clear', label: 'A ronda terminou e o perímetro foi confirmado como seguro.', response: 'O registro não confirma o estado do perímetro.' },
        { id: 'shift', label: 'Britney deixou o posto para encerrar o turno.', response: 'A imagem não mostra uma troca de turno.' }
      ]
    },
    {
      src: 'img-hellsing/bobby&brit1.png',
      alt: 'Bobby Lee observa a entrada de uma farmácia abandonada enquanto Britney confere um pacote médico.',
      label: 'REGISTRO 03 // FARMÁCIA ABANDONADA',
      answer: 'entry',
      options: [
        { id: 'clinic', label: 'A farmácia foi reaberta como posto médico do comboio.', response: 'O registro não informa uma mudança de função para o local.' },
        { id: 'treatment', label: 'Britney usa o pacote médico para atender uma pessoa ferida.', response: 'A imagem mostra a conferência do material, sem registrar um atendimento.' },
        { id: 'entry', label: 'Ele manteve a entrada sob observação enquanto ela verificava o material.', response: 'A legenda fica no que o registro mostra: vigilância da entrada e conferência do pacote.' }
      ]
    }
  ];

  let recordIndex = 0;
  let faithfulCaptions = 0;
  let answered = false;

  const renderRecord = () => {
    const record = records[recordIndex];
    answered = false;
    stageLabel.textContent = 'REGISTRO ' + String(recordIndex + 1).padStart(2, '0') + ' // ' + String(records.length).padStart(2, '0');
    scoreLabel.textContent = 'LEGENDAS FIÉIS ' + faithfulCaptions + ' / ' + records.length;
    image.src = record.src;
    image.alt = record.alt;
    frameLabel.textContent = record.label;
    question.textContent = 'Qual legenda fica sustentada pelo arquivo?';
    feedback.textContent = '';
    nextButton.hidden = true;
    nextButton.innerHTML = recordIndex === records.length - 1 ? 'VER RESULTADO <span aria-hidden="true">→</span>' : 'PRÓXIMO REGISTRO <span aria-hidden="true">→</span>';

    choices.forEach((button, index) => {
      button.textContent = record.options[index].label;
      button.dataset.britneyCaptionChoice = record.options[index].id;
      button.disabled = false;
      button.classList.remove('is-correct', 'is-incorrect');
    });
  };

  const begin = () => {
    recordIndex = 0;
    faithfulCaptions = 0;
    briefing.hidden = true;
    result.hidden = true;
    run.hidden = false;
    renderRecord();
    choices[0].focus();
  };

  const showResult = () => {
    run.hidden = true;
    result.hidden = false;
    resultTitle.textContent = faithfulCaptions === records.length
      ? 'O arquivo permaneceu fiel.'
      : faithfulCaptions > 0
        ? 'Ainda há espaço para conferir.'
        : 'A imagem pede outra leitura.';
    resultCopy.textContent = 'Você escolheu ' + faithfulCaptions + ' de ' + records.length + ' legendas sustentadas pelos registros. Este exercício não desbloqueia o caderno lacrado, não altera os enigmas existentes e não acrescenta fatos à história.';
    replayButton.focus();
  };

  choices.forEach((button) => button.addEventListener('click', () => {
    if (answered) return;
    const record = records[recordIndex];
    const selected = record.options.find((option) => option.id === button.dataset.britneyCaptionChoice);
    if (!selected) return;

    answered = true;
    const correctOption = record.options.find((option) => option.id === record.answer);
    const isCorrect = selected.id === record.answer;
    if (isCorrect) faithfulCaptions += 1;

    choices.forEach((optionButton) => {
      optionButton.disabled = true;
      if (optionButton.dataset.britneyCaptionChoice === record.answer) optionButton.classList.add('is-correct');
      else if (optionButton === button) optionButton.classList.add('is-incorrect');
    });

    scoreLabel.textContent = 'LEGENDAS FIÉIS ' + faithfulCaptions + ' / ' + records.length;
    feedback.textContent = selected.response + (isCorrect ? '' : ' Legenda sustentada: ' + correctOption.label);
    nextButton.hidden = false;
    nextButton.focus();
  }));

  startButton.addEventListener('click', begin);
  nextButton.addEventListener('click', () => {
    if (!answered) return;
    if (recordIndex < records.length - 1) {
      recordIndex += 1;
      renderRecord();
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