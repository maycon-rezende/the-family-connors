(() => {
  const game = document.querySelector('[data-lana-tuning-game]');
  if (!game) return;

  const briefing = game.querySelector('[data-lana-tuning-briefing]');
  const run = game.querySelector('[data-lana-tuning-run]');
  const result = game.querySelector('[data-lana-tuning-result]');
  const startButton = game.querySelector('[data-lana-tuning-start]');
  const captureButton = game.querySelector('[data-lana-tuning-capture]');
  const nextButton = game.querySelector('[data-lana-tuning-next]');
  const replayButton = game.querySelector('[data-lana-tuning-replay]');
  const stageLabel = game.querySelector('[data-lana-tuning-stage]');
  const scoreLabel = game.querySelector('[data-lana-tuning-score]');
  const targetLabel = game.querySelector('[data-lana-tuning-target]');
  const note = game.querySelector('[data-lana-tuning-note]');
  const dial = game.querySelector('[data-lana-tuning-dial]');
  const dialValue = game.querySelector('[data-lana-tuning-value]');
  const strengthMeter = game.querySelector('[data-lana-tuning-strength]');
  const strengthLabel = game.querySelector('[data-lana-tuning-strength-label]');
  const feedback = game.querySelector('[data-lana-tuning-feedback]');
  const resultTitle = game.querySelector('[data-lana-tuning-result-title]');
  const resultCopy = game.querySelector('[data-lana-tuning-result-copy]');

  if (!briefing || !run || !result || !startButton || !captureButton || !nextButton || !replayButton || !dial) return;

  const signals = [
    { name: 'Bristol', target: 3, start: 6, note: 'O arquivo antigo aparece sob a estática. Ajuste o pulso até encontrar o ponto mais limpo.' },
    { name: 'Repetidor', target: 7, start: 3, note: 'A chamada de socorro está no arquivo. Procure o pico sem sair da escala fictícia.' },
    { name: 'Comboio', target: 5, start: 8, note: 'O último sinal vem do grupo em movimento. Reduza a interferência e feche a varredura.' }
  ];

  let stage = 0;
  let captured = 0;

  const updateSignal = () => {
    const signal = signals[stage];
    const current = Number(dial.value);
    const strength = Math.max(0, 100 - Math.abs(signal.target - current) * 25);
    dialValue.textContent = String(current).padStart(2, '0');
    dial.setAttribute('aria-valuetext', 'Passo ' + current + ' de 9');
    strengthMeter.value = strength;
    strengthLabel.textContent = strength === 100 ? 'PICO LIMPO' : strength >= 50 ? 'PULSO PRÓXIMO' : 'ESTÁTICA ALTA';
  };

  const renderSignal = () => {
    const signal = signals[stage];
    stageLabel.textContent = 'SINAL ' + String(stage + 1).padStart(2, '0') + ' // ' + String(signals.length).padStart(2, '0');
    scoreLabel.textContent = 'CAPTURADOS ' + captured + ' / ' + signals.length;
    targetLabel.textContent = signal.name;
    note.textContent = signal.note;
    dial.value = String(signal.start);
    dial.disabled = false;
    captureButton.disabled = false;
    feedback.textContent = '';
    nextButton.hidden = true;
    updateSignal();
  };

  const begin = () => {
    stage = 0;
    captured = 0;
    briefing.hidden = true;
    result.hidden = true;
    run.hidden = false;
    renderSignal();
    dial.focus();
  };

  const showResult = () => {
    run.hidden = true;
    result.hidden = false;
    resultTitle.textContent = captured === signals.length ? 'Os três sinais chegaram limpos.' : 'A varredura encontrou parte do caminho.';
    resultCopy.textContent = 'Você capturou ' + captured + ' de ' + signals.length + ' sinais desta simulação. Os valores são uma mecânica fictícia; o resultado não altera a história nem os registros de Lana.';
    replayButton.focus();
  };

  dial.addEventListener('input', updateSignal);
  captureButton.addEventListener('click', () => {
    const signal = signals[stage];
    if (Number(dial.value) === signal.target) {
      captured += 1;
      scoreLabel.textContent = 'CAPTURADOS ' + captured + ' / ' + signals.length;
      feedback.textContent = 'Pulso estabilizado. O sinal de ' + signal.name + ' foi capturado no exercício.';
      dial.disabled = true;
      captureButton.disabled = true;
      nextButton.textContent = stage === signals.length - 1 ? 'VER RESULTADO →' : 'PRÓXIMO SINAL →';
      nextButton.hidden = false;
      nextButton.focus();
      return;
    }

    const direction = Number(dial.value) < signal.target ? 'O pico está acima do ajuste atual.' : 'O pico está abaixo do ajuste atual.';
    feedback.textContent = 'A sintonia ainda não fechou. ' + direction + ' Força do pulso: ' + strengthMeter.value + '%.';
    dial.focus();
  });

  startButton.addEventListener('click', begin);
  nextButton.addEventListener('click', () => {
    if (stage < signals.length - 1) {
      stage += 1;
      renderSignal();
      dial.focus();
    } else showResult();
  });
  replayButton.addEventListener('click', () => {
    result.hidden = true;
    briefing.hidden = false;
    startButton.focus();
  });
})();