// Auditoria das imagens publicadas (dimensões, peso, formato, uso no código, duplicadas) + folha de contato em qa/.
// Uso: node scripts/qa/images.mjs
import sharp from 'sharp';
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..').replace(/\\/g, '/');
const root = ROOT + '/public';
const files = []; const walk = d => { for (const n of fs.readdirSync(d)) { const f = path.join(d, n); fs.statSync(f).isDirectory() ? walk(f) : /\.(webp|png|jpe?g)$/i.test(n) && files.push(f); } }; walk(root);
const src = fs.readFileSync(ROOT + '/src/data/catalog.generated.ts','utf8') + [...fs.readdirSync(ROOT + '/src',{recursive:true})].filter(f=>/\.tsx?$/.test(f)).map(f=>fs.readFileSync(path.join(ROOT + '/src',f),'utf8')).join('\n') + fs.readFileSync(ROOT + '/index.html','utf8') + fs.readFileSync(path.join(root,'manifest.webmanifest'),'utf8');
const hashes = new Map(); const rows = [];
for (const f of files) {
  const rel = path.relative(root, f).replace(/\\/g, '/');
  const meta = await sharp(f).metadata(); const buf = fs.readFileSync(f);
  const h = crypto.createHash('md5').update(await sharp(f).resize(16,16,{fit:'fill'}).greyscale().raw().toBuffer()).digest('hex');
  const base = rel.replace(/^assets\//,'').replace(/-(480|960|800|1600)\.webp$|\.webp$|\.png$|\.jpg$/,'');
  const used = src.includes(base) || src.includes(path.basename(rel));
  rows.push({ rel, w: meta.width, h: meta.height, fmt: meta.format, kb: Math.round(buf.length/1024), used });
  const k = h + ':' + base; (hashes.get(h) ?? hashes.set(h, []).get(h)).push(rel);
}
console.table(rows);
console.log('Duplicadas visuais (mesmo conteúdo em arquivos de nomes diferentes):');
for (const [h, l] of hashes) { const bases = new Set(l.map(r => r.replace(/-(480|960|800|1600)\.webp$/,''))); if (bases.size > 1) console.log(' ', l.join(' | ')); }
// contact sheet of product + banners at 960/1600
const pick = rows.filter(r => /products\/.*-480\.webp$|banners\/.*-800\.webp$/.test(r.rel));
const W = 260, H = 200; const cols = 5; const rowsN = Math.ceil(pick.length / cols);
const comps = await Promise.all(pick.map(async (r, i) => ({ input: await sharp(path.join(root, r.rel)).resize(W, H - 24, { fit: 'cover' }).toBuffer(), left: (i % cols) * W, top: Math.floor(i / cols) * H })));
const labels = pick.map((r, i) => `<text x="${(i % cols) * W + 6}" y="${Math.floor(i / cols) * H + H - 7}" font-size="13" font-family="Arial">${r.rel.replace('assets/','').replace(/-(480|800)\.webp/,'')}</text>`).join('');
const svg = Buffer.from(`<svg width="${cols*W}" height="${rowsN*H}" xmlns="http://www.w3.org/2000/svg">${labels}</svg>`);
await sharp({ create: { width: cols * W, height: rowsN * H, channels: 3, background: '#ffffff' } }).composite([...comps, { input: svg, left: 0, top: 0 }]).jpeg({ quality: 70 }).toFile(ROOT + '/qa/contact-sheet.jpg');
