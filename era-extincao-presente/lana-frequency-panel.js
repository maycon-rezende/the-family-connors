(() => {
  const radio = document.querySelector('[data-lana-radio]');
  if (!radio) return;

  const tabs = [...radio.querySelectorAll('[role="tab"][data-lana-channel]')];
  const panels = [...radio.querySelectorAll('[role="tabpanel"][data-lana-transmission]')];
  const status = radio.querySelector('[data-lana-radio-status]');
  const tablist = radio.querySelector('[role="tablist"]');
  if (!tabs.length || !panels.length || !status || !tablist) return;

  let animationFrame = 0;

  const tune = (tab, moveFocus = false) => {
    const targetId = tab.getAttribute('aria-controls');
    const activePanel = panels.find((panel) => panel.id === targetId);
    if (!activePanel) return;

    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });

    panels.forEach((panel) => {
      const selected = panel === activePanel;
      panel.hidden = !selected;
      panel.classList.remove('is-tuning');
    });

    const channel = tab.id.match(/\d+$/)?.[0] || '01';
    status.textContent = `SINAL SINTONIZADO // CANAL ${channel}`;
    window.cancelAnimationFrame(animationFrame);
    animationFrame = window.requestAnimationFrame(() => activePanel.classList.add('is-tuning'));
    if (moveFocus) tab.focus();
  };

  tabs.forEach((tab) => tab.addEventListener('click', () => tune(tab)));
  tablist.addEventListener('keydown', (event) => {
    const currentIndex = tabs.indexOf(document.activeElement);
    if (currentIndex < 0) return;

    let nextIndex = currentIndex;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (currentIndex + 1) % tabs.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = tabs.length - 1;
    else return;

    event.preventDefault();
    tune(tabs[nextIndex], true);
  });

  tune(tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') || tabs[0]);
})();
