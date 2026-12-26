import { PRIVACY, PRIVACY_LEDGER, LEGAL_UPDATED } from '../help-content';
import { SITE } from '../config';
import { Link } from '../router';
import './Legal.css';

export default function Privacy() {
  return (
    <main className="page legal privacy" id="main">
      <section className="p-hero">
        <div className="wrap">
          <h1 className="p-title">
            No cookies. No trackers. <br className="p-br" />
            No selling data.
          </h1>
          <p className="p-lede">
            That is the short version of our privacy policy. The rest of this page explains exactly
            what we collect, why, and for how long. Last updated {LEGAL_UPDATED}.
          </p>
        </div>
      </section>

      <section className="pv-hold wrap" aria-labelledby="pv-hold-title">
        <h2 className="h-title" id="pv-hold-title">
          What we hold, and why.
        </h2>
        <ul>
          {PRIVACY_LEDGER.map((row) => (
            <li key={row.what}>
              <h3>{row.what}</h3>
              <dl>
                <div>
                  <dt>For example</dt>
                  <dd>{row.examples}</dd>
                </div>
                <div>
                  <dt>Why</dt>
                  <dd>{row.why}</dd>
                </div>
                <div>
                  <dt>How long</dt>
                  <dd>{row.keep}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </section>

      <section className="p-band">
        <div className="pv-more h-sec wrap">
          {PRIVACY.map((s) => (
            <article key={s.id}>
              <h2>{s.title}</h2>
              {s.body.map((b) => (
                <p key={b.slice(0, 24)}>{b}</p>
              ))}
            </article>
          ))}
          <article>
            <h2>Ask, change or delete</h2>
            <p>
              Email <a href={`mailto:${SITE.email}?subject=Privacy%20request`}>{SITE.email}</a> with
              “Privacy request” in the subject. See also our{' '}
              <Link to="/terms">Terms &amp; Conditions</Link>.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
