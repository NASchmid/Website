const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-navigation');
if (menu && nav) {
  document.documentElement.classList.add('menu-ready');
  const setOpen = open => {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('active', open);
  };
  menu.addEventListener('click', () => setOpen(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      menu.focus();
    }
  });
  nav.addEventListener('click', event => { if (event.target.closest('a')) setOpen(false); });
  document.addEventListener('click', event => {
    if (!event.target.closest('header')) setOpen(false);
  });
  window.matchMedia('(max-width: 600px)').addEventListener('change', () => setOpen(false));
}
