const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
const mobile = window.matchMedia('(max-width: 700px)');
const navLinks = [...nav.querySelectorAll('a')];

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.hidden = mobile.matches && !open;
}

function syncMenu() {
  menu.hidden = !mobile.matches;
  setMenu(false);
}

function markLocation() {
  const section = window.location.hash || '#home';
  for (const link of navLinks) {
    if (link.hash === section) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

menu.addEventListener('click', () => setMenu(nav.hidden));
nav.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (link && mobile.matches) {
    setMenu(false);
    const section = document.querySelector(link.hash);
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobile.matches && !nav.hidden) {
    setMenu(false);
    menu.focus();
  }
});
mobile.addEventListener('change', syncMenu);
window.addEventListener('hashchange', markLocation);
syncMenu();
markLocation();

const copyButton = document.querySelector('.copy');
const emailLink = document.querySelector('.email');
const status = document.querySelector('.copy-status');

if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    status.textContent = '';
    try {
      await navigator.clipboard.writeText(emailLink.getAttribute('href').slice('mailto:'.length));
      status.textContent = '已複製電子郵件地址。';
    } catch {
      status.textContent = '無法自動複製，請手動選取上方地址。';
    }
  });
}
