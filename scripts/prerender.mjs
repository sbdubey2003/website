import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const distSsrDir = path.join(rootDir, 'dist-ssr');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildSeoHead(meta) {
  const jsonLdTags = meta.jsonLd
    .map(
      (schema) =>
        `    <script type="application/ld+json" data-n4t-jsonld="true">${JSON.stringify(schema)}</script>`
    )
    .join('\n');

  return [
    `<title>${escapeHtml(meta.title)}</title>`,
    `    <meta name="description" content="${escapeHtml(meta.description)}" />`,
    `    <meta name="robots" content="${escapeHtml(meta.robots)}" />`,
    `    <link rel="canonical" href="${escapeHtml(meta.canonical)}" />`,
    jsonLdTags,
  ]
    .filter(Boolean)
    .join('\n');
}

async function main() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing client build template at ${templatePath}`);
  }

  const templateHtml = fs.readFileSync(templatePath, 'utf-8');
  const ssrEntryUrl = pathToFileURL(path.join(distSsrDir, 'entry-server.js')).href;
  const { render, PRERENDER_ROUTES } = await import(ssrEntryUrl);

  const metaMarkerRegex = /<!--\s*SEO_META_START\s*-->[\s\S]*?<!--\s*SEO_META_END\s*-->/;
  if (!metaMarkerRegex.test(templateHtml)) {
    throw new Error('index.html template is missing SEO_META_START/END markers');
  }
  if (!templateHtml.includes('<!-- SSR_APP_HTML -->')) {
    throw new Error('index.html template is missing <!-- SSR_APP_HTML --> marker');
  }

  const generated = [];

  for (const route of PRERENDER_ROUTES) {
    const { appHtml, meta } = render(route.path);
    const seoHead = buildSeoHead(meta);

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

  fs.rmSync(distSsrDir, { recursive: true, force: true });

  console.log('\nPrerendered routes:');
  console.table(generated);
}

main().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
