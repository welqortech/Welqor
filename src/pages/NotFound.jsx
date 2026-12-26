import { Link } from '../router';
import { PAGES } from '../components/Nav';
import './Legal.css';

export default function NotFound() {
  return (
    <main className="page" id="main">
      <section className="p-hero nf">
        <div className="wrap">
          <h1 className="p-title">This page does not exist.</h1>
          <p className="p-lede">The link may be old, or the address mistyped. Try one of these.</p>
          <ul>
            {[...PAGES, { to: '/contact', label: 'Contact' }].map((p) => (
              <li key={p.to}>
                <Link className="h-link" to={p.to}>
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
