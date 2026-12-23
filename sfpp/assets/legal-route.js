(() => {
  const buttons = document.querySelectorAll('.folio-toggle');
  const close = (btn) => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    const name = (btn.getAttribute('aria-label') || '').replace(/^(Раскрыть|Свернуть): /, '');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Раскрыть: ' + name);
    if (panel) panel.hidden = true;
    btn.closest('.folio-step')?.classList.remove('is-open');
  };
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      const name = (btn.getAttribute('aria-label') || '').replace(/^(Раскрыть|Свернуть): /, '');
      buttons.forEach(close);
      if (!open && panel) {
        btn.setAttribute('aria-expanded', 'true');
        btn.setAttribute('aria-label', 'Свернуть: ' + name);
        panel.hidden = false;
        btn.closest('.folio-step')?.classList.add('is-open');
      }
    });
  });
})();
