const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '✕' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();
const words = ['Python learner.', 'SQL enthusiast.', 'Data explorer.', 'Problem solver.'];
let index = 0;
const word = document.getElementById('rotating-word');
setInterval(() => {
  index = (index + 1) % words.length;
  word.style.opacity = '0';
  setTimeout(() => { word.textContent = words[index]; word.style.opacity = '1'; }, 220);
}, 2200);
