// Draws the blue folds behind the page: a wave pattern turned into light and shadow.
const colors = [[2, 7, 42], [5, 18, 110], [14, 48, 214], [48, 108, 255], [150, 192, 255], [238, 245, 255]] as const;
const maxPixels = 320_000; // drawn small and stretched, so big screens stay fast

const canvas = document.querySelector<HTMLCanvasElement>('#wallpaper');
const context = canvas?.getContext('2d');

function draw() {
  if (!canvas || !context) return;
  const { clientWidth: width, clientHeight: height } = canvas;
  const scale = Math.min(0.6, Math.sqrt(maxPixels / (width * height)));
  const w = (canvas.width = Math.round(width * scale));
  const h = (canvas.height = Math.round(height * scale));
  const aspect = width / height;
  const portrait = aspect < 1;
  const image = context.createImageData(w, h);
  let i = 0;

  for (let row = 0; row < h; row++) {
    for (let col = 0; col < w; col++) {
      const u = (col / w) * aspect * 1.15 + (portrait ? 1.1 : 0);
      const v = (row / h) * 1.15;
      const a = u * 0.82 + v * 0.57;
      const b = v * 0.82 - u * 0.57;
      const bend = b * 2.3 + 0.55 * Math.sin(a * 2.1 + 0.6) + 0.28 * Math.sin(a * 3.7 - b * 2.2 + 2);
      const wave = bend * 2.1 + 0.5 * Math.sin(a * 1.3 + bend * 1.4);
      const fold = Math.floor(wave);
      const across = wave - fold;
      const light = across < 0.93 ? (across / 0.93) ** 1.9 : 1 - (across - 0.93) / 0.07;
      // Darker on the left, so the text is easy to read
      const fade = Math.min(1, Math.max(0, (col / w - (portrait ? -0.3 : 0.18)) / 0.6));
      const shade = 0.62 + 0.38 * Math.sin(a * 2.6 + fold * 1.7);
      const tone = Math.min(4.99, Math.max(0, (0.05 + light * shade * fade * (portrait ? 0.62 : 0.98)) * 4.99));
      const from = colors[Math.floor(tone)]!;
      const to = colors[Math.floor(tone) + 1]!;
      const mix = tone % 1;
      for (let c = 0; c < 3; c++) image.data[i++] = from[c]! + (to[c]! - from[c]!) * mix;
      image.data[i++] = 255;
    }
  }
  context.putImageData(image, 0, 0);
}

draw();
let timer = 0;
addEventListener('resize', () => {
  clearTimeout(timer);
  timer = window.setTimeout(draw, 120);
});
