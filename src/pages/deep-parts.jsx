// Pieces shared by the service pages and the guides. Styles: Deep.css.
import SEO from '../seo.json';
import { Link } from '../router';

export function Crumb({ to, label }) {
  return (
    <nav className="dp-crumb" aria-label="Breadcrumb">
      <Link to={to}>{label}</Link>
    </nav>
  );
}

export function Table({ head, rows, label }) {
  return (
    <div className="dp-table" role="region" aria-label={label} tabIndex={0}>
      <table>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={h || i} scope="col">
                {h || <span className="sr-only">Compare</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([first, ...rest]) => (
            <tr key={first}>
              <th scope="row">{first}</th>
              {rest.map((cell, i) => (
                <td key={head[i + 1]}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Sources({ items }) {
  if (!items?.length) return null;
  return (
    <p className="dp-sources">
      {items.length === 1 ? 'Source: ' : 'Sources: '}
      {items.map((s, i) => (
        <span key={s.href}>
          {i > 0 && ', '}
          <a href={s.href} target="_blank" rel="noopener">
            {s.label}
          </a>
        </span>
      ))}
    </p>
  );
}

// A row of links to other pages, named as in seo.json.
export function PageLinks({ title, paths }) {
  return (
    <div className="dp-links">
      <h2>{title}</h2>
      <ul>
        {paths.map((p) => (
          <li key={p}>
            <Link className="h-link" to={p}>
              {SEO[p].name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
