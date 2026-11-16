(() => {
  const root = document.documentElement;
  const base = root.dataset.base || '';

  // pen marks on hover: real circles and underlines traced from the notebook, a few variants each
  const variants = {
    underline: ['underline-1', 'underline-3', 'underline-4', 'underline-5'],
    circle: ['circle-1', 'circle-2', 'circle-3', 'circle-4']
  };
  document.querySelectorAll('[data-pen]').forEach((el, i) => {
    const v = variants[el.dataset.pen];
    if (!v) return;
    const img = new Image();
    img.className = 'scribble ' + el.dataset.pen;
    img.alt = '';
    img.setAttribute('aria-hidden', 'true');
    img.src = base + 'assets/hand/' + v[i % v.length] + '.svg';
    el.appendChild(img);
  });

  // current section in the menu
  const navLinks = [...document.querySelectorAll('[data-nav]')];
  const sections = [...document.querySelectorAll('[data-section]')];
  const setCurrent = () => {
    const line = innerHeight * 0.4;
    let current = sections[0];
    sections.forEach((s) => { if (s.getBoundingClientRect().top <= line) current = s; });
    if (innerHeight + scrollY >= document.body.scrollHeight - 4) current = sections[sections.length - 1];
    navLinks.forEach((a) => {
      if (a.getAttribute('href') === '#' + current.id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { setCurrent(); ticking = false; });
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  setCurrent();

  // phone menu
  const btn = document.getElementById('menuBtn');
  const rail = document.getElementById('rail');
  const label = btn && btn.querySelector('.dock-label');
  const setMenu = (open) => {
    root.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', String(open));
    if (label) label.textContent = open ? btn.dataset.close : btn.dataset.open;
  };
  if (btn) {
    btn.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
    rail.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    document.querySelectorAll('.dock .btn').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  }
})();
