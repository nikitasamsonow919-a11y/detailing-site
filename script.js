const toggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');

if (toggle && mobileNav) {
  toggle.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
    toggle.textContent = mobileNav.classList.contains('open') ? '×' : '☰';
  });
  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      toggle.textContent = '☰';
    });
  });
  document.addEventListener('click', (event) => {
    const isInside = mobileNav.contains(event.target) || toggle.contains(event.target);
    if (!isInside && mobileNav.classList.contains('open')) {
      mobileNav.classList.remove('open');
      toggle.textContent = '☰';
    }
  });
}