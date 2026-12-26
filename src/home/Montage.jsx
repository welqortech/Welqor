import { WALL, WALL_TITLE } from '../home-content';
import { Link } from '../router';
import Drawing from './Drawing';
import './Montage.css';

// The picture wall: every kind of thing we build (home/Drawing.jsx). Tiles
// sit edge to edge, square or two columns wide. Each links to its service.
export default function Montage() {
  return (
    <section className="wl" id="what" aria-labelledby="wl-title">
      <div className="wl__title">
        <h2 id="wl-title">
          {WALL_TITLE.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h2>
      </div>
      <ul>
        {WALL.map((t) => (
          <li key={t.name} className={`wl__tile is-${t.tone}${t.wide ? ' is-wide' : ''} wl__tile--${t.art}`}>
            <Link to={t.to}>
              <span className="wl__name">{t.name}</span>
              <Drawing name={t.art} viewBox={t.wide ? '0 0 480 240' : undefined} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
