import { promises as fs } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const projectRoot = process.cwd();
const imagesDir = path.join(projectRoot, 'images');
const entries = await fs.readdir(imagesDir, { withFileTypes: true });

const excludedFromWebp = new Set([
  'apple-touch-icon.png',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-512.png',
  'og-image.jpg'
]);

const imageFiles = entries
  .filter((entry) => entry.isFile())
  .map((entry) => entry.name)
  .filter((name) => /\.(png|jpe?g)$/i.test(name))
  .filter((name) => !excludedFromWebp.has(name.toLowerCase()));

for (const fileName of imageFiles) {
  const sourcePath = path.join(imagesDir, fileName);
  const targetPath = path.join(imagesDir, `${path.parse(fileName).name}.webp`);

  await sharp(sourcePath)
    .webp({ quality: 90, effort: 6 })
    .toFile(targetPath);
}

// Generate PWA icons from logo.svg
const logoSource = path.join(projectRoot, 'logo.svg');
await sharp(logoSource).resize(192, 192).png().toFile(path.join(imagesDir, 'icon-192.png'));
await sharp(logoSource).resize(512, 512).png().toFile(path.join(imagesDir, 'icon-512.png'));

// Generate maskable PWA icon (512x512 black canvas with centered logo inside ~69% safe zone)
const maskableLogo = await sharp(logoSource).resize(352, 352).png().toBuffer();
await sharp({
  create: {
    width: 512,
    height: 512,
    channels: 4,
    background: { r: 0, g: 0, b: 0, alpha: 1 }
  }
})
  .composite([{ input: maskableLogo, gravity: 'center' }])
  .png()
  .toFile(path.join(imagesDir, 'icon-maskable-512.png'));

// Generate branded Open Graph image (1200x630)
const ogBgSvg = Buffer.from(`
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="glow1" cx="22%" cy="35%" r="55%">
      <stop offset="0%" stop-color="#6750A4" stop-opacity="0.38"/>
      <stop offset="100%" stop-color="#141218" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="85%" cy="80%" r="50%">
      <stop offset="0%" stop-color="#D0BCFF" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#141218" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#141218"/>
  <rect width="1200" height="630" fill="url(#glow1)"/>
  <rect width="1200" height="630" fill="url(#glow2)"/>
  <rect x="44" y="44" width="1112" height="542" rx="40" fill="#1D1B20" fill-opacity="0.72" stroke="#49454F" stroke-opacity="0.55" stroke-width="2"/>
  <text x="372" y="275" fill="#D0BCFF" font-family="Georgia, 'Times New Roman', serif" font-size="78" font-weight="700" letter-spacing="4">NEVMARA</text>
  <text x="374" y="344" fill="#E6E1E5" font-family="'Segoe UI', Arial, sans-serif" font-size="36" font-weight="400">Independent Software Studio</text>
  <rect x="374" y="388" width="248" height="44" rx="22" fill="#4F378B" fill-opacity="0.65"/>
  <text x="498" y="417" text-anchor="middle" fill="#EADDFF" font-family="'Segoe UI', Arial, sans-serif" font-size="22" font-weight="600">nevmara.github.io</text>
</svg>
`);

const ogLogoRaw = await sharp(logoSource).resize(176, 176).png().toBuffer();
const ogLogoMask = Buffer.from('<svg width="176" height="176"><rect x="0" y="0" width="176" height="176" rx="36" ry="36" fill="#fff"/></svg>');
const ogLogoRounded = await sharp(ogLogoRaw)
  .composite([{ input: ogLogoMask, blend: 'dest-in' }])
  .png()
  .toBuffer();

await sharp(ogBgSvg)
  .composite([{ input: ogLogoRounded, left: 132, top: 227 }])
  .jpeg({ quality: 92, mozjpeg: true })
  .toFile(path.join(imagesDir, 'og-image.jpg'));

// Generate root favicon.ico (48x48 embedded PNG in standard ICO format)
const png48 = await sharp(logoSource).resize(48, 48).png().toBuffer();
const icoHeader = Buffer.alloc(22);
icoHeader.writeUInt16LE(0, 0); // reserved
icoHeader.writeUInt16LE(1, 2); // ICO type 1
icoHeader.writeUInt16LE(1, 4); // 1 image
icoHeader.writeUInt8(48, 6);   // width
icoHeader.writeUInt8(48, 7);   // height
icoHeader.writeUInt8(0, 8);    // color count
icoHeader.writeUInt8(0, 9);    // reserved
icoHeader.writeUInt16LE(1, 10); // color planes
icoHeader.writeUInt16LE(32, 12); // bits per pixel
icoHeader.writeUInt32LE(png48.length, 14); // image data size
icoHeader.writeUInt32LE(22, 18); // offset where image data starts
const icoBuffer = Buffer.concat([icoHeader, png48]);
await fs.writeFile(path.join(projectRoot, 'favicon.ico'), icoBuffer);
console.log('Build images completed successfully.');
