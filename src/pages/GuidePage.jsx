import { SITE_URL } from '../config';
import SEO from '../seo.json';
import JsonLd from '../components/JsonLd';
import NextStep from '../components/NextStep';
import { Crumb, PageLinks, Sources, Table } from './deep-parts';

const day = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

const idFor = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function Block({ block, heading }) {
  if (block.h) return <h2 id={idFor(block.h)}>{block.h}</h2>;
  if (block.p) return <p>{block.p}</p>;
  if (block.list) {
    return (
      <ul>
        {block.list.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    );
  }
  return <Table {...block.table} label={heading} />;
}

// One guide. Content: guides.js.
export default function GuidePage({ guide: g }) {
  const path = `/guides/${g.slug}`;
  const url = SITE_URL + path;
  const org = { '@type': 'Organization', '@id': `${SITE_URL}/#business`, name: 'Welqor', url: `${SITE_URL}/` };
  let heading = g.h1;

  return (
    <main className="page dp" id="main">
      <JsonLd
        data={{
          '@type': 'Article',
          '@id': `${url}#article`,
          headline: g.h1,
          description: SEO[path].description,
          image: `${SITE_URL}/og/guides-${g.slug}.png`,
          datePublished: g.published,
          dateModified: g.updated,
          author: org,
          publisher: org,
          mainEntityOfPage: url,
          inLanguage: 'en',
          ...(g.sources.length ? { citation: g.sources.map((s) => s.href) } : {}),
        }}
      />

      <article>
        <header className="p-hero">
          <div className="wrap">
            <Crumb to="/guides" label="Guides" />
            <h1 className="p-title dp-long">{g.h1}</h1>
            <p className="dp-date">
              By Welqor. Updated <time dateTime={g.updated}>{day(g.updated)}</time>
            </p>
          </div>
        </header>

        <div className="dp-read wrap">
          <p className="dp-answer">{g.answer}</p>
          {g.blocks.map((b, i) => {
            if (b.h) heading = b.h;
            return <Block key={i} block={b} heading={heading} />;
          })}
          <Sources items={g.sources} />
        </div>
      </article>

      <div className="dp-more wrap">
        <PageLinks title="How we can help" paths={g.services.map((s) => `/services/${s}`)} />
        <PageLinks title="More guides" paths={Object.keys(SEO).filter((p) => p.startsWith('/guides/') && p !== path)} />
      </div>

      <div className="p-band">
        <NextStep
          title={g.next.title}
          text={g.next.text}
          label="Book a free call"
          to={`/contact?topic=project&mode=call&message=${encodeURIComponent(g.next.ask)}`}
        />
      </div>
    </main>
  );
}
