(() => {
  'use strict';

  const root = document.querySelector('[data-hellen-archive-game]');
  if (!root) return;

  const records = [
    {
      question: 'Qual trecho deve ser ocultado antes de compartilhar este resumo?',
      options: [
        'A equipe concluiu a tarefa e voltou ao abrigo.',
        'O codinome fictício Brasa corresponde a uma identidade civil.',
        'A ficha foi revisada antes de ser arquivada.',
      ],
      answer: 1,
      explanation: 'O vínculo entre codinome e identidade civil é o dado que precisa sair do registro compartilhado.',
    },
    {
      question: 'Qual detalhe revela um ponto e horário específicos?',
      options: [
        'O grupo encerrou a atividade em segurança.',
        'O relatório foi conferido por duas pessoas.',
        'O registro cita o ponto de saída no depósito leste, às 18h.',
      ],
      answer: 2,
      explanation: 'A combinação de local e horário identifica um deslocamento; o resumo pode permanecer sem esses detalhes.',
    },
    {
      question: 'Qual fragmento associa uma identidade a um espaço privado?',
      options: [
        'A ficha liga uma identidade provisória ao endereço de uma casa de apoio.',
        'O grupo recebeu suprimentos para a próxima etapa.',
        'A atividade foi concluída sem pendências no arquivo.',
      ],
      answer: 0,
      explanation: 'A ligação entre identidade e endereço expõe um espaço privado e deve ser removida desta ficha fictícia.',
    },
  ];

  const intro = root.querySelector('[data-archive-intro]');
  const round = root.querySelector('[data-archive-round]');
  const progress = root.querySelector('[data-archive-progress]');
  const scoreOutput = root.querySelector('[data-archive-score]');
  const question = root.querySelector('[data-archive-question]');
  const options = root.querySelector('[data-archive-options]');
  const feedback = root.querySelector('[data-archive-feedback]');
  const next = root.querySelector('[data-archive-next]');
  const result = root.querySelector('[data-archive-result]');
  const resultTitle = root.querySelector('[data-archive-result-title]');
  const resultCopy = root.querySelector('[data-archive-result-copy]');
  const start = root.querySelector('[data-archive-start]');
  const replay = root.querySelector('[data-archive-replay]');

  let current = 0;
  let score = 0;
  let answered = false;

  function loadRecord() {
    const record = records[current];
    answered = false;
    progress.textContent = 'FICHA ' + (current + 1) + ' / ' + records.length;
    scoreOutput.textContent = String(score);
    question.textContent = record.question;
    feedback.hidden = true;
    feedback.removeAttribute('data-state');
    next.hidden = true;
    next.textContent = current === records.length - 1 ? 'ENCERRAR REVISÃO' : 'PRÓXIMA FICHA';
    options.replaceChildren();

    record.options.forEach((text, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'hellen-archive-game__option';
      button.setAttribute('aria-label', 'Ocultar este trecho: ' + text);
      button.append(document.createTextNode(text));

      const action = document.createElement('small');
      action.textContent = 'OCULTAR';
      button.append(action);

      button.addEventListener('click', () => chooseRecord(index));
      options.append(button);
    });

    options.querySelector('button')?.focus();
  }

  function chooseRecord(choice) {
    if (answered) return;
    answered = true;

    const record = records[current];
    const selected = options.querySelectorAll('button');
    const correct = choice === record.answer;
    if (correct) score += 1;

    selected.forEach((button, index) => {
      button.disabled = true;
      if (index === record.answer) button.classList.add('is-correct');
      if (index === choice && !correct) button.classList.add('is-selected');
    });

    scoreOutput.textContent = String(score);
    feedback.dataset.state = correct ? 'correct' : 'incorrect';
    feedback.textContent = (correct ? 'REVISÃO CORRETA // ' : 'REVISÃO PARCIAL // ') + record.explanation;
    feedback.hidden = false;
    next.hidden = false;
    next.focus();
  }

  function finish() {
    round.hidden = true;
    result.hidden = false;
    resultTitle.textContent = score === records.length ? 'Três fichas. Nenhum rastro desnecessário.' : 'O arquivo foi revisado.';
    resultCopy.textContent = 'Você identificou ' + score + ' de ' + records.length + ' fragmentos a ocultar. A pontuação pertence somente a esta simulação.';
    replay.focus();
  }

  function begin() {
    current = 0;
    score = 0;
    intro.hidden = true;
    result.hidden = true;
    round.hidden = false;
    loadRecord();
  }

  start.addEventListener('click', begin);
  replay.addEventListener('click', begin);
  next.addEventListener('click', () => {
    if (current < records.length - 1) {
      current += 1;
      loadRecord();
      return;
    }
    finish();
  });
})();