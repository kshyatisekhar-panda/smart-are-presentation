const deck = document.getElementById('deck');
const slides = [...deck.querySelectorAll('section')];
const back = document.getElementById('back');
const forward = document.getElementById('forward');
let current = 0;

function show(index) {
  current = Math.max(0, Math.min(slides.length - 1, index));
  slides.forEach((slide, i) => slide.classList.toggle('current', i === current));
  document.getElementById('count').textContent = `${current + 1} of ${slides.length}`;
  back.disabled = current === 0;
  forward.disabled = current === slides.length - 1;
  history.replaceState(null, '', `#${current + 1}`);
}

function fit() {
  deck.style.transform = `scale(${Math.min(innerWidth / 1920, innerHeight / 1080)})`;
}

back.addEventListener('click', () => show(current - 1));
forward.addEventListener('click', () => show(current + 1));
addEventListener('resize', fit);
addEventListener('hashchange', () => show(Number(location.hash.slice(1)) - 1 || 0));

addEventListener('keydown', event => {
  if (event.target.closest('button, a') && [' ', 'Enter'].includes(event.key)) return;
  if (['ArrowRight', 'PageDown', ' '].includes(event.key)) show(current + 1);
  else if (['ArrowLeft', 'PageUp'].includes(event.key)) show(current - 1);
  else if (event.key === 'Home') show(0);
  else if (event.key === 'End') show(slides.length - 1);
  else if (event.key === 'f') document.documentElement.requestFullscreen?.();
});

let startX = 0;
addEventListener('touchstart', event => { startX = event.touches[0].clientX; }, { passive: true });
addEventListener('touchend', event => {
  const moved = event.changedTouches[0].clientX - startX;
  if (Math.abs(moved) > 50) show(current + (moved < 0 ? 1 : -1));
});

// The controls show while the mouse moves.
let hide;
addEventListener('mousemove', () => {
  document.body.classList.add('moving');
  clearTimeout(hide);
  hide = setTimeout(() => document.body.classList.remove('moving'), 1500);
});

fit();
show(Number(location.hash.slice(1)) - 1 || 0);
