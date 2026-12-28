// filter buttons
const buttons = document.querySelectorAll('.filters button');
const works = document.querySelectorAll('.work');

function filterWork(type) {
  buttons.forEach((b) => b.classList.toggle('on', b.dataset.filter === type));
  works.forEach((w) => (w.hidden = type !== 'all' && w.dataset.type !== type));
}

buttons.forEach((b) => b.addEventListener('click', () => filterWork(b.dataset.filter)));

// clicking a "Things I grow" card jumps to that kind of work
document.querySelectorAll('.card').forEach((card, i) => {
  card.style.cursor = 'pointer';
  card.addEventListener('click', () => {
    filterWork(['ui', 'posters', 'video'][i]);
    document.querySelector('#selected').scrollIntoView({ behavior: 'smooth' });
  });
});

// copy email
const copy = document.querySelector('.copy');
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('adhithyamsathya@gmail.com');
    copy.textContent = 'Copied ✓';
  } catch {
    copy.textContent = 'Copy failed';
  }
  setTimeout(() => (copy.textContent = 'Copy'), 2000);
});

// highlight the nav link for the section on screen
const navLinks = document.querySelectorAll('nav .links a:not(.hire)');
const spots = ['about', 'work', 'contact'].map((id) => document.getElementById(id));

function spy() {
  let current = '';
  spots.forEach((s) => {
    if (s.getBoundingClientRect().top <= window.innerHeight * 0.4) current = s.id;
  });
  navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));
}

window.addEventListener('scroll', spy);
spy();