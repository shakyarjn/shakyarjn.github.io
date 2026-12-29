const canvas = document.querySelector("canvas")!;
const ctx = canvas.getContext("2d");
if (ctx && canvas.clientWidth < 580) {
  canvas.width = 924;
  canvas.height = 648;
  ctx.scale(0.6, 0.6);
}
const button = document.querySelector<HTMLButtonElement>(".pause")!;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let paused = false,
  visible = false,
  frame = 0,
  dx = 0,
  dy = 0,
  x = 0,
  y = 0,
  last = 0,
  t = 0,
  revision = 0;
let layers: HTMLImageElement[] = [];
function draw(now: number) {
  if (!ctx || paused || reduced.matches || !visible || layers.length !== 3)
    return;
  frame = requestAnimationFrame(draw);
  if (now - last < 40) return;
  t += Math.min(80, now - last) / 1000;
  last = now;
  x += (dx - x) * 0.08;
  y += (dy - y) * 0.08;
  ctx.clearRect(0, 0, 1540, 1080);
  layers.forEach((layer, i) =>
    ctx.drawImage(
      layer,
      Math.sin(t * 0.4 + i * 0.16) * 10 + x * (i + 1) * 6,
      Math.cos(t * 0.6 + i * 0.1) * 9 + y * (i + 1) * 4,
    ),
  );
  canvas.classList.add("ready");
}
function play() {
  cancelAnimationFrame(frame);
  draw(performance.now() + 45);
}
async function load() {
  const id = ++revision;
  const tone = getComputedStyle(document.documentElement).colorScheme;
  canvas.classList.remove("ready");
  layers = [];
  button.hidden = true;
  if (!ctx || reduced.matches) return;
  const imgs = [0, 1, 2].map((i) => {
    const img = new Image();
    img.fetchPriority = "low";
    img.src = "/" + tone + i + ".webp";
    return img;
  });
  try {
    await Promise.all(imgs.map((img) => img.decode()));
  } catch {
    return;
  }
  if (id !== revision) return;
  layers = imgs;
  button.hidden = false;
  play();
}
canvas.onpointermove = (e) => {
  dx = e.offsetX / canvas.clientWidth - 0.5;
  dy = e.offsetY / canvas.clientHeight - 0.5;
};
canvas.onpointerleave = () => {
  dx = dy = 0;
};
button.onclick = () => {
  paused = !paused;
  button.textContent = paused ? "▶" : "Ⅱ";
  button.setAttribute(
    "aria-label",
    paused ? "Play animation" : "Pause animation",
  );
  play();
};
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  play();
}).observe(canvas);
reduced.onchange = load;
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", load);
window.addEventListener("repaint", load);
if (document.readyState === "complete") load();
else window.addEventListener("load", load, { once: true });
export {};
