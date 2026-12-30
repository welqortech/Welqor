// Makes the share images and app icons in public/. Run it by hand after
// changing a page title in src/seo.json, then commit the results:
//
//   node scripts/make-images.js                 every card, and the icons
//   node scripts/make-images.js /faq /guides    only these pages
//
// It needs Chrome or Edge on this computer (set CHROME=path to choose one),
// so it is not part of `npm run build`: Vercel just copies the PNGs.
// The share cards are made four at a time.
//
//   public/og/<page>.png      1200x630 share card per page (WhatsApp, LinkedIn, X)
//   public/apple-touch-icon.png  180x180, iPhone home screen
//   public/icon-192.png, icon-512.png  web manifest icons
//   public/favicon.ico        16, 32 and 48 px, for browsers without SVG icons

const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFile } = require('child_process');
const { promisify } = require('util');
const { pathToFileURL } = require('url');
const SEO = require('../src/seo.json');
const { ogSlug } = require('../webpack.config.js');

const ROOT = path.resolve(__dirname, '..');
const PUBLIC = path.join(ROOT, 'public');
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'welqor-images-'));
const FONT = pathToFileURL(
  path.join(
    ROOT,
    'node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2'
  )
).href;

const BROWSERS = [
  process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const BROWSER = BROWSERS.find((b) => fs.existsSync(b));
if (!BROWSER) throw new Error('No Chrome or Edge found. Set CHROME=/path/to/chrome.');

const TILE = 'M14 2h20a12 12 0 0 1 12 12v20a12 12 0 0 1-12 12H6a4 4 0 0 1-4-4V14A12 12 0 0 1 14 2z';
const mark = (size, tile = '#092F35') => `
  <svg width="${size}" height="${size}" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    ${tile ? `<path d="${TILE}" fill="${tile}"/>` : ''}
    <g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="4.6">
      <path d="M10 14l6 20 8-16" stroke="#FFFFFF"/>
      <path d="M24 18l8 16 6-20" stroke="#D6B46A"/>
    </g>
  </svg>`;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const run = promisify(execFile);

// `lane` keeps browsers that run side by side out of each other's profile.
async function shot(html, file, width, height, transparent = false, lane = 0) {
  const src = path.join(TMP, `${path.basename(file)}.html`);
  fs.writeFileSync(src, `<!doctype html><meta charset="utf-8">${html}`);
  await run(BROWSER, [
    '--headless=new',
    `--user-data-dir=${path.join(TMP, `profile-${lane}`)}`,
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    ...(transparent ? ['--default-background-color=00000000'] : []),
    `--window-size=${width},${height}`,
    `--screenshot=${file}`,
    pathToFileURL(src).href,
  ], { timeout: 30000 });
  if (!fs.existsSync(file)) throw new Error(`Screenshot failed: ${file}`);
}

// ---------- Share cards ----------

function card(title) {
  // The brand is in the corner already, so drop it from the headline.
  const headline = title.replace(/^Contact Welqor/, 'Contact us');
  return `
  <style>
    @font-face { font-family: B; src: url('${FONT}') format('woff2'); font-weight: 200 800; font-stretch: 75% 100%; }
    * { margin: 0; box-sizing: border-box; }
    body { width: 1200px; height: 630px; overflow: hidden; font-family: B, 'Segoe UI', sans-serif;
           background: #092F35; color: #F3EFE6; position: relative; }
    .glow { position: absolute; right: -180px; top: -220px; width: 760px; height: 760px; border-radius: 50%;
            background: radial-gradient(circle, rgba(214,180,106,.22), rgba(214,180,106,0) 65%); }
    .big { position: absolute; right: -40px; bottom: -70px; opacity: .14; }
    .wrap { position: absolute; inset: 64px 72px; display: flex; flex-direction: column; }
    .brand { display: flex; align-items: center; gap: 16px; font-size: 40px; font-weight: 700; letter-spacing: -.01em; }
    h1 { margin-top: auto; max-width: 900px; font-size: ${headline.length > 44 ? 72 : 84}px; line-height: 1.02;
         font-weight: 720; font-stretch: 80%; letter-spacing: -.02em; text-wrap: balance; }
    .line { margin-top: 28px; font-size: 28px; font-weight: 500; color: #D6B46A; }
    .foot { margin-top: 40px; display: flex; justify-content: space-between; font-size: 24px; font-weight: 550;
            color: rgba(243,239,230,.72); border-top: 2px solid rgba(243,239,230,.18); padding-top: 22px; }
  </style>
  <div class="glow"></div>
  <div class="big">${mark(420, '')}</div>
  <div class="wrap">
    <div class="brand">${mark(56, '#F3EFE6').replace('#FFFFFF', '#092F35')}welqor</div>
    <h1>${esc(headline)}</h1>
    <p class="line">Websites · Apps · Custom software · AI</p>
    <div class="foot"><span>welqor.in</span><span>Code that moves business</span></div>
  </div>`;
}

async function main() {
  fs.mkdirSync(path.join(PUBLIC, 'og'), { recursive: true });
  const only = process.argv.slice(2);
  const unknown = only.filter((r) => !SEO[r]);
  if (unknown.length) throw new Error(`Not in src/seo.json: ${unknown.join(', ')}`);
  const queue = Object.entries(SEO).filter(([route]) => !only.length || only.includes(route));
  await Promise.all(
    [1, 2, 3, 4].map(async (lane) => {
      while (queue.length) {
        const [route, page] = queue.shift();
        const file = path.join(PUBLIC, 'og', `${ogSlug(route)}.png`);
        const title = route === '/' ? 'Websites, apps and custom software, built properly.' : page.title;
        await shot(card(title), file, 1200, 630, false, lane);
        console.log(`og/${ogSlug(route)}.png`);
      }
    })
  );

  if (only.length) return;

  // ---------- Icons ----------

  // Home-screen icons: full-bleed tile colour (the phone rounds the corners).
  const solid = (size) => `
    <style>* { margin: 0 } body { width: ${size}px; height: ${size}px; background: #092F35;
      display: grid; place-items: center; overflow: hidden }</style>
    ${mark(Math.round(size * 0.78), '')}`;
  await shot(solid(180), path.join(PUBLIC, 'apple-touch-icon.png'), 180, 180);
  await shot(solid(192), path.join(PUBLIC, 'icon-192.png'), 192, 192);
  await shot(solid(512), path.join(PUBLIC, 'icon-512.png'), 512, 512);
  console.log('apple-touch-icon.png, icon-192.png, icon-512.png');

  // favicon.ico: the same shape as favicon.svg, PNG images inside an ICO wrapper.
  const sizes = [16, 32, 48];
  const pngs = [];
  for (const s of sizes) {
    const file = path.join(TMP, `fav-${s}.png`);
    await shot(`<style>*{margin:0}body{width:${s}px;height:${s}px;overflow:hidden}</style>${mark(s)}`, file, s, s, true);
    pngs.push(fs.readFileSync(file));
  }
  const header = Buffer.alloc(6 + 16 * sizes.length);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(sizes.length, 4);
  let offset = header.length;
  sizes.forEach((s, i) => {
    const e = 6 + 16 * i;
    header.writeUInt8(s, e); // width
    header.writeUInt8(s, e + 1); // height
    header.writeUInt16LE(1, e + 4); // colour planes
    header.writeUInt16LE(32, e + 6); // bits per pixel
    header.writeUInt32LE(pngs[i].length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += pngs[i].length;
  });
  fs.writeFileSync(path.join(PUBLIC, 'favicon.ico'), Buffer.concat([header, ...pngs]));
  console.log('favicon.ico');
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => fs.rmSync(TMP, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }));
