// Runs after `webpack --mode production` (see package.json).
// 1. Renders every page into its HTML file in dist/, so the content is
//    readable by people and crawlers without JavaScript.
// 2. Copies public/robots.txt, sitemap.xml and llms.txt into dist/, and
//    stops if a page is missing from them.

const fs = require('fs');
const path = require('path');
const { render, ready, isDeep } = require('../build-ssr/prerender.js');
const SEO = require('../src/seo.json');
const SITE = require('../src/site.json');
const { fileFor } = require('../webpack.config.js');

const DIST = path.resolve(__dirname, '..', 'dist');
const ROOT = /<div id="?root"?><\/div>/; // the minifier may drop the quotes

// The one font file every page needs, asked for at the same time as the styles
// instead of after them.
const font = fs.readdirSync(path.join(DIST, 'assets')).find((f) => /latin-standard-normal\..*\.woff2$/.test(f) && !f.includes('-ext-'));
if (!font) throw new Error('The main font file is not in dist/assets');
const PRELOAD = `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin>`;

const pages = [...Object.keys(SEO).map((route) => [route, fileFor(route)]), ['/__not-found', '404.html']];

// The service pages and guides use a script of their own (src/deep.js), so the
// browser is told to fetch it straight away.
const deep = fs.readdirSync(path.join(DIST, 'assets')).find((f) => /^deep\..*\.js$/.test(f));
if (!deep) throw new Error('The script for the service pages and guides is not in dist/assets');
const PRELOAD_DEEP = `<link rel="preload" href="/assets/${deep}" as="script">`;

const renderAll = () => {
  for (const [route, file] of pages) {
    const target = path.join(DIST, file);
    const html = fs.readFileSync(target, 'utf8');
    if (!ROOT.test(html)) throw new Error(`No empty root in ${file}`);
    const markup = render(route);
    fs.writeFileSync(
      target,
      html.replace('<link', () => `${PRELOAD}${isDeep(route) ? PRELOAD_DEEP : ''}<link`).replace(ROOT, () => `<div id="root">${markup}</div>`)
    );
    console.log(`prerendered ${route} -> ${file} (${Math.round(markup.length / 1024)} KB)`);
  }
};
ready.then(renderAll).catch((e) => {
  console.error(e);
  process.exit(1);
});

// robots.txt and sitemap.xml are real files in public/, copied as they are.
// The build stops if the sitemap is missing a page or lists one that is gone,
// so the file stays in step with src/seo.json.
const PUBLIC = path.resolve(__dirname, '..', 'public');
const sitemap = fs.readFileSync(path.join(PUBLIC, 'sitemap.xml'), 'utf8');
const listed = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
const expected = new Set(Object.keys(SEO).map((route) => SITE.url + route));
const missing = [...expected].filter((u) => !listed.has(u));
const extra = [...listed].filter((u) => !expected.has(u));
if (missing.length || extra.length) {
  throw new Error(
    `public/sitemap.xml is out of date.${missing.length ? ` Missing: ${missing.join(', ')}.` : ''}${
      extra.length ? ` Not a page: ${extra.join(', ')}.` : ''
    }`
  );
}
for (const file of ['robots.txt', 'sitemap.xml', 'llms.txt']) {
  fs.copyFileSync(path.join(PUBLIC, file), path.join(DIST, file));
}
console.log(`copied robots.txt, llms.txt and sitemap.xml (${listed.size} pages)`);

// llms.txt is a plain summary of the studio for AI tools that look for one.
// Google ignores it. Every link in it must be a real page.
const llms = fs.readFileSync(path.join(PUBLIC, 'llms.txt'), 'utf8');
const dead = [...llms.matchAll(/\((https:\/\/www\.welqor\.in[^)]*)\)/g)].map((m) => m[1]).filter((u) => !expected.has(u));
if (dead.length) throw new Error(`public/llms.txt links to pages that do not exist: ${dead.join(', ')}`);

// The IndexNow key: proves to Bing and others that scripts/indexnow.js speaks
// for this site. It is meant to be public.
fs.writeFileSync(path.join(DIST, `${SITE.indexNowKey}.txt`), SITE.indexNowKey);

// Icons, the web manifest and the share images (made by scripts/make-images.js).
// The build stops if a page has no share image, so a new page is not
// shared on WhatsApp without a picture.
const { ogSlug } = require('../webpack.config.js');
const ICONS = ['favicon.ico', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'site.webmanifest'];
const noImage = Object.keys(SEO).filter((r) => !fs.existsSync(path.join(PUBLIC, 'og', `${ogSlug(r)}.png`)));
const noIcon = ICONS.filter((f) => !fs.existsSync(path.join(PUBLIC, f)));
if (noImage.length || noIcon.length) {
  throw new Error(
    `Missing images: ${[...noImage.map((r) => `og/${ogSlug(r)}.png`), ...noIcon].join(', ')}. ` +
      'Run: node scripts/make-images.js'
  );
}
for (const file of ICONS) fs.copyFileSync(path.join(PUBLIC, file), path.join(DIST, file));
fs.cpSync(path.join(PUBLIC, 'og'), path.join(DIST, 'og'), { recursive: true });
console.log(`copied icons, manifest and ${Object.keys(SEO).length} share images`);

// Google cuts titles past about 60 characters and descriptions past about 160.
for (const [route, { title, description }] of Object.entries(SEO)) {
  const full = title.includes('Welqor') ? title : `${title} | Welqor`;
  if (full.length > 65) console.warn(`warning: ${route} title is ${full.length} characters`);
  if (description.length > 160) console.warn(`warning: ${route} description is ${description.length} characters`);
}
