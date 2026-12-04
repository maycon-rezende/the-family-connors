(() => {
  const game = document.querySelector('[data-sally-reconstruction]');
  if (!game) return;

  const briefing = game.querySelector('[data-sally-reconstruction-briefing]');
  const run = game.querySelector('[data-sally-reconstruction-run]');
  const result = game.querySelector('[data-sally-reconstruction-result]');
  const startButton = game.querySelector('[data-sally-reconstruction-start]');
  const confirmButton = game.querySelector('[data-sally-reconstruction-confirm]');
  const replayButton = game.querySelector('[data-sally-reconstruction-replay]');
  const orderList = game.querySelector('[data-sally-reconstruction-list]');
  const feedback = game.querySelector('[data-sally-reconstruction-feedback]');
  const resultTitle = game.querySelector('[data-sally-reconstruction-result-title]');
  const resultCopy = game.querySelector('[data-sally-reconstruction-result-copy]');
  const answerList = game.querySelector('[data-sally-reconstruction-answer]');

  if (!briefing || !run || !result || !startButton || !confirmButton || !replayButton || !orderList || !answerList) return;

  const fragments = {
    horde: 'Sally ficou cercada por uma horda.',
    rescue: 'Sally encontrou Nicolai, que a salvou.',
    beginning: 'O resgate marcou o começo de uma nova identidade para os dois.'
  };
  const correctOrder = ['horde', 'rescue', 'beginning'];
  const shuffledOrder = ['beginning', 'horde', 'rescue'];
  let order = [...shuffledOrder];

  const renderOrder = (focusFragment, focusDirection) => {
    orderList.replaceChildren();
    order.forEach((id, index) => {
      const item = document.createElement('li');
      item.className = 'sally-reconstruction__item';
      item.dataset.fragmentId = id;
      item.tabIndex = -1;

      const position = document.createElement('span');
      position.className = 'sally-reconstruction__position';
      position.textContent = String(index + 1).padStart(2, '0');

      const text = document.createElement('p');
      text.textContent = fragments[id];

      const controls = document.createElement('div');
      controls.className = 'sally-reconstruction__controls';

      const up = document.createElement('button');
      up.type = 'button';
      up.dataset.move = 'up';
      up.textContent = '↑';
      up.setAttribute('aria-label', 'Mover trecho ' + (index + 1) + ' para cima');
      up.disabled = index === 0;
      up.addEventListener('click', () => moveFragment(id, -1));

      const down = document.createElement('button');
      down.type = 'button';
      down.dataset.move = 'down';
      down.textContent = '↓';
      down.setAttribute('aria-label', 'Mover trecho ' + (index + 1) + ' para baixo');
      down.disabled = index === order.length - 1;
      down.addEventListener('click', () => moveFragment(id, 1));

      controls.append(up, down);
      item.append(position, text, controls);
      orderList.append(item);
    });

    if (focusFragment) {
      const item = [...orderList.children].find((entry) => entry.dataset.fragmentId === focusFragment);
      const control = item && item.querySelector('[data-move="' + focusDirection + '"]:not(:disabled)');
      (control || item || orderList).focus();
    }
  };

  const moveFragment = (id, direction) => {
    const index = order.indexOf(id);
    const nextIndex = index + direction;
    if (index < 0 || nextIndex < 0 || nextIndex >= order.length) return;
    [order[index], order[nextIndex]] = [order[nextIndex], order[index]];
    feedback.textContent = 'Trecho movido para a posição ' + String(nextIndex + 1).padStart(2, '0') + '.';
    renderOrder(id, direction < 0 ? 'up' : 'down');
  };

  const begin = () => {
    order = [...shuffledOrder];
    briefing.hidden = true;
    result.hidden = true;
    run.hidden = false;
    feedback.textContent = 'Ajuste a ordem com os controles de cada trecho.';
    renderOrder(order[0], 'down');
  };

  const showResult = () => {
    const correctSlots = order.reduce((total, id, index) => total + (id === correctOrder[index] ? 1 : 0), 0);
    run.hidden = true;
    result.hidden = false;
    resultTitle.textContent = correctSlots === correctOrder.length ? 'Sequência recuperada.' : 'O arquivo mostrou outra ordem.';
    resultCopy.textContent = 'Você colocou ' + correctSlots + ' de 3 trechos na posição correta. A sequência de referência abaixo usa somente os fatos já registrados no dossiê.';
    answerList.replaceChildren();
    correctOrder.forEach((id) => {
      const item = document.createElement('li');
      item.textContent = fragments[id];
      answerList.append(item);
    });
    replayButton.focus();
  };

  confirmButton.addEventListener('click', showResult);
  startButton.addEventListener('click', begin);
  replayButton.addEventListener('click', () => {
    result.hidden = true;
    briefing.hidden = false;
    startButton.focus();
  });
})();