// Створює іконки з бейджами DEV та PREVIEW з ваших базових іконок
const fs = require("fs");
const sharp = require("sharp");

const dir = "assets/images";
const variants = [["dev", "DEV", "#f97316"], ["preview", "PREVIEW", "#2563eb"]];

const badge = (w, h, text, color, y, k) => Buffer.from(
  `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
    <rect x="${w * (0.5 - 0.26 * k)}" y="${h * y}" width="${w * 0.52 * k}" height="${h * 0.14 * k}" rx="${h * 0.04 * k}" fill="${color}"/>
    <text x="${w / 2}" y="${h * (y + 0.103 * k)}" font-family="Arial, sans-serif" font-weight="bold"
      font-size="${h * 0.092 * k}" text-anchor="middle" fill="#fff">${text}</text>
  </svg>`
);

(async () => {
  fs.mkdirSync(`${dir}/icons`, { recursive: true });
  for (const [suffix, text, color] of variants) {
    // y: для adaptive icon бейдж тримаємо в безпечній зоні
    for (const [name, y, k] of [["icon", 0.8, 1], ["android-icon-foreground", 0.64, 0.76]]) {
      const src = `${dir}/${name}.png`;
      const { width, height } = await sharp(src).metadata();
      const out = `${dir}/icons/${name}-${suffix}.png`;
      await sharp(src).composite([{ input: badge(width, height, text, color, y, k) }]).png().toFile(out);
      console.log("✓", out);
    }
  }
})().catch((e) => { console.error(e.message); process.exit(1); });
