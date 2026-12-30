import { CASE_STUDIES } from '../work-content';
import { SITE_URL, whatsappLink } from '../config';
import { Link } from '../router';
import SEO from '../seo.json';
import Drawing from '../home/Drawing';
import JsonLd from '../components/JsonLd';
import NextStep from '../components/NextStep';
import { Crumb, PageLinks, Sources, Table } from './deep-parts';

// One service in full. Content: service-pages.js.
const contactFor = (ask) =>
  `/contact?topic=project&message=${encodeURIComponent(`${ask}\n\nA bit more about it: `)}`;

const WIDE = new Set(['site', 'bars', 'chat']); // drawings made for a wide frame

function Proof({ proof }) {
  const project = CASE_STUDIES.find((c) => c.slug === proof.project);
  return (
    <aside className="dp-proof" aria-label="Something we built">
      <h2>Something we built</h2>
      <p className="dp-proof__name">{project.name}</p>
      <p>{proof.text}</p>
      {project.status && <p>{project.status}.</p>}
      <p className="dp-proof__stack">Built with {project.stack.join(', ')}</p>
      <Link className="h-link" to={`/#${project.slug}`}>
        See the project<span className="sr-only">: {project.name}</span>
      </Link>
    </aside>
  );
}

export default function ServicePage({ page: s }) {
  const url = `${SITE_URL}/services/${s.slug}`;
  const [drawing, tone] = s.art;
  const contact = contactFor(s.ask);

  return (
    <main className="page dp" id="main">
      <JsonLd
        data={{
          '@graph': [
            {
              '@type': 'Service',
              '@id': `${url}#service`,
              name: s.name,
              serviceType: s.name,
              description: SEO[`/services/${s.slug}`].description,
              url,
              areaServed: 'Worldwide',
              provider: { '@id': `${SITE_URL}/#business` },
            },
            {
              '@type': 'FAQPage',
              '@id': `${url}#faq`,
              mainEntity: s.faq.map((x) => ({
                '@type': 'Question',
                name: x.q,
                acceptedAnswer: { '@type': 'Answer', text: x.a },
              })),
            },
          ],
        }}
      />

      <section className="p-hero">
        <div className="wrap">
          <Crumb to="/services" label="Services" />
          <h1 className="p-title">{s.h1}</h1>
          <p className="p-lede">{s.lede}</p>
          <div className="ns__go">
            <Link className="btn btn--primary" to={contact}>
              Get a fixed quote
            </Link>
            <a className="h-link" href={whatsappLink(`Hi Welqor, ${s.ask}`)} target="_blank" rel="noopener noreferrer">
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className={`dp-pic${WIDE.has(drawing) ? ' is-wide' : ''}`} style={{ background: `var(--${tone})` }}>
          <Drawing name={drawing} viewBox={WIDE.has(drawing) ? '0 0 480 240' : undefined} />
        </div>
        <dl className="dp-facts">
          <div>
            <dt>Usually takes</dt>
            <dd>{s.time}</dd>
          </div>
          <div>
            <dt>A good fit when</dt>
            <dd>{s.fit}</dd>
          </div>
          <div>
            <dt>Often built with</dt>
            <dd>{s.tools}</dd>
          </div>
        </dl>
      </div>

      <section className="h-sec wrap">
        <h2 className="h-title">{s.kindsTitle}</h2>
        <ul className="p-cols" style={{ '--n': s.kinds.length % 3 === 0 ? 3 : s.kinds.length }}>
          {s.kinds.map((k) => (
            <li key={k.title}>
              <h3>{k.title}</h3>
              <p>{k.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="p-band">
        <div className="dp-talk wrap">
          {s.sections.map((x) => (
            <section key={x.title}>
              <h2>{x.title}</h2>
              <div>
                {x.text.map((t) => (
                  <p key={t}>{t}</p>
                ))}
                {x.table && <Table {...x.table} label={x.title} />}
                <Sources items={x.sources} />
              </div>
            </section>
          ))}
        </div>
      </div>

      <div className="dp-pair h-sec wrap">
        <section>
          <h2>What you get</h2>
          <ul>
            {s.get.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </section>
        <Proof proof={s.proof} />
      </div>

      <section className="dp-faq wrap" aria-labelledby="dp-faq-title">
        <h2 className="h-title" id="dp-faq-title">
          Questions people ask.
        </h2>
        <dl>
          {s.faq.map((x) => (
            <div key={x.q}>
              <dt>{x.q}</dt>
              <dd>
                {x.a}
                <Sources items={x.sources} />
              </dd>
            </div>
          ))}
        </dl>
        <Link className="h-link" to="/faq">
          All questions
        </Link>
      </section>

      <div className="dp-more wrap">
        <PageLinks title="Before you decide" paths={s.guides.map((g) => `/guides/${g}`)} />
        <PageLinks title="Often built together" paths={s.related.map((r) => `/services/${r}`)} />
      </div>

      <div className="p-band">
        <NextStep
          title="Tell us what you need."
          text="A free 30-minute call with a founder, then a written scope, timeline and one fixed price."
          label="Get a fixed quote"
          to={contact}
          second={{ label: 'See how we work', to: '/work' }}
        />
      </div>
    </main>
  );
}
