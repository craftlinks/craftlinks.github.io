const root = document.documentElement;
const theme = document.querySelector('#theme');
function showLabel() {
  theme.textContent = root.dataset.theme === 'dark' ? 'Light' : 'Dark';
}
showLabel();
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('craftlinks-theme', root.dataset.theme); } catch {}
  showLabel();
});

for (const figure of document.querySelectorAll('[data-switch]')) {
  const buttons = [...figure.querySelectorAll('button')];
  const frames = figure.querySelectorAll('img');
  const descriptions = figure.querySelectorAll('.controls p span');
  function choose(index) {
    figure.dataset.index = index;
    buttons.forEach((button, i) => {
      button.setAttribute('aria-pressed', i === index);
      frames[i].hidden = descriptions[i].hidden = i !== index;
    });
  }
  buttons.forEach((button, i) => {
    button.addEventListener('click', () => choose(i));
    button.addEventListener('keydown', e => {
      if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length;
      choose(next);
      buttons[next].focus();
    });
  });
}
