import { SERVICE_DETAILS } from '../pages-content';
import SEO from '../seo.json';
import { Link } from '../router';
import NextStep from '../components/NextStep';
import Drawing from '../home/Drawing';
import './Services.css';

// The picture for each service: [drawing, background, part of the drawing to show]
const PICTURES = {
  websites: ['site', 'clay', '46 34 250 250'],
  'web-apps': ['bars', 'teal', '240 0 240 240'],
  'mobile-apps': ['phone', 'sage'],
  'custom-software': ['job', 'sand'],
  design: ['curve', 'teal'],
  ai: ['line', 'pine', '0 6 240 240'],
  cloud: ['uptime', 'gold'],
  care: ['month', 'blush'],
};

// The pages that say more about each service (named in seo.json).
const MORE = {
  websites: ['website-development', 'ecommerce-development'],
  'web-apps': ['web-app-development'],
  'mobile-apps': ['mobile-app-development', 'android-app-development', 'ios-app-development'],
  'custom-software': ['custom-software-development', 'erp-software-development', 'crm-development'],
  design: ['ui-ux-design'],
  ai: ['ai-development', 'ai-chatbot-development', 'business-automation'],
};

function Picture({ id }) {
  const [name, tone, part] = PICTURES[id];
  return (
    <span className="sv-pic" style={{ background: `var(--${tone})` }}>
      <Drawing name={name} viewBox={part} />
    </span>
  );
}

export default function Services() {
  return (
    <main className="page services-page" id="main">
      <section className="p-hero">
        <div className="wrap">
          <h1 className="p-title">Websites, apps and software, done properly.</h1>
          <p className="p-lede">
            Seven services, from a first website to ERP, AI and cloud. Book one on its own or combine them
            into a single project, with the same team and a fixed quote.
          </p>
          <nav aria-label="Services on this page">
            <ul className="sv-index">
              {SERVICE_DETAILS.map((s) => (
                <li key={s.slug}>
                  <a href={`#${s.slug}`}>
                    <Picture id={s.slug} />
                    {s.name}
                  </a>
                </li>
              ))}
              <li>
                <Link to="/work/care">
                  <Picture id="care" />
                  Care plans
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </section>

      <div className="wrap">
        {SERVICE_DETAILS.map((s) => (
          <section className="sv-item" id={s.slug} key={s.slug}>
            <Picture id={s.slug} />
            <div className="sv-item__body">
              <h2>{s.name}</h2>
              <p className="sv-item__text">{s.text}</p>
              <h3>What you get</h3>
              <ul className="sv-item__list">
                {s.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <dl className="sv-item__facts">
                <div>
                  <dt>Usually takes</dt>
                  <dd>{s.timeline}</dd>
                </div>
                <div>
                  <dt>A good fit when</dt>
                  <dd>{s.fit}</dd>
                </div>
                <div>
                  <dt>Often built with</dt>
                  <dd>{s.tools.join(', ')}</dd>
                </div>
              </dl>
              {MORE[s.slug] && (
                <ul className="sv-item__more">
                  {MORE[s.slug].map((m) => (
                    <li key={m}>
                      <Link className="h-link" to={`/services/${m}`}>
                        {SEO[`/services/${m}`].name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
      </div>

      <div className="p-band">
        <NextStep
          title="Know what you need? Get a fixed quote."
          text="A short call, then a written scope, timeline and price."
          label="Start a project"
          to="/contact?topic=project"
          second={{ label: 'Compare ways to work', to: '/work' }}
        />
      </div>
    </main>
  );
}
