(() => {
  'use strict';

  const root = document.querySelector('[data-luke-plan-game]');
  if (!root) return;

  const reviews = [
    {
      brief: 'Rascunho de partida: acesso principal confirmado; ferramenta testada; alternativa de retorno ainda sem conferência.',
      items: [
        { label: 'Acesso principal', value: 'VERIFICADO', complete: true },
        { label: 'Ferramenta do exercício', value: 'TESTADA', complete: true },
        { label: 'Alternativa de retorno', value: 'PENDENTE', complete: false },
      ],
      question: 'Qual verificação falta neste quadro simulado?',
      options: [
        'Conferir uma alternativa de retorno.',
        'Refazer o teste da ferramenta já registrada.',
        'Encerrar a revisão sem conferir o retorno.',
      ],
      answer: 0,
      explanation: 'O quadro já registra a ferramenta e o acesso principal. Falta revisar uma alternativa de retorno.',
    },
    {
      brief: 'Rascunho de bancada: dois acessos estão registrados; a ferramenta foi ajustada, mas ainda não passou por teste.',
      items: [
        { label: 'Acessos do plano', value: 'REGISTRADOS', complete: true },
        { label: 'Ferramenta ajustada', value: 'SEM TESTE', complete: false },
        { label: 'Retorno previsto', value: 'REGISTRADO', complete: true },
      ],
      question: 'Que etapa deve ser incluída antes de confiar nesta ferramenta fictícia?',
      options: [
        'Reescrever a lista de acessos que já está registrada.',
        'Testar a ferramenta de forma controlada antes de incluí-la no plano.',
        'Considerar o ajuste como prova suficiente de funcionamento.',
      ],
      answer: 1,
      explanation: 'Um ajuste não confirma o funcionamento. O teste controlado é a verificação que falta nesta simulação.',
    },
    {
      brief: 'Rascunho de campo: acessos revisados e ferramenta testada; uma informação nova indica mudança no terreno.',
      items: [
        { label: 'Acessos alternativos', value: 'REVISADOS', complete: true },
        { label: 'Ferramenta do plano', value: 'TESTADA', complete: true },
        { label: 'Informação do terreno', value: 'MUDOU', complete: false },
      ],
      question: 'Qual revisão precisa acontecer depois desta nova informação?',
      options: [
        'Repetir o teste da ferramenta sem rever o restante do plano.',
        'Manter o rascunho anterior exatamente como está.',
        'Reavaliar o plano à luz da mudança registrada.',
      ],
      answer: 2,
      explanation: 'O plano depende do estado atual do terreno. A nova informação pede outra revisão antes de qualquer decisão.',
    },
  ];

  const intro = root.querySelector('[data-plan-intro]');
  const round = root.querySelector('[data-plan-round]');
  const progress = root.querySelector('[data-plan-progress]');
  const scoreOutput = root.querySelector('[data-plan-score]');
  const brief = root.querySelector('[data-plan-brief]');
  const checklist = root.querySelector('[data-plan-checklist]');
  const question = root.querySelector('[data-plan-question]');
  const options = root.querySelector('[data-plan-options]');
  const feedback = root.querySelector('[data-plan-feedback]');
  const next = root.querySelector('[data-plan-next]');
  const result = root.querySelector('[data-plan-result]');
  const resultTitle = root.querySelector('[data-plan-result-title]');
  const resultCopy = root.querySelector('[data-plan-result-copy]');
  const start = root.querySelector('[data-plan-start]');
  const replay = root.querySelector('[data-plan-replay]');

  let index = 0;
  let score = 0;
  let answered = false;

  function loadReview() {
    const review = reviews[index];
    answered = false;
    progress.textContent = 'REVISÃO ' + (index + 1) + ' / ' + reviews.length;
    scoreOutput.textContent = String(score);
    brief.textContent = review.brief;
    question.textContent = review.question;
    feedback.hidden = true;
    feedback.removeAttribute('data-state');
    next.hidden = true;
    next.textContent = index === reviews.length - 1 ? 'ENCERRAR BANCADA' : 'PRÓXIMA REVISÃO';
    checklist.replaceChildren();
    options.replaceChildren();

    review.items.forEach((item) => {
      const row = document.createElement('li');
      row.className = item.complete ? 'is-complete' : 'is-pending';
      const label = document.createElement('span');
      label.textContent = item.label;
      const status = document.createElement('b');
      status.textContent = item.value;
      row.append(label, status);
      checklist.append(row);
    });

    review.options.forEach((text, choice) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'luke-plan-game__option';
      button.textContent = text;
      button.addEventListener('click', () => chooseReview(choice));
      options.append(button);
    });

    question.focus();
  }

  function chooseReview(choice) {
    if (answered) return;
    answered = true;
    const review = reviews[index];
    const buttons = options.querySelectorAll('button');
    const correct = choice === review.answer;
    if (correct) score += 1;

    buttons.forEach((button, buttonIndex) => {
      button.disabled = true;
      if (buttonIndex === review.answer) button.classList.add('is-correct');
      if (buttonIndex === choice && !correct) button.classList.add('is-selected');
    });

    scoreOutput.textContent = String(score);
    feedback.dataset.state = correct ? 'correct' : 'incorrect';
    feedback.textContent = (correct ? 'VERIFICAÇÃO IDENTIFICADA // ' : 'REVISÃO INCOMPLETA // ') + review.explanation;
    feedback.hidden = false;
    next.hidden = false;
    next.focus();
  }

  function finish() {
    round.hidden = true;
    result.hidden = false;
    resultTitle.textContent =
      score === reviews.length ? 'Três revisões completas.' : 'Bancada encerrada.';
    resultCopy.textContent =
      'Você identificou ' +
      score +
      ' de ' +
      reviews.length +
      ' verificações ausentes. A pontuação vale somente para este exercício.';
    replay.focus();
  }

  function begin() {
    index = 0;
    score = 0;
    intro.hidden = true;
    result.hidden = true;
    round.hidden = false;
    loadReview();
  }

  start.addEventListener('click', begin);
  replay.addEventListener('click', begin);
  next.addEventListener('click', () => {
    if (!answered) return;
    if (index < reviews.length - 1) {
      index += 1;
      loadReview();
      return;
    }
    finish();
  });
})();