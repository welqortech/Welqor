import { GUIDES } from '../guides';
import { Link } from '../router';
import NextStep from '../components/NextStep';

export default function GuidesHub() {
  return (
    <main className="page dp" id="main">
      <section className="p-hero">
        <div className="wrap">
          <h1 className="p-title">Read this before you hire anyone.</h1>
          <p className="p-lede">
            Short, honest guides on what websites, apps and business software cost, and how to choose. Every outside
            number has its source beside it.
          </p>
        </div>
      </section>

      <section className="dp-cards wrap" aria-label="Guides">
        <ul>
          {GUIDES.map((g) => (
            <li key={g.slug}>
              <h2>
                <Link to={`/guides/${g.slug}`}>{g.h1}</Link>
              </h2>
              <p>{g.card}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="p-band">
        <NextStep
          title="Have a question we have not covered?"
          text="Ask us. If it helps others too, we will write a guide about it."
          label="Ask a question"
          to="/contact?topic=hello"
          second={{ label: 'Read the FAQs', to: '/faq' }}
        />
      </div>
    </main>
  );
}
