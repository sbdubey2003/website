import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');

const sourceLogo = path.join(publicDir, 'logo.jpeg');

async function generateLogos() {
  if (!fs.existsSync(sourceLogo)) {
    throw new Error(`Missing source logo at ${sourceLogo}`);
  }

  // Full-resolution 523x255 AVIF and WebP
  await sharp(sourceLogo).avif({ quality: 80 }).toFile(path.join(publicDir, 'logo.avif'));
  await sharp(sourceLogo).webp({ quality: 85 }).toFile(path.join(publicDir, 'logo.webp'));

  // 260px-wide srcset variants (maintains 523:255 aspect ratio -> 260x127)
  await sharp(sourceLogo).resize(260, 127).avif({ quality: 80 }).toFile(path.join(publicDir, 'logo-260.avif'));
  await sharp(sourceLogo).resize(260, 127).webp({ quality: 85 }).toFile(path.join(publicDir, 'logo-260.webp'));
}

async function generateFavicons() {
  const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1e3a8a"/>
      <stop offset="55%" stop-color="#2563eb"/>
      <stop offset="100%" stop-color="#06b6d4"/>
    </linearGradient>
  </defs>
  <rect width="128" height="128" rx="28" fill="url(#bg)"/>
  <circle cx="64" cy="64" r="44" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="4" stroke-dasharray="6 5"/>
  <path d="M38 86V42L62 76V42" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="90" y="84" text-anchor="middle" fill="#67e8f9" font-family="Arial, sans-serif" font-weight="900" font-size="38">4T</text>
</svg>`;

  fs.writeFileSync(path.join(publicDir, 'favicon.svg'), faviconSvg, 'utf-8');

  const svgBuf = Buffer.from(faviconSvg);
  await sharp(svgBuf).resize(16, 16).png().toFile(path.join(publicDir, 'favicon-16x16.png'));
  await sharp(svgBuf).resize(32, 32).png().toFile(path.join(publicDir, 'favicon-32x32.png'));
  await sharp(svgBuf).resize(180, 180).png().toFile(path.join(publicDir, 'apple-touch-icon.png'));
  await sharp(svgBuf).resize(192, 192).png().toFile(path.join(publicDir, 'icon-192.png'));
  await sharp(svgBuf).resize(512, 512).png().toFile(path.join(publicDir, 'icon-512.png'));
}

async function generateOgImage() {
  const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="og-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0a0f1d"/>
      <stop offset="55%" stop-color="#172554"/>
      <stop offset="100%" stop-color="#1e40af"/>
    </linearGradient>
    <linearGradient id="accent-line" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#10b981"/>
    </linearGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(148,163,184,0.1)" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#og-bg)"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <circle cx="1050" cy="110" r="210" fill="rgba(6,182,212,0.16)"/>
  <circle cx="140" cy="560" r="190" fill="rgba(37,99,235,0.2)"/>

  <!-- Brand Pill -->
  <rect x="72" y="64" width="380" height="46" rx="23" fill="rgba(255,255,255,0.1)" stroke="rgba(147,197,253,0.4)"/>
  <circle cx="100" cy="87" r="7" fill="#10b981"/>
  <text x="120" y="94" fill="#e2e8f0" font-family="Segoe UI, Arial, sans-serif" font-weight="700" font-size="18" letter-spacing="1.2">N4T • NETWORK 4 TECHNOLOGIES</text>

  <!-- Headline -->
  <text x="72" y="195" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-weight="800" font-size="56">Comprehensive IT Solutions</text>
  <text x="72" y="262" fill="#38bdf8" font-family="Segoe UI, Arial, sans-serif" font-weight="800" font-size="52">Faridabad, Delhi NCR &amp; India</text>

  <rect x="72" y="294" width="220" height="6" rx="3" fill="url(#accent-line)"/>

  <!-- Subtitle -->
  <text x="72" y="352" fill="#cbd5e1" font-family="Segoe UI, Arial, sans-serif" font-weight="500" font-size="26">
    Enterprise Hardware • Structured Networking &amp; Wi-Fi • IP CCTV
  </text>
  <text x="72" y="392" fill="#cbd5e1" font-family="Segoe UI, Arial, sans-serif" font-weight="500" font-size="26">
    Annual Maintenance Contracts (AMC) • 24x7 Rapid Support
  </text>

  <!-- Service Badges -->
  <rect x="72" y="454" width="230" height="52" rx="12" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)"/>
  <text x="187" y="487" text-anchor="middle" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-weight="700" font-size="19">100% Genuine OEM</text>

  <rect x="322" y="454" width="240" height="52" rx="12" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)"/>
  <text x="442" y="487" text-anchor="middle" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-weight="700" font-size="19">24x7 Support Desk</text>

  <rect x="582" y="454" width="250" height="52" rx="12" fill="rgba(16,185,129,0.2)" stroke="rgba(16,185,129,0.5)"/>
  <text x="707" y="487" text-anchor="middle" fill="#6ee7b7" font-family="Segoe UI, Arial, sans-serif" font-weight="700" font-size="19">+91 7988678921</text>

  <!-- Footer URL -->
  <text x="72" y="572" fill="#93c5fd" font-family="Segoe UI, Arial, sans-serif" font-weight="700" font-size="24">https://www.n4t.in</text>
  <text x="1128" y="572" text-anchor="end" fill="#94a3b8" font-family="Segoe UI, Arial, sans-serif" font-weight="600" font-size="20">sbdubey@n4t.in</text>
</svg>`;

  await sharp(Buffer.from(ogSvg))
    .png({ compressionLevel: 9, palette: true })
    .toFile(path.join(publicDir, 'og-image.png'));
}

function generateManifest() {
  const manifest = {
    name: 'N4T - Network 4 Technologies',
    short_name: 'N4T',
    description:
      'Comprehensive IT solutions in Faridabad & Delhi NCR: commercial hardware, structured networking, IP CCTV surveillance, IT support, and AMC contracts.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f8fafc',
    theme_color: '#2563eb',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };

  fs.writeFileSync(
    path.join(publicDir, 'site.webmanifest'),
    JSON.stringify(manifest, null, 2) + '\n',
    'utf-8'
  );
}

async function main() {
  await generateLogos();
  await generateFavicons();
  await generateOgImage();
  generateManifest();
  console.log('Generated optimized logos (AVIF/WebP), favicons, 1200x630 og-image.png, and site.webmanifest.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
