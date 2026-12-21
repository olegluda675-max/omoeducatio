(() => {
  'use strict';
  const guide = document.getElementById('sfpp-guide');
  if (!guide) return;
  const launcher = guide.querySelector('summary');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  launcher.classList.add('sfpp-guide-intro');
  launcher.addEventListener('click', () => launcher.classList.remove('sfpp-guide-intro'), { once: true });
  let last = null;
  let timer = 0;
  guide.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !guide.open) return;
    event.preventDefault();
    guide.open = false;
    launcher.focus();
  });
  for (const button of guide.querySelectorAll('[data-sfpp-guide-target]')) {
    const target = document.getElementById(button.dataset.sfppGuideTarget);
    if (!target) continue;
    const focusTarget = target.querySelector('a[href], button:not([disabled])') || target;
    button.hidden = false;
    button.addEventListener('click', () => {
      if (last) last.classList.remove('sfpp-guide-spot');
      window.clearTimeout(timer);
      guide.open = false;
      target.classList.add('sfpp-guide-spot');
      last = target;
      if (focusTarget === target) target.setAttribute('tabindex', '-1');
      focusTarget.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'center', behavior: reducedMotion.matches ? 'instant' : 'smooth' });
      timer = window.setTimeout(() => target.classList.remove('sfpp-guide-spot'), 3800);
    });
  }
})();
