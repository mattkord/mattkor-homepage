// Project filtering. To add new projects, duplicate a .project-card in index.html.
const filters = document.querySelectorAll('.filter');
const projectCards = document.querySelectorAll('.project-card');
filters.forEach(button => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    filters.forEach(b => {
      const active = b === button;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    projectCards.forEach(card => {
      card.hidden = selected !== 'all' && card.dataset.status !== selected;
    });
  });
});
document.getElementById('year').textContent = new Date().getFullYear();
