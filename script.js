(() => {
  const root = document.documentElement;
  const theme = document.getElementById('theme-toggle');
  const menu = document.querySelector('.menu-toggle');
  const nav = document.getElementById('navigation');
  let saved = null;
  try { saved = localStorage.getItem('academic-theme'); } catch {}
  const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  function setTheme(value, persist = true) {
    root.dataset.theme = value;
    const dark = value === 'dark';
    theme.querySelector('span').textContent = dark ? '☀' : '☾';
    theme.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    if (persist) try { localStorage.setItem('academic-theme', value); } catch {}
  }
  setTheme(saved === 'dark' || saved === 'light' ? saved : preferred, false);
  theme.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.textContent = open ? '×' : '☰';
  }
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });
  window.matchMedia('(min-width: 801px)').addEventListener('change', e => { if (e.matches) setMenu(false); });
  const links = [...nav.querySelectorAll('a')];
  function updateActive() {
    let current = links[0];
    for (const link of links) {
      const section = document.querySelector(link.getAttribute('href'));
      if (link.getClientRects().length && section.getBoundingClientRect().top <= 150 && section.getBoundingClientRect().top >= document.querySelector(current.getAttribute('href')).getBoundingClientRect().top) current = link;
    }
    links.forEach(link => {
      const active = link === current;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', updateActive, {passive: true});
  updateActive();
})();
