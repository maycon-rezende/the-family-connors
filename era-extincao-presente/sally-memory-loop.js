(() => {
  'use strict';

  const album = document.querySelector('#presente.member-photo-album');
  const grid = album?.querySelector('.member-photo-grid');
  const cards = [...(album?.querySelectorAll('[data-member-photo]') || [])];
  if (!album || !grid || !cards.length) return;

  const section = document.createElement('section');
  section.className = 'sally-memory-archive';
  section.setAttribute('aria-labelledby', 'sally-memory-sequence-title');
  section.innerHTML = `
    <header class="sally-memory-archive__header">
      <span>ARQUIVO SW-07 // SEQUÊNCIA DE REGISTROS</span>
      <h2 id="sally-memory-sequence-title">Memórias em<br /><em>movimento.</em></h2>
      <p>Sete fragmentos do presente de Sally, alternados como quadros de uma ocorrência ainda em aberto. Abra qualquer registro para vê-lo em tamanho completo.</p>
    </header>
    <div class="sally-carousel" data-sally-carousel>
      <div class="sally-viewport"></div>
      <div class="sally-controls">
        <button type="button" data-sally-prev aria-label="Registro anterior">←</button>
        <button type="button" data-sally-toggle aria-pressed="false">Ⅱ PAUSAR</button>
        <div><span data-sally-current>01</span><i aria-hidden="true"></i><span data-sally-total></span></div>
        <button type="button" data-sally-next aria-label="Próximo registro">→</button>
      </div>
    </div>`;

  const viewport = section.querySelector('.sally-viewport');
  section.querySelector('[data-sally-total]').textContent = String(cards.length).padStart(2, '0');

  cards.forEach((card, index) => {
    const thumbnail = card.querySelector('img');
    const caption = card.querySelector('.member-photo-card__caption b')?.textContent.trim() || `Registro ${index + 1}`;
    const serial = card.querySelector('.member-photo-card__caption small')?.textContent.trim() || `SW-07.${index + 1}`;
    const slide = document.createElement('figure');
    slide.className = `sally-slide${index === 0 ? ' is-active' : ''}`;
    slide.dataset.sallySlide = '';
    slide.setAttribute('aria-hidden', String(index !== 0));

    const image = document.createElement('img');
    image.src = card.dataset.src;
    image.alt = thumbnail?.alt || caption;
    if (index > 0) image.loading = 'lazy';

    const figcaption = document.createElement('figcaption');
    const id = document.createElement('span');
    id.textContent = `${serial} // ARQUIVO PRESENTE`;
    const title = document.createElement('b');
    title.textContent = caption;
    const open = document.createElement('button');
    open.type = 'button';
    open.textContent = 'ABRIR REGISTRO ↗';
    open.setAttribute('aria-label', `Ampliar fotografia: ${caption}`);
    open.addEventListener('click', () => card.click());

    figcaption.append(id, title, open);
    slide.append(image, figcaption);
    viewport.append(slide);
  });

  grid.before(section);

  const lightbox = document.querySelector('[data-member-lightbox]');
  if (lightbox) {
    const announce = () => window.dispatchEvent(new Event(lightbox.open ? 'sally:hold-sequence' : 'sally:resume-sequence'));
    new MutationObserver(announce).observe(lightbox, { attributes: true, attributeFilter: ['open'] });
  }
})();
