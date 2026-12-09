const menu = document.querySelector('.menu-toggle');
const navigation = document.getElementById(menu.getAttribute('aria-controls'));

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Cerrar navegación' : 'Abrir navegación');
  navigation.classList.toggle('open', open);
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
window.matchMedia('(min-width: 768px)').addEventListener('change', () => setMenu(false));

const questions = document.querySelectorAll('.faq-item button');
questions.forEach((question) => {
  question.addEventListener('click', () => {
    const opening = question.getAttribute('aria-expanded') === 'false';
    questions.forEach((button) => {
      const expanded = button === question && opening;
      button.setAttribute('aria-expanded', String(expanded));
      button.parentElement.classList.toggle('expanded', expanded);
      button.querySelector('span').textContent = expanded ? '−' : '+';
      document.getElementById(button.getAttribute('aria-controls')).hidden = !expanded;
    });
  });
});
