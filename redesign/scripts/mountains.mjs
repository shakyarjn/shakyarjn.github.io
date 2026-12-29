import sharp from "sharp";
import { mkdirSync } from "node:fs";
mkdirSync("public", { recursive: true });
const W = 1540,
  H = 1080;
const gaussian = (x) => Math.exp(-x * x);
function height(x, z) {
  const peak = (x0, z0, w, h, depth) => {
    const dx =
      (x - x0 + 0.048 * Math.sin(8 * z + 4 * x0) + 0.016 * Math.cos(24 * z)) /
      w;
    const dy = (z - z0) / depth;
    return h * Math.exp(-Math.pow(Math.hypot(dx, dy), 1.07));
  };
  const rough =
    Math.sin(x * 56 + z * 17) +
    0.55 * Math.sin(x * 91 - z * 23) +
    0.32 * Math.cos(x * 154 + z * 17) +
    0.2 * Math.sin(x * 296 - z * 38) +
    0.14 * Math.cos(x * 471 + z * 33);
  return (
    Math.max(
      peak(0.59, 0.29, 0.161, 546, 0.37),
      peak(0.38, 0.38, 0.148, 422, 0.3),
      peak(0.78, 0.27, 0.13, 384, 0.23),
      peak(0.28, 0.49, 0.14, 247, 0.32),
      peak(0.88, 0.51, 0.17, 206, 0.28),
    ) *
      (1 + 0.078 * rough) +
    120 *
      gaussian((z - 0.64 - 0.1 * Math.sin(8 * x)) / 0.18) *
      (1 + 0.32 * Math.sin(x * 9)) +
    74 * gaussian((z - 0.8) / 0.2) * (1 + 0.55 * Math.cos(11 * x + 5 * z))
  );
}
for (const dark of [true, false]) {
  const tone = dark ? "dark" : "light";
  let layers = [],
    horizon = new Array(W).fill(1e4);
  for (let layer = 0; layer < 3; layer++) {
    let data = Buffer.alloc(W * H * 4);
    const paint = (x, y, a, c) => {
      const i = (y * W + x) * 4;
      if (i < 0 || i + 4 > data.length || a * 255 < data[i + 3]) return;
      data[i] = dark ? 30 + 160 * c : 0;
      data[i + 1] = dark ? 192 + 63 * c : 95 + 53 * c;
      data[i + 2] = dark ? 181 + 63 * c : 101 + 42 * c;
      data[i + 3] = Math.min(255, a * 255);
    };
    for (let j = 179 - layer * 60; j >= 120 - layer * 60; j--) {
      const z = j / 180;
      for (let x = 0; x < W; x++) {
        const u = x / W,
          h = height(u, z),
          y = Math.round(565 + 412 * z - h + 19 * Math.sin(16 * u + 7 * z));
        if (y >= horizon[x]) continue;
        horizon[x] = y;
        const fade =
          Math.min(1, Math.max(0, (1 - Math.abs(u - 0.52) * 2.13) * 3.5)) *
          Math.min(1, (1 - z) * 5, z * 16);
        const light = Math.min(
          1,
          Math.max(
            0.07,
            0.32 + (0.54 * h) / 540 + (0.15 * (height(u + 0.001, z) - h)) / 3,
          ),
        );
        const a = fade * (0.28 + 0.66 * light);
        const dotted =
          Math.round((x - W * 0.52) / (1 + z * 0.3) + z * 85) % 9 === 0;
        if (j % 3 === 0) paint(x, y, a * 0.72, light);
        if (dotted) {
          for (let dx = -2; dx <= 2; dx++)
            for (let dy = -2; dy <= 2; dy++) {
              const r = Math.hypot(dx, dy);
              if (r < 2.4)
                paint(x + dx, y + dy, a * (r < 1.45 ? 1.24 : 0.38), light);
            }
        }
      }
    }
    const input = await sharp(data, {
      raw: { width: W, height: H, channels: 4 },
    })
      .webp({ lossless: true })
      .toBuffer();
    layers.push({ input });
    await sharp(input).toFile("public/" + tone + layer + ".webp");
  }
  await sharp({
    create: { width: W, height: H, channels: 4, background: "#00000000" },
  })
    .composite(layers)
    .png()
    .toBuffer()
    .then((buffer) =>
      sharp(buffer)
        .resize(780)
        .flatten({ background: dark ? "#080e13" : "#f8faf9" }).webp({ quality: 82 })
        .toFile("public/terrain-" + tone + ".webp"),
    );
}
