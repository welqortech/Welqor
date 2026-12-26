import { HERO } from '../home-content';
import { Link } from '../router';
import { BookingScreen, DocVaultScreen, TaskFlowScreen } from './ProjectArt';
import './HomeHero.css';

// One centred column: headline, one sentence, two actions, then the work
// itself. The three devices show real projects (home/ProjectArt.jsx).
export default function HomeHero() {
  return (
    <section className="hh">
      <div className="hh__copy wrap">
        <h1 className="hh__title">{HERO.title}</h1>
        <p className="hh__lede">{HERO.lede}</p>
        <div className="hh__ctas">
          <Link className="btn btn--primary" to="/contact?topic=project">
            Start a project
          </Link>
          <Link className="h-link" to="/#projects">
            See our work
          </Link>
        </div>
      </div>

      <figure className="hh__scene">
        <div className="sc" aria-hidden="true">
          <div className="sc__tablet">
            <div className="sc__glass">
              <TaskFlowScreen />
            </div>
          </div>
          <div className="sc__laptop">
            <div className="sc__lid">
              <div className="sc__glass">
                <DocVaultScreen />
              </div>
            </div>
            <div className="sc__base" />
          </div>
          <div className="sc__phone">
            <div className="sc__glass">
              <BookingScreen />
            </div>
          </div>
        </div>
        <figcaption className="wrap">
          <span className="hh__for-wide">{HERO.caption}</span>
          <span className="hh__for-phone">{HERO.captionPhone}</span>
        </figcaption>
      </figure>
    </section>
  );
}
