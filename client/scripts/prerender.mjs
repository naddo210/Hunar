import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { SUB_SERVICES } from '../src/data/servicesCatalogue.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDir = path.resolve(__dirname, '..');
const distDir = path.join(clientDir, 'dist');
const ssrDir = path.join(clientDir, 'dist-ssr');

const publicRoutes = [
  '/',
  '/about',
  '/portfolio',
  '/services',
  '/services/custom-art',
  '/services/art-products',
  '/services/branding-design',
  '/services/website-development',
  '/services/digital-content',
  '/services/murals-commercial-art',
  '/services/creative-products',
  '/art-classes',
  '/contact',
  '/faq',
  '/privacy',
  '/cookies',
  '/terms',
  ...Object.values(SUB_SERVICES).map((s) => `/services/${s.division}/${s.slug}`),
];

const utilityRoutes = ['/admin/login', '/admin/dashboard', '/404'];
const allRoutes = [...publicRoutes, ...utilityRoutes];

const template = fs
  .readFileSync(path.join(distDir, 'index.html'), 'utf8')
  .replace(/<title>.*?<\/title>\s*/is, '')
  .replace(/<meta\s+name="description"[^>]*>\s*/is, '');

const ssrEntry = fs.existsSync(path.join(ssrDir, 'entry-server.mjs'))
  ? path.join(ssrDir, 'entry-server.mjs')
  : path.join(ssrDir, 'entry-server.js');

const { render } = await import(pathToFileURL(ssrEntry).href);

const seenTitles = new Map();
const seenDescs = new Map();

for (const route of allRoutes) {
  const { html, helmet } = render(route);

  const titleStr = helmet?.title?.toString() || '';
  const metaStr = helmet?.meta?.toString() || '';
  const linkStr = helmet?.link?.toString() || '';
  const scriptStr = helmet?.script?.toString() || '';

  if (publicRoutes.includes(route)) {
    const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
    if (h1Count !== 1) {
      throw new Error(`SEO error on ${route}: expected 1 <h1>, got ${h1Count}`);
    }

    const titleText = titleStr.replace(/<[^>]+>/g, '').trim();
    const descMatch = metaStr.match(/name="description"\s+content="([^"]*)"/i);
    const descText = descMatch ? descMatch[1].trim() : '';

    if (!titleText) throw new Error(`SEO error on ${route}: missing <title>`);
    if (!descText) throw new Error(`SEO error on ${route}: missing meta description`);
    if (!linkStr.includes('rel="canonical"')) {
      throw new Error(`SEO error on ${route}: missing canonical link`);
    }
    if (seenTitles.has(titleText)) {
      throw new Error(`Duplicate title "${titleText}" on ${route} and ${seenTitles.get(titleText)}`);
    }
    if (seenDescs.has(descText)) {
      throw new Error(`Duplicate description "${descText}" on ${route} and ${seenDescs.get(descText)}`);
    }
    seenTitles.set(titleText, route);
    seenDescs.set(descText, route);
  }

  const headTags = [titleStr, metaStr, linkStr, scriptStr].filter(Boolean).join('\n    ');
  const pageHtml = template
    .replace('</head>', `    ${headTags}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

  const outPath =
    route === '/'
      ? path.join(distDir, 'index.html')
      : route === '/404'
        ? path.join(distDir, '404.html')
        : path.join(distDir, route.slice(1), 'index.html');

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, pageHtml, 'utf8');
}

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(
  `[Prerender] Built ${allRoutes.length} static HTML pages (${publicRoutes.length} indexable with verified unique H1, title, description, canonical).`
);
