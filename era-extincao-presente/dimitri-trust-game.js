(() => {
  'use strict';

  const root = document.querySelector('[data-dimitri-trust-game]');
  if (!root) return;

  const situations = [
    {
      brief: 'Anya conduz uma negociação. Dimitri percebe que a conversa mudou de ritmo.',
      question: 'Como ele pode apoiá-la sem assumir a conversa?',
      options: [
        'Permanece atento ao ambiente e deixa Anya conduzir; oferece apoio se ela pedir.',
        'Responde por Anya para encerrar a troca rapidamente.',
        'Interrompe a conversa e decide que ela deve sair.',
      ],
      answer: 0,
      explanation: 'A presença atenta pode apoiar Anya sem retirar dela a condução da conversa.',
    },
    {
      brief: 'Anya quer examinar um lugar. Dimitri nota uma mudança ao redor.',
      question: 'Qual resposta compartilha a observação sem tomar a decisão?',
      options: [
        'Guarda a informação para evitar que Anya se preocupe.',
        'Conta o que percebeu, pergunta o que ela pensa e respeita a decisão dela.',
        'Muda o plano imediatamente e segue sozinho.',
      ],
      answer: 1,
      explanation: 'Compartilhar o que observou mantém a decisão nas mãos de Anya.',
    },
    {
      brief: 'Anya prefere não falar sobre uma lembrança da família naquele momento.',
      question: 'Como Dimitri pode oferecer apoio sem pressioná-la?',
      options: [
        'Pede que ela explique a lembrança antes de mudar de assunto.',
        'Encerra a conversa e se afasta sem perguntar se ela quer companhia.',
        'Respeita a pausa e deixa claro que pode ficar ao lado dela, em silêncio ou conversando.',
      ],
      answer: 2,
      explanation: 'Respeitar a pausa preserva o espaço de Anya e mantém o apoio disponível.',
    },
  ];

  const intro = root.querySelector('[data-trust-intro]');
  const round = root.querySelector('[data-trust-round]');
  const progress = root.querySelector('[data-trust-progress]');
  const scoreOutput = root.querySelector('[data-trust-score]');
  const brief = root.querySelector('[data-trust-brief]');
  const question = root.querySelector('[data-trust-question]');
  const options = root.querySelector('[data-trust-options]');
  const feedback = root.querySelector('[data-trust-feedback]');
  const next = root.querySelector('[data-trust-next]');
  const result = root.querySelector('[data-trust-result]');
  const resultTitle = root.querySelector('[data-trust-result-title]');
  const resultCopy = root.querySelector('[data-trust-result-copy]');
  const start = root.querySelector('[data-trust-start]');
  const replay = root.querySelector('[data-trust-replay]');

  let index = 0;
  let score = 0;
  let answered = false;

  function loadSituation() {
    const situation = situations[index];
    answered = false;
    progress.textContent = 'SITUAÇÃO ' + (index + 1) + ' / ' + situations.length;
    scoreOutput.textContent = String(score);
    brief.textContent = situation.brief;
    question.textContent = situation.question;
    feedback.hidden = true;
    feedback.removeAttribute('data-state');
    next.hidden = true;
    next.textContent = index === situations.length - 1 ? 'ENCERRAR EXERCÍCIO' : 'PRÓXIMA SITUAÇÃO';
    options.replaceChildren();

    situation.options.forEach((text, choice) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'dimitri-trust-game__option';
      button.textContent = text;
      button.addEventListener('click', () => chooseResponse(choice));
      options.append(button);
    });

    question.focus();
  }

  function chooseResponse(choice) {
    if (answered) return;
    answered = true;

    const situation = situations[index];
    const buttons = options.querySelectorAll('button');
    const aligned = choice === situation.answer;
    if (aligned) score += 1;

    buttons.forEach((button, buttonIndex) => {
      button.disabled = true;
      if (buttonIndex === situation.answer) button.classList.add('is-correct');
      if (buttonIndex === choice && !aligned) button.classList.add('is-selected');
    });

    scoreOutput.textContent = String(score);
    feedback.dataset.state = aligned ? 'aligned' : 'incorrect';
    feedback.textContent = (aligned ? 'ESCUTA PRESERVADA // ' : 'OUTRA RESPOSTA POSSÍVEL // ') + situation.explanation;
    feedback.hidden = false;
    next.hidden = false;
    next.focus();
  }

  function finish() {
    round.hidden = true;
    result.hidden = false;
    resultTitle.textContent = score === situations.length ? 'Três escolhas em sintonia.' : 'Exercício concluído.';
    resultCopy.textContent = 'Você escolheu ' + score + ' de ' + situations.length + ' respostas alinhadas ao tema desta simulação. A pontuação fica somente no jogo.';
    replay.focus();
  }

  function begin() {
    index = 0;
    score = 0;
    intro.hidden = true;
    result.hidden = true;
    round.hidden = false;
    loadSituation();
  }

  start.addEventListener('click', begin);
  replay.addEventListener('click', begin);
  next.addEventListener('click', () => {
    if (!answered) return;
    if (index < situations.length - 1) {
      index += 1;
      loadSituation();
      return;
    }
    finish();
  });
})();