import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const distSsrDir = path.join(rootDir, 'dist-ssr');
const publicDir = path.join(rootDir, 'public');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function loadEnvValue(key) {
  if (process.env[key]) return process.env[key].trim();
  for (const envFile of ['.env.local', '.env.production', '.env']) {
    const filePath = path.join(rootDir, envFile);
    if (!fs.existsSync(filePath)) continue;
    const lines = fs.readFileSync(filePath, 'utf-8').split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const idx = trimmed.indexOf('=');
      if (idx === -1) continue;
      const k = trimmed.slice(0, idx).trim();
      if (k === key) {
        return trimmed.slice(idx + 1).trim().replace(/^["']|["']$/g, '');
      }
    }
  }
  return '';
}

function findMainFontPreloads() {
  const assetsDir = path.join(distDir, 'assets');
  if (!fs.existsSync(assetsDir)) return '';
  const files = fs.readdirSync(assetsDir);
  const targets = files.filter(
    (f) =>
      f.endsWith('.woff2') &&
      (f.includes('plus-jakarta-sans-latin-wght-normal') || f.includes('outfit-latin-wght-normal'))
  );
  return targets
    .map(
      (file) =>
        `<link rel="preload" as="font" type="font/woff2" href="/assets/${escapeHtml(file)}" crossorigin="anonymous" />`
    )
    .join('\n    ');
}

function inlineCompiledCss(html) {
  const cssLinkMatch = html.match(/<link\s+rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/i);
  if (!cssLinkMatch) return html;
  const relPath = cssLinkMatch[1].replace(/^\/+/, '');
  const cssPath = path.join(distDir, relPath);
  if (!fs.existsSync(cssPath)) return html;
  const cssContent = fs.readFileSync(cssPath, 'utf-8');
  return html.replace(cssLinkMatch[0], `<style data-inlined-css="true">${cssContent}</style>`);
}

function buildSeoHead(meta, gscVerification, fontPreloads) {
  const jsonLdTags = meta.jsonLd
    .map(
      (schema) =>
        `    <script type="application/ld+json" data-n4t-jsonld="true">${JSON.stringify(schema)}</script>`
    )
    .join('\n');

  const lines = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `    <meta name="description" content="${escapeHtml(meta.description)}" />`,
    `    <meta name="robots" content="${escapeHtml(meta.robots)}" />`,
    `    <link rel="canonical" href="${escapeHtml(meta.canonical)}" />`,
    `    <meta property="og:type" content="${escapeHtml(meta.ogType)}" />`,
    `    <meta property="og:site_name" content="N4T - Network 4 Technologies" />`,
    `    <meta property="og:locale" content="en_IN" />`,
    `    <meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `    <meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `    <meta property="og:url" content="${escapeHtml(meta.canonical)}" />`,
    `    <meta property="og:image" content="${escapeHtml(meta.ogImage)}" />`,
    `    <meta property="og:image:width" content="1200" />`,
    `    <meta property="og:image:height" content="630" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `    <meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `    <meta name="twitter:image" content="${escapeHtml(meta.ogImage)}" />`,
  ];

  if (gscVerification) {
    lines.push(`    <meta name="google-site-verification" content="${escapeHtml(gscVerification)}" />`);
  }
  if (fontPreloads) {
    lines.push(`    ${fontPreloads}`);
  }
  if (jsonLdTags) {
    lines.push(jsonLdTags);
  }

  return lines.join('\n');
}

function writeSitemap(indexableRoutes) {
  const lastmod = new Date().toISOString().split('T')[0];
  const urlEntries = indexableRoutes
    .map(
      (r) => `  <url>
    <loc>${escapeHtml(r.canonical)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${r.changefreq || 'monthly'}</changefreq>
    <priority>${r.priority || '0.5'}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), xml, 'utf-8');
}

async function main() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing client build template at ${templatePath}`);
  }

  let templateHtml = fs.readFileSync(templatePath, 'utf-8');
  templateHtml = inlineCompiledCss(templateHtml);

  const ssrEntryUrl = pathToFileURL(path.join(distSsrDir, 'entry-server.js')).href;
  const { render, PRERENDER_ROUTES, INDEXABLE_ROUTES } = await import(ssrEntryUrl);

  const metaMarkerRegex = /<!--\s*SEO_META_START\s*-->[\s\S]*?<!--\s*SEO_META_END\s*-->/;
  if (!metaMarkerRegex.test(templateHtml)) {
    throw new Error('index.html template is missing SEO_META_START/END markers');
  }
  if (!templateHtml.includes('<!-- SSR_APP_HTML -->')) {
    throw new Error('index.html template is missing <!-- SSR_APP_HTML --> marker');
  }

  const gscVerification = loadEnvValue('VITE_GSC_VERIFICATION');
  const fontPreloads = findMainFontPreloads();
  const generated = [];

  for (const route of PRERENDER_ROUTES) {
    const { appHtml, meta } = render(route.path);
    const seoHead = buildSeoHead(meta, gscVerification, fontPreloads);

    let pageHtml = templateHtml.replace(metaMarkerRegex, seoHead);
    pageHtml = pageHtml.replace('<!-- SSR_APP_HTML -->', appHtml);

    let outFile;
    if (route.path === '/') {
      outFile = path.join(distDir, 'index.html');
    } else if (route.path === '/404') {
      outFile = path.join(distDir, '404.html');
    } else {
      const cleanSegment = route.path.replace(/^\/+/, '');
      outFile = path.join(distDir, `${cleanSegment}.html`);
      fs.mkdirSync(path.dirname(outFile), { recursive: true });
    }

    fs.writeFileSync(outFile, pageHtml, 'utf-8');
    generated.push({
      route: route.path,
      file: path.relative(rootDir, outFile),
      bytes: Buffer.byteLength(pageHtml, 'utf-8'),
    });
  }

  writeSitemap(INDEXABLE_ROUTES);
  fs.rmSync(distSsrDir, { recursive: true, force: true });

  console.log('\nPrerendered routes & generated sitemap.xml:');
  console.table(generated);
}

main().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
