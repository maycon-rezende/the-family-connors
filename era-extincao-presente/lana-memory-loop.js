(() => {
  'use strict';

  const album = document.querySelector('#presente.member-photo-album');
  if (!album) return;
  const cards = [...album.querySelectorAll('[data-member-photo]')];
  const grid = album.querySelector('.member-photo-grid');
  if (cards.length < 2 || !grid) return;

  const duration = 6500;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const loop = document.createElement('section');
  loop.className = 'lana-memory-loop';
  loop.setAttribute('aria-label', 'Sequência automática de memórias do presente');
  loop.innerHTML = `
    <div class="lana-memory-loop__meta"><span>SEQUÊNCIA DE MEMÓRIAS // PRESENTE</span><span>CICLO DE REGISTROS // 6,5 S</span></div>
    <div class="lana-memory-loop__stage">
      <button class="lana-memory-loop__image-button" type="button" aria-label="Abrir fotografia atual ampliada">
        <img class="lana-memory-loop__image" alt="" />
      </button>
      <div class="lana-memory-loop__copy">
        <span class="lana-memory-loop__sequence"></span>
        <h3 class="lana-memory-loop__title"></h3>
        <p>Fragmentos do presente de Lana, reunidos em uma sequência contínua. Selecione a imagem para abrir o registro completo.</p>
      </div>
    </div>
    <div class="lana-memory-loop__progress" aria-hidden="true"><i></i></div>
    <div class="lana-memory-loop__controls">
      <button type="button" data-lana-memory-prev aria-label="Memória anterior">← ANTERIOR</button>
      <button type="button" data-lana-memory-toggle aria-pressed="false"></button>
      <button type="button" data-lana-memory-next aria-label="Próxima memória">PRÓXIMA →</button>
      <span class="lana-memory-loop__counter" aria-hidden="true"></span>
      <span class="lana-memory-loop__sr" aria-live="polite"></span>
    </div>`;
  grid.before(loop);

  const image = loop.querySelector('.lana-memory-loop__image');
  const imageButton = loop.querySelector('.lana-memory-loop__image-button');
  const sequence = loop.querySelector('.lana-memory-loop__sequence');
  const title = loop.querySelector('.lana-memory-loop__title');
  const counter = loop.querySelector('.lana-memory-loop__counter');
  const announcement = loop.querySelector('.lana-memory-loop__sr');
  const progress = loop.querySelector('.lana-memory-loop__progress i');
  const toggle = loop.querySelector('[data-lana-memory-toggle]');
  let current = 0;
  let timer = 0;
  let paused = prefersReducedMotion.matches;

  const syncToggle = () => {
    const reduced = prefersReducedMotion.matches;
    toggle.disabled = reduced;
    toggle.textContent = reduced ? 'CICLO DESATIVADO' : paused ? '▶ RETOMAR CICLO' : 'Ⅱ PAUSAR CICLO';
    toggle.setAttribute('aria-pressed', String(paused));
  };

  const detailsFor = (card) => {
    const raw = card.dataset.caption || '';
    const parts = raw.split('/').map((part) => part.trim());
    const label = parts.length > 1 ? parts[1] : 'MEMÓRIA';
    const description = parts.length > 2 ? parts.slice(2).join(' / ') : label;
    const alt = card.querySelector('img')?.alt || raw;
    return { label, description, alt };
  };

  const setProgress = (active) => {
    progress.classList.remove('is-running');
    progress.style.setProperty('--loop-duration', `${duration}ms`);
    progress.style.transform = active ? '' : 'scaleX(0)';
    if (!active) return;
    void progress.offsetWidth;
    progress.classList.add('is-running');
  };

  const show = (index, announce = false) => {
    current = (index + cards.length) % cards.length;
    const card = cards[current];
    const details = detailsFor(card);
    image.classList.add('is-changing');
    const nextImage = new Image();
    nextImage.onload = () => {
      image.src = nextImage.src;
      image.alt = details.alt;
      image.classList.remove('is-changing');
    };
    nextImage.onerror = () => {
      image.src = card.dataset.src;
      image.alt = details.alt;
      image.classList.remove('is-changing');
    };
    nextImage.src = card.dataset.src;
    sequence.textContent = `${details.label} // REGISTRO ${String(current + 1).padStart(2, '0')}`;
    title.textContent = details.description;
    counter.textContent = `${String(current + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
    imageButton.setAttribute('aria-label', `Abrir fotografia: ${details.description}`);
    if (announce) announcement.textContent = `Memória ${current + 1} de ${cards.length}: ${details.description}`;
    setProgress(!paused && !prefersReducedMotion.matches);
  };

  const stopTimer = () => {
    window.clearTimeout(timer);
    timer = 0;
    setProgress(false);
  };
  const startTimer = () => {
    stopTimer();
    if (paused || document.hidden || prefersReducedMotion.matches) return;
    setProgress(true);
    timer = window.setTimeout(() => {
      show(current + 1);
      startTimer();
    }, duration);
  };
  const setPaused = (value) => {
    paused = value;
    syncToggle();
    if (paused) stopTimer();
    else startTimer();
  };

  loop.querySelector('[data-lana-memory-prev]').addEventListener('click', () => { show(current - 1, true); startTimer(); });
  loop.querySelector('[data-lana-memory-next]').addEventListener('click', () => { show(current + 1, true); startTimer(); });
  toggle.addEventListener('click', () => setPaused(!paused));
  imageButton.addEventListener('click', () => cards[current].click());
  loop.addEventListener('pointerenter', () => { if (!paused) stopTimer(); });
  loop.addEventListener('pointerleave', () => { if (!paused) startTimer(); });
  loop.addEventListener('focusin', () => { if (!paused) stopTimer(); });
  loop.addEventListener('focusout', (event) => {
    if (!loop.contains(event.relatedTarget) && !paused) startTimer();
  });
  document.addEventListener('visibilitychange', () => document.hidden ? stopTimer() : startTimer());
  prefersReducedMotion.addEventListener?.('change', (event) => {
    if (event.matches) {
      paused = true;
      syncToggle();
      stopTimer();
    } else {
      syncToggle();
      if (!paused) startTimer();
    }
  });

  const lightbox = document.querySelector('[data-member-lightbox]');
  if (lightbox) {
    new MutationObserver(() => lightbox.open ? stopTimer() : startTimer())
      .observe(lightbox, { attributes: true, attributeFilter: ['open'] });
  }

  cards.forEach((card) => { const preload = new Image(); preload.src = card.dataset.src; });
  show(0);
  syncToggle();
  if (!paused) startTimer();
})();
