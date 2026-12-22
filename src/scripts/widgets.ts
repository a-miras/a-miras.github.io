// The clock, the Nestor demo, and dragging.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

for (const clock of document.querySelectorAll('.w-clock')) {
  const turn = (hand: string, degrees: number) =>
    clock.querySelector(hand)?.setAttribute('transform', `rotate(${degrees} 50 50)`);
  const time = new Intl.DateTimeFormat('en-GB', { timeZone: 'America/New_York', timeStyle: 'medium' });
  const tick = () => {
    const [h = 0, m = 0, s = 0] = time.format(new Date()).split(':').map(Number);
    turn('.hour', h * 30 + m / 2);
    turn('.minute', m * 6);
    turn('.second', reducedMotion ? 0 : s * 6);
  };
  tick();
  setInterval(tick, 1000);
}

for (const widget of document.querySelectorAll('.w-nestor')) {
  const button = widget.querySelector('button');
  const message = widget.querySelector('.message');
  let timer = 0;
  const toggle = () => {
    clearTimeout(timer);
    const on = widget.classList.toggle('on');
    if (message) message.textContent = on ? 'Listening...' : 'Saved as a post, with your stops pinned';
    if (on) timer = window.setTimeout(toggle, 3200);
  };
  button?.addEventListener('click', toggle);
}

// Drag with a mouse or pen, or focus a widget and use the arrow keys. Off on small
// screens, where dragging would get in the way of scrolling.
const wide = matchMedia('(min-width: 901px)');
const margin = 6;
let front = 20;

for (const widget of document.querySelectorAll<HTMLElement>('.w')) {
  let x = 0;
  let y = 0;
  let grab: { x: number; y: number } | null = null;

  const move = (nextX: number, nextY: number) => {
    const box = widget.getBoundingClientRect();
    const left = box.left - x;
    const above = box.top + scrollY - y;
    const page = document.documentElement;
    x = Math.min(page.clientWidth - box.width - margin - left, Math.max(margin - left, nextX));
    y = Math.min(page.scrollHeight - box.height - margin - above, Math.max(margin - above, nextY));
    widget.style.zIndex = String(++front);
    widget.style.translate = `${x}px ${y}px`;
  };

  widget.addEventListener('pointerdown', (e) => {
    if (!wide.matches || e.button !== 0 || (e.target as Element).closest('button')) return;
    grab = { x: e.clientX - x, y: e.clientY - y };
    widget.setPointerCapture(e.pointerId);
  });
  widget.addEventListener('pointermove', (e) => {
    if (grab) move(e.clientX - grab.x, e.clientY - grab.y);
  });
  for (const end of ['pointerup', 'pointercancel']) widget.addEventListener(end, () => (grab = null));

  widget.addEventListener('keydown', (e) => {
    const step = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] }[e.key];
    if (!step || !wide.matches || e.target !== widget) return;
    e.preventDefault();
    move(x + step[0]!, y + step[1]!);
  });
  wide.addEventListener('change', () => {
    x = y = 0;
    widget.style.translate = '';
  });
}
