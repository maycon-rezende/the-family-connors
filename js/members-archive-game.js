(() => {
  'use strict';

  const game = document.querySelector('[data-members-game]');
  if (!game) return;

  const fragments = [
    {
      clue: 'Este registro começou na Facção do Sal. Depois do ataque da Dominus, a pessoa escolheu seguir com os Hellsings.',
      answer: 'Kelly Sullivan',
      href: 'kelly-presente.html',
      choices: ['Lana Whitmore', 'Kelly Sullivan', 'Sally Ward', 'Hilary Caldwell Ashford'],
    },
    {
      clue: 'A ficha identifica esta pessoa como filha de Joey Muller e Hellen Wren.',
      answer: 'Leona',
      href: 'leona-presente.html',
      choices: ['Asha Carver', 'Darius Bennett', 'Leona', 'Nyla Carver'],
    },
    {
      clue: 'Este perfil registra a esposa de Nathan Salvatore Connor e alguém que ajudou a manter abrigos em contato quando as redes caíram.',
      answer: 'Lana Whitmore',
      href: 'lana-presente.html',
      choices: ['Kelly Sullivan', 'Hilary Caldwell Ashford', 'Lana Whitmore', 'Sally Ward'],
    },
  ];

  const intro = game.querySelector('[data-members-intro]');
  const round = game.querySelector('[data-members-round]');
  const result = game.querySelector('[data-members-result]');
  const progress = game.querySelector('[data-members-progress]');
  const title = game.querySelector('[data-members-round-title]');
  const clue = game.querySelector('[data-members-clue]');
  const options = game.querySelector('[data-members-options]');
  const feedback = game.querySelector('[data-members-feedback]');
  const confirm = game.querySelector('[data-members-confirm]');
  const next = game.querySelector('[data-members-next]');
  const resultTitle = game.querySelector('[data-members-result-title]');
  const scoreLabel = game.querySelector('[data-members-score]');
  const resultLinks = game.querySelector('[data-members-result-links]');
  let current = 0;
  let score = 0;

  const renderFragment = () => {
    const fragment = fragments[current];
    progress.textContent = `FRAGMENTO ${String(current + 1).padStart(2, '0')} / 03`;
    title.textContent = `REGISTRO ${String(current + 1).padStart(2, '0')}`;
    clue.textContent = fragment.clue;
    feedback.textContent = '';
    options.replaceChildren();
    confirm.hidden = false;
    confirm.disabled = true;
    next.hidden = true;

    let selected = '';
    fragment.choices.forEach((name) => {
      const button = document.createElement('button');
      button.className = 'members-archive-game__choice';
      button.type = 'button';
      button.textContent = name;
      button.setAttribute('aria-pressed', 'false');
      button.addEventListener('click', () => {
        selected = selected === name ? '' : name;
        options.querySelectorAll('button').forEach((choice) => {
          const active = choice.textContent === selected;
          choice.classList.toggle('is-selected', active);
          choice.setAttribute('aria-pressed', String(active));
        });
        confirm.disabled = !selected;
      });
      options.append(button);
    });

    confirm.onclick = () => {
      const correct = selected === fragment.answer;
      if (correct) score += 1;
      feedback.textContent = correct
        ? `Correspondência correta: ${fragment.answer}.`
        : `A ficha correspondente é ${fragment.answer}.`;
      const link = document.createElement('a');
      link.href = fragment.href;
      link.className = 'members-archive-game__dossier';
      link.textContent = `ABRIR DOSSIÊ DE ${fragment.answer.toLocaleUpperCase('pt-BR')} →`;
      feedback.append(' ', link);
      options.querySelectorAll('button').forEach((button) => { button.disabled = true; });
      confirm.hidden = true;
      next.textContent = current === fragments.length - 1 ? 'VER RESULTADO' : 'PRÓXIMO FRAGMENTO';
      next.hidden = false;
      next.focus();
    };

    round.hidden = false;
    title.focus();
  };

  game.querySelector('[data-members-start]').addEventListener('click', () => {
    current = 0;
    score = 0;
    result.hidden = true;
    intro.hidden = true;
    renderFragment();
  });

  next.addEventListener('click', () => {
    if (current < fragments.length - 1) {
      current += 1;
      renderFragment();
      return;
    }
    round.hidden = true;
    result.hidden = false;
    scoreLabel.textContent = `ACERTOS // ${score} DE 3`;
    resultTitle.textContent = score === 3
      ? 'Os três arquivos foram identificados.'
      : score === 0
        ? 'Consulte as fichas e tente outra vez.'
        : 'Parte dos registros foi recuperada.';
    resultLinks.replaceChildren();
    fragments.forEach((fragment) => {
      const link = document.createElement('a');
      link.href = fragment.href;
      link.textContent = `DOSSIÊ // ${fragment.answer.toLocaleUpperCase('pt-BR')} →`;
      resultLinks.append(link);
    });
    result.querySelector('[data-members-restart]').focus();
  });

  game.querySelector('[data-members-restart]').addEventListener('click', () => {
    result.hidden = true;
    intro.hidden = false;
    intro.querySelector('[data-members-start]').focus();
  });
})();
