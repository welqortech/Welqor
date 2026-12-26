import { Link } from '../router';
import './NextStep.css';

// How a page ends: a short heading, one line, one button and, where it
// helps, a second link for people who are not there yet.
export default function NextStep({ title, text, label, to, second }) {
  return (
    <section className="ns">
      <div className="wrap">
        <h2 className="ns__title">{title}</h2>
        {text && <p className="ns__text">{text}</p>}
        <div className="ns__go">
          <Link className="btn btn--primary" to={to}>
            {label}
          </Link>
          {second && (
            <Link className="h-link" to={second.to}>
              {second.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
