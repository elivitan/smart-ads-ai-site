'use strict';
document.querySelectorAll('.nav').forEach((nav) => {
  const toggle = nav.querySelector('.mobile-toggle');
  const links = nav.querySelector('.nav-links');
  if (!toggle || !links) return;
  const setOpen = (open) => {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
  links.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
});

//Interactive Catalog Size Filter on /pricing (uses data-catalog-size, never data-plan)
document.querySelectorAll('[data-catalog-size]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const size = Number(btn.getAttribute('data-catalog-size') || '200');
    document.querySelectorAll('[data-catalog-size]').forEach((b) => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    const thresholds = [
      { key: 'free', max: 3 },
      { key: 'starter', max: 25 },
      { key: 'pro', max: 200 },
      { key: 'premium', max: 1000 },
      { key: 'enterprise', max: 999999 }
    ];
    const matched = (thresholds.find((t) => t.max >= size) || thresholds[4]).key;
    document.querySelectorAll('.price-card[data-plan]').forEach((card) => {
      card.classList.toggle('matched', card.getAttribute('data-plan') === matched);
    });
  });
});
