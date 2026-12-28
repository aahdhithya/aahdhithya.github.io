const sky = document.querySelector('.sky');

// bubbles
const pics = ['bubble1', 'bubble2', 'bubble-cluster'];

for (let i = 0; i < 14; i++) {
  const bubble = document.createElement('img');
  bubble.src = `images/${pics[i % 3]}.png`;
  bubble.alt = '';
  bubble.className = 'bubble';
  bubble.style.width = `${10 + Math.random() * 38}px`;
  bubble.style.left = `${Math.random() * 95}%`;
  bubble.style.animationDuration = `${9 + Math.random() * 12}s`;
  bubble.style.animationDelay = `-${Math.random() * 20}s`;
  bubble.addEventListener('mouseenter', () => bubble.classList.add('popped'));
  bubble.addEventListener('animationiteration', () => bubble.classList.remove('popped'));
  sky.appendChild(bubble);
}

// butterflies
const shapes = [
  'M50 38C35 0 2 0 4 22C6 38 25 42 50 40C22 42 8 55 18 70C30 82 46 62 50 44Z',
  'M50 38C38 14 18 2 0 4C4 26 20 40 50 41C30 44 20 56 24 66C34 74 47 58 50 46Z',
  'M50 38C36 6 6 2 3 16C10 34 28 40 50 40C28 42 16 52 22 62L32 64C28 72 24 78 28 79C36 76 44 62 50 44Z'
];
const looks = [
  { a: '#fd949c', b: '#fdf7b8', size: 34, shape: 0 }, // follows the pointer
  { a: '#beea92', b: '#ebfd2d', size: 34, shape: 1 },
  { a: '#faaccf', b: '#faf8c6', size: 30, shape: 2 },
  { a: '#e1f2f9', b: '#f7b772', size: 26, shape: 1 }
];
const mouse = { x: window.innerWidth * 0.68, y: window.innerHeight * 0.45 };

window.addEventListener('pointermove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

const randomSpot = () => ({
  x: Math.random() * window.innerWidth * 0.9,
  y: window.innerHeight * (0.15 + Math.random() * 0.65)
});

const butterflies = looks.map((look, i) => {
  const el = document.createElement('div');
  el.className = 'butterfly';
  el.style.width = `${look.size}px`;

  const speed = 0.2 + Math.random() * 0.12;
  const wing = (side) => `
    <svg class="wing ${side}" viewBox="0 0 50 80" preserveAspectRatio="none"
         style="animation-duration:${speed}s">
      <linearGradient id="g${i}${side}">
        <stop offset="0" stop-color="${side === 'l' ? look.b : look.a}"/>
        <stop offset="1" stop-color="${side === 'l' ? look.a : look.b}"/>
      </linearGradient>
      <path d="${shapes[look.shape]}" fill="url(#g${i}${side})"
            ${side === 'r' ? 'transform="matrix(-1 0 0 1 50 0)"' : ''}/>
    </svg>`;

  el.innerHTML = `<div class="tilt">${wing('l')}${wing('r')}<span class="body"></span></div>`;
  sky.appendChild(el);

  // the follower starts right at its spot so it's visible straight away
  const start = i === 0 ? { x: mouse.x, y: mouse.y } : randomSpot();
  return { el, ...start, vx: 0, vy: 0, target: randomSpot() };
});

// glitter behind the follower
let lastSparkle = 0;

function sparkle(x, y) {
  const s = document.createElement('span');
  s.className = 'sparkle';
  s.textContent = '✦';
  s.style.left = `${x + (Math.random() - 0.5) * 22}px`;
  s.style.top = `${y + (Math.random() - 0.5) * 22}px`;
  s.style.fontSize = `${7 + Math.random() * 9}px`;
  s.addEventListener('animationend', () => s.remove());
  sky.appendChild(s);
}

function fly(time) {
  butterflies.forEach((b, i) => {
    if (i > 0 && Math.random() < 0.008) b.target = randomSpot();
    const goal = i === 0 ? mouse : b.target;

    // the follower pulls harder, so it keeps up with the pointer
    const pull = i === 0 ? 0.008 : 0.0012;
    const drag = i === 0 ? 0.87 : 0.95;

    b.vx = (b.vx + (goal.x - b.x) * pull) * drag + (Math.random() - 0.5) * 0.5;
    b.vy = (b.vy + (goal.y - b.y) * pull) * drag + (Math.random() - 0.5) * 0.5;
    b.x += b.vx;
    b.y += b.vy;

    const bob = Math.sin(time / 110 + i * 2) * 5;
    const lean = Math.max(-40, Math.min(40, b.vx * 6));
    b.el.style.translate = `${b.x - looks[i].size / 2}px ${b.y + bob}px`;
    b.el.style.rotate = `${lean}deg`;

    if (i === 0 && Math.hypot(b.vx, b.vy) > 1 && time - lastSparkle > 45) {
      sparkle(b.x, b.y + bob + 10);
      lastSparkle = time;
    }
  });
  requestAnimationFrame(fly);
}
requestAnimationFrame(fly);

// nav + scrolling up into the sky
const nav = document.querySelector('nav');
const camera = document.querySelector('.camera');
const stop2 = document.querySelector('.stop2');

window.addEventListener('scroll', () => {
  if (!camera) return;
  nav.classList.toggle('scrolled', window.scrollY > window.innerHeight * 0.5);

  const step = window.scrollY / window.innerHeight;
  camera.style.transform = `translateY(${Math.min(step, 1) * 100}%)`;

  const light = Math.max(0, Math.min(step - 1, 1));
  stop2.style.setProperty('--light', light);
  nav.classList.toggle('dark', step > 1.5);
  sky.classList.toggle('calm', step > 2.3);
}); window.addEventListener('load', () => window.dispatchEvent(new Event('scroll')));
// cards float in
const watcher = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('show');
  });
}, { threshold: 0.3 });

document.querySelectorAll('.card').forEach((card) => watcher.observe(card));
