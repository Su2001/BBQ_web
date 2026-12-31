const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-nav');
const styleSelect = document.querySelector('#style-select');
const themeStylesheet = document.querySelector('#theme-stylesheet');

styleSelect.addEventListener('change', () => {
  if (styleSelect.value) {
    themeStylesheet.setAttribute('href', themeStylesheet.dataset.styleRoot + styleSelect.value);
  } else {
    themeStylesheet.removeAttribute('href');
  }
});

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
  mobileMenu.hidden = isOpen;
});

mobileMenu.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menu');
    mobileMenu.hidden = true;
  }
});
