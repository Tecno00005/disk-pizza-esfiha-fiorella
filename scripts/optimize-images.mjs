// Gera as imagens otimizadas (WebP/PNG) usadas pelo site a partir de assets-src/.
// Uso: npm run images
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const src = (...p) => path.join(root, 'assets-src', ...p);
const out = (...p) => path.join(root, 'public', 'assets', ...p);

for (const dir of ['products', 'banners', 'logo', 'icons', 'drinks']) {
  fs.mkdirSync(out(dir), { recursive: true });
}

// Fotos guardadas em assets-src mas não usadas no site (não são publicadas).
const UNUSED = ['forno'];
const photos = fs.readdirSync(src('photos')).filter((f) => f.endsWith('.jpg') && !UNUSED.includes(path.basename(f, '.jpg')));
for (const file of photos) {
  const name = path.basename(file, '.jpg');
  const isBanner = name.startsWith('cat-') || ['hero-pepperoni', 'cheese-pull', 'preparo-esfiha'].includes(name);
  const dir = isBanner ? 'banners' : 'products';
  const widths = isBanner ? [800, 1600] : [480, 960];
  for (const w of widths) {
    await sharp(src('photos', file))
      .resize({ width: w, height: isBanner ? undefined : Math.round(w * 0.75), fit: 'cover', position: 'attention' })
      .webp({ quality: 78, effort: 5 })
      .toFile(out(dir, `${name}-${w}.webp`));
  }
}

// Bebidas: fotos oficiais do cardápio atual, padronizadas em fundo creme quadrado.
for (const file of fs.readdirSync(src('drinks'))) {
  const id = file.split('.')[0];
  const img = sharp(src('drinks', file)).flatten({ background: '#ffffff' }).trim({ threshold: 12 });
  const buf = await img.resize({ width: 360, height: 360, fit: 'contain', background: '#ffffff' }).toBuffer();
  await sharp({ create: { width: 420, height: 420, channels: 3, background: '#ffffff' } })
    .composite([{ input: buf, gravity: 'center' }])
    .webp({ quality: 82 })
    .toFile(out('drinks', `${id}.webp`));
}

// Logo oficial (fornecida pelo cliente)
const logo = src('logo', 'fiorella-logo-original.png');
for (const w of [160, 320, 640]) {
  await sharp(logo).resize(w, w, { fit: 'cover' }).webp({ quality: 90 }).toFile(out('logo', `fiorella-logo-${w}.webp`));
}

// Ícones: recorte centralizado do chef para favicon / apple-touch-icon (PNG com paleta: ~4x menor)
const PNG = { palette: true, quality: 92, compressionLevel: 9, effort: 10 };
const iconCrop = { left: 70, top: 20, width: 330, height: 330 };
await sharp(logo).extract(iconCrop).resize(180, 180).png(PNG).toFile(out('icons', 'apple-touch-icon.png'));
await sharp(logo).extract(iconCrop).resize(64, 64).png(PNG).toFile(path.join(root, 'public', 'favicon.png'));
await sharp(logo).extract(iconCrop).resize(192, 192).png(PNG).toFile(out('icons', 'icon-192.png'));
await sharp(logo).extract(iconCrop).resize(512, 512).png(PNG).toFile(out('icons', 'icon-512.png'));

// Open Graph 1200x630
const ogBg = await sharp(src('photos', 'hero-pepperoni.jpg'))
  .resize(1200, 630, { fit: 'cover' })
  .modulate({ brightness: 0.55 })
  .toBuffer();
const ogLogo = await sharp(logo).resize(300, 300).png().toBuffer();
const ogLogoRounded = await sharp(ogLogo)
  .composite([{ input: Buffer.from('<svg width="300" height="300"><rect width="300" height="300" rx="56" ry="56"/></svg>'), blend: 'dest-in' }])
  .png()
  .toBuffer();
const ogText = Buffer.from(`
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#1b0f0c" stop-opacity="0.92"/><stop offset="0.75" stop-color="#1b0f0c" stop-opacity="0.2"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <text x="430" y="250" font-family="Georgia, serif" font-size="30" fill="#f2c14e" letter-spacing="6">PIZZA &amp; ESFIHA · IMBITUVA/PR</text>
  <text x="430" y="335" font-family="Georgia, serif" font-size="78" font-weight="700" fill="#fbf5ea">Fiorella</text>
  <text x="430" y="400" font-family="Arial, sans-serif" font-size="30" fill="#fbf5ea" fill-opacity="0.85">Peça online pelo cardápio oficial</text>
  <text x="430" y="445" font-family="Arial, sans-serif" font-size="30" fill="#fbf5ea" fill-opacity="0.85">e finalize pelo WhatsApp.</text>
</svg>`);
await sharp(ogBg)
  .composite([{ input: ogText }, { input: ogLogoRounded, left: 90, top: 165 }])
  .jpeg({ quality: 85 })
  .toFile(out('banners', 'og-image.jpg'));

console.log('Imagens geradas em public/assets');
