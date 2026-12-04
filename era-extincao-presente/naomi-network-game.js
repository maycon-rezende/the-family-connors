(() => {
  'use strict';

  const root = document.querySelector('[data-naomi-network-game]');
  if (!root) return;

  const networks = [
    {
      start: 'source',
      goal: 'shelter',
      nodes: {
        source: { label: 'ORIGEM N-05', links: ['relayA', 'echoA'] },
        relayA: { label: 'REPETIDOR LILÁS', links: ['shelter'] },
        echoA: { label: 'ECO DE TESTE', links: ['archiveA'] },
        archiveA: { label: 'ARQUIVO INERTE', links: [] },
        shelter: { label: 'ABRIGO', links: [] },
      },
      success: 'Conexão completa. O sinal alcançou o abrigo nesta rede simulada.',
    },
    {
      start: 'receiver',
      goal: 'post',
      nodes: {
        receiver: { label: 'RECEPTOR', links: ['relayB', 'echoB'] },
        relayB: { label: 'REPETIDOR ALTO', links: ['bridgeB', 'archiveB'] },
        bridgeB: { label: 'PONTE DE RÁDIO', links: ['post'] },
        archiveB: { label: 'ARQUIVO EM ESPERA', links: [] },
        echoB: { label: 'ECO SEM RETORNO', links: ['deadB'] },
        deadB: { label: 'CANAL INTERROMPIDO', links: [] },
        post: { label: 'POSTO', links: [] },
      },
      success: 'A retransmissão chegou ao posto e fechou o segundo enlace fictício.',
    },
    {
      start: 'origin',
      goal: 'camp',
      nodes: {
        origin: { label: 'ORIGEM', links: ['fieldC', 'loopC'] },
        fieldC: { label: 'NÓ DE CAMPO', links: ['watchC', 'silenceC'] },
        watchC: { label: 'REPETIDOR DE VIGIA', links: ['camp'] },
        silenceC: { label: 'FAIXA SILENCIOSA', links: [] },
        loopC: { label: 'ECO DUPLICADO', links: ['archiveC'] },
        archiveC: { label: 'REGISTRO LOCAL', links: [] },
        camp: { label: 'ACAMPAMENTO', links: [] },
      },
      success: 'O caminho entre a origem e o acampamento está completo neste exercício.',
    },
  ];

  const intro = root.querySelector('[data-network-intro]');
  const round = root.querySelector('[data-network-round]');
  const progress = root.querySelector('[data-network-progress]');
  const scoreOutput = root.querySelector('[data-network-score]');
  const pathOutput = root.querySelector('[data-network-path]');
  const currentOutput = root.querySelector('[data-network-current]');
  const options = root.querySelector('[data-network-options]');
  const feedback = root.querySelector('[data-network-feedback]');
  const next = root.querySelector('[data-network-next]');
  const result = root.querySelector('[data-network-result]');
  const resultTitle = root.querySelector('[data-network-result-title]');
  const resultCopy = root.querySelector('[data-network-result-copy]');
  const start = root.querySelector('[data-network-start]');
  const replay = root.querySelector('[data-network-replay]');

  let index = 0;
  let score = 0;
  let activeNode = '';
  let path = [];
  let ended = false;
  let failed = false;

  function activeNetwork() {
    return networks[index];
  }

  function loadNetwork() {
    const network = activeNetwork();
    activeNode = network.start;
    path = [network.start];
    ended = false;
    failed = false;
    progress.textContent = 'REDE ' + (index + 1) + ' / ' + networks.length;
    scoreOutput.textContent = String(score);
    currentOutput.textContent = network.nodes[activeNode].label;
    updatePath();
    feedback.hidden = true;
    feedback.removeAttribute('data-state');
    next.hidden = true;
    renderOptions();
  }

  function updatePath() {
    const network = activeNetwork();
    const labels = path.map((nodeId) => network.nodes[nodeId].label);
    if (path[path.length - 1] !== network.goal) {
      labels.push('…', network.nodes[network.goal].label);
    }
    pathOutput.textContent = labels.join(' → ');
  }
  function renderOptions() {
    const network = activeNetwork();
    const current = network.nodes[activeNode];
    const available = current.links.filter((nodeId) => !path.includes(nodeId));
    options.replaceChildren();

    available.forEach((nodeId) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'naomi-network-game__option';
      button.textContent = network.nodes[nodeId].label;
      button.setAttribute('aria-label', 'Conectar ao nó: ' + network.nodes[nodeId].label);
      button.addEventListener('click', () => moveTo(nodeId));
      options.append(button);
    });

    if (available.length) {
      options.querySelector('button')?.focus();
      return;
    }

    fail();
  }

  function moveTo(nodeId) {
    const network = activeNetwork();
    const current = network.nodes[activeNode];
    if (ended || failed || !current.links.includes(nodeId) || path.includes(nodeId)) return;

    activeNode = nodeId;
    path.push(nodeId);
    currentOutput.textContent = network.nodes[activeNode].label;
    updatePath();

    if (nodeId === network.goal) {
      ended = true;
      score += 1;
      scoreOutput.textContent = String(score);
      feedback.dataset.state = 'connected';
      feedback.textContent = network.success;
      feedback.hidden = false;
      next.hidden = false;
      next.textContent = index === networks.length - 1 ? 'ENCERRAR PAINEL' : 'PRÓXIMA REDE';
      next.focus();
      return;
    }

    feedback.dataset.state = 'active';
    feedback.textContent = 'Enlace registrado. Continue por um nó conectado para manter a transmissão.';
    feedback.hidden = false;
    renderOptions();
  }

  function fail() {
    failed = true;
    feedback.dataset.state = 'interrupted';
    feedback.textContent = 'Este caminho terminou antes do destino. Reinicie a rede e tente outro enlace.';
    feedback.hidden = false;
    options.replaceChildren();
    next.hidden = false;
    next.textContent = 'REINICIAR REDE';
    next.focus();
  }

  function finish() {
    round.hidden = true;
    result.hidden = false;
    resultTitle.textContent = score === networks.length
      ? 'Três redes restabelecidas.'
      : 'Painel concluído.';
    resultCopy.textContent =
      'Você completou ' +
      score +
      ' de ' +
      networks.length +
      ' redes inventadas. O resultado pertence somente a esta simulação.';
    replay.focus();
  }

  function begin() {
    index = 0;
    score = 0;
    intro.hidden = true;
    result.hidden = true;
    round.hidden = false;
    loadNetwork();
  }

  start.addEventListener('click', begin);
  replay.addEventListener('click', begin);
  next.addEventListener('click', () => {
    if (failed) {
      loadNetwork();
      return;
    }
    if (!ended) return;
    if (index < networks.length - 1) {
      index += 1;
      loadNetwork();
      return;
    }
    finish();
  });
})();