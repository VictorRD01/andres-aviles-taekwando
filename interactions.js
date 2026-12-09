const menu = document.querySelector('.menu-toggle');
const navigation = document.getElementById(menu.getAttribute('aria-controls'));
const mobile = window.matchMedia('(width < 768px)');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Cerrar navegación' : 'Abrir navegación');
  navigation.classList.toggle('open', open);
  navigation.inert = mobile.matches && !open;
}

setMenu(false);
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (link && mobile.matches) {
    const destination = document.getElementById(link.hash.slice(1));
    destination?.focus({ preventScroll: true });
    setMenu(false);
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
mobile.addEventListener('change', () => setMenu(false));

const questions = document.querySelectorAll('.faq-item button');
questions.forEach((question) => {
  question.addEventListener('click', () => {
    const opening = question.getAttribute('aria-expanded') === 'false';
    questions.forEach((button) => {
      const expanded = button === question && opening;
      button.setAttribute('aria-expanded', String(expanded));
      button.parentElement.classList.toggle('expanded', expanded);
      button.querySelector('span').textContent = expanded ? '−' : '+';
      document.getElementById(button.getAttribute('aria-controls')).inert = !expanded;
    });
  });
});
