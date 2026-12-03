(() => {
  'use strict';

  if (!document.body.hasAttribute('data-lana-signal')) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sweep = document.createElement('span');
  sweep.className = 'lana-signal-sweep';
  sweep.setAttribute('aria-hidden', 'true');
  document.body.append(sweep);

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!finePointer) return;

  document.documentElement.classList.add('lana-cursor-enabled');
  const cursor = document.createElement('span');
  cursor.className = 'lana-custom-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.innerHTML = '<span class="lana-custom-cursor__ring"></span><span class="lana-custom-cursor__dot"></span>';
  document.body.append(cursor);

  let x = innerWidth / 2;
  let y = innerHeight / 2;
  let ringX = x;
  let ringY = y;
  let lastTraceAt = 0;
  let lastTraceX = x;
  let lastTraceY = y;
  let visible = false;

  const render = () => {
    const easing = reducedMotion ? 1 : .2;
    ringX += (x - ringX) * easing;
    ringY += (y - ringY) * easing;
    cursor.style.transform = `translate3d(${ringX - 23}px, ${ringY - 23}px, 0)`;
    if (!reducedMotion) requestAnimationFrame(render);
  };

  const addTrace = (now) => {
    if (reducedMotion || now - lastTraceAt < 54 || Math.hypot(x - lastTraceX, y - lastTraceY) < 20) return;
    lastTraceAt = now;
    lastTraceX = x;
    lastTraceY = y;
    const trace = document.createElement('i');
    trace.className = 'lana-signal-trace';
    trace.setAttribute('aria-hidden', 'true');
    trace.style.left = `${x}px`;
    trace.style.top = `${y}px`;
    document.body.append(trace);
    trace.addEventListener('animationend', () => trace.remove(), { once: true });
  };

  document.addEventListener('pointermove', (event) => {
    x = event.clientX;
    y = event.clientY;
    cursor.classList.add('is-visible');
    if (!visible) {
      visible = true;
      if (reducedMotion) render();
    }
    addTrace(performance.now());
  }, { passive: true });

  document.addEventListener('pointerover', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    cursor.classList.toggle('is-interactive', Boolean(target?.closest('a, button, [role="button"]')));
  });
  document.addEventListener('pointerdown', () => cursor.classList.add('is-pressed'));
  document.addEventListener('pointerup', () => cursor.classList.remove('is-pressed'));
  document.addEventListener('pointerleave', () => cursor.classList.remove('is-visible'));
  window.addEventListener('blur', () => cursor.classList.remove('is-visible'));

  if (!reducedMotion) requestAnimationFrame(render);
})();
