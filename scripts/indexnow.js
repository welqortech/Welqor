// Tells Bing, Yandex and the other IndexNow search engines that pages changed,
// so they come and read them now instead of in a few weeks. (Google does not
// take part: use "Request indexing" in Search Console for that.)
//
//   npm run indexnow            every page in the sitemap
//   npm run indexnow -- /faq    only these pages
//
// Run it after the new version is live. It sends page addresses and nothing else.

const fs = require('fs');
const path = require('path');
const SITE = require('../src/site.json');

const sitemap = fs.readFileSync(path.resolve(__dirname, '..', 'public', 'sitemap.xml'), 'utf8');
const all = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const asked = process.argv.slice(2).map((p) => SITE.url + p);
const urlList = asked.length ? asked : all;
const unknown = urlList.filter((u) => !all.includes(u));
const keyLocation = `${SITE.url}/${SITE.indexNowKey}.txt`;

(async () => {
  if (unknown.length) throw new Error(`Not in the sitemap: ${unknown.join(', ')}`);

  const key = await fetch(keyLocation, { signal: AbortSignal.timeout(15000) });
  if (!key.ok || (await key.text()).trim() !== SITE.indexNowKey) {
    throw new Error(`${keyLocation} is not live yet. Put the new version online first.`);
  }

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(SITE.url).host, key: SITE.indexNowKey, keyLocation, urlList }),
    signal: AbortSignal.timeout(30000),
  });
  if (!res.ok) throw new Error(`IndexNow answered ${res.status}: ${await res.text()}`);
  console.log(`IndexNow accepted ${urlList.length} pages (${res.status}).`);
})().catch((e) => {
  console.error(e.message);
  process.exitCode = 1;
});
