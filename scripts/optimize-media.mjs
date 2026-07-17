import sharp from "sharp";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const logoDir = path.join(root, "public", "images", "logo");
const projectsDir = path.join(root, "public", "images", "projects");
const servicesDir = path.join(root, "public", "images", "services");

await mkdir(path.join(root, "app"), { recursive: true });

const logoInput = path.join(logoDir, "jcd-logo-original.png");
const { data, info } = await sharp(logoInput).ensureAlpha().raw().toBuffer({ resolveWithObject: true });

for (let i = 0; i < data.length; i += 4) {
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];
  const whiteness = Math.min(r, g, b);
  if (whiteness > 246) data[i + 3] = 0;
  else if (whiteness > 224 && Math.max(r, g, b) - whiteness < 16) {
    data[i + 3] = Math.round(((246 - whiteness) / 22) * 255);
  }
}

const transparentLogo = sharp(data, { raw: info }).trim({ background: { r: 255, g: 255, b: 255, alpha: 0 } });
await transparentLogo.clone().png({ compressionLevel: 9 }).toFile(path.join(logoDir, "jcd-logo-transparent.png"));
await transparentLogo.clone().resize({ width: 720, withoutEnlargement: true }).webp({ quality: 92, alphaQuality: 100 }).toFile(path.join(logoDir, "jcd-logo.webp"));
await transparentLogo.clone().resize(256, 256, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(path.join(root, "app", "icon.png"));

const conversions = [
  ["jcd-estructura-techo-original.jpg", "jcd-estructura-techo.webp"],
  ["jcd-muro-bloques-original.jpg", "jcd-muro-bloques.webp"],
  ["jcd-cubierta-metalica-original.jpg", "jcd-cubierta-metalica.webp"],
  ["jcd-cimentacion-original.jpg", "jcd-cimentacion.webp"],
  ["jcd-interior-terminado-original.jpg", "jcd-interior-terminado.webp"],
];

for (const [input, output] of conversions) {
  await sharp(path.join(projectsDir, input))
    .rotate()
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 84 })
    .toFile(path.join(projectsDir, output));
}

for (const filename of [
  "referencia-carpinteria.jpg",
  "referencia-electricidad.jpg",
  "referencia-fontaneria.jpg",
  "referencia-soldadura.jpg",
  "referencia-gypsum.jpg",
]) {
  await sharp(path.join(servicesDir, filename))
    .rotate()
    .resize({ width: 1400, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(path.join(servicesDir, filename.replace(".jpg", ".webp")));
}

await sharp(path.join(projectsDir, "jcd-interior-terminado-original.jpg"))
  .resize(1280, 720, { fit: "cover" })
  .webp({ quality: 84 })
  .toFile(path.join(root, "public", "video", "jcd-remodelacion-poster.webp"));

const logoPng = await readFile(path.join(logoDir, "jcd-logo-transparent.png"));
const ogLogo = await sharp(logoPng).resize({ width: 430, height: 330, fit: "inside" }).png().toBuffer();
await sharp(path.join(projectsDir, "jcd-estructura-techo-original.jpg"))
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .composite([
    { input: Buffer.from('<svg width="1200" height="630"><defs><linearGradient id="g" x1="0" x2="1"><stop stop-color="#050505" stop-opacity=".96"/><stop offset="1" stop-color="#050505" stop-opacity=".35"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/><rect x="76" y="510" width="330" height="8" rx="4" fill="#e32119"/></svg>') },
    { input: ogLogo, top: 128, left: 78, gravity: "northwest", blend: "over" },
  ])
  .webp({ quality: 88 })
  .toFile(path.join(root, "public", "images", "jcd-og.webp"));

console.log("Medios optimizados correctamente.");
