const button = document.querySelector('#motion');
const pause = button.textContent;
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  button.hidden = false;
  button.addEventListener('click', () => {
    const still = document.body.classList.toggle('still');
    button.textContent = still ? button.dataset.play : pause;
  });
}

const menu = document.querySelector('.languages');
document.addEventListener('click', ({ target }) => {
  menu.open = menu.open && menu.contains(target);
});
menu.addEventListener('keydown', ({ key }) => {
  if (key === 'Escape') {
    menu.open = false;
    menu.firstElementChild.focus();
  }
});
