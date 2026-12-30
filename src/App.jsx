import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePath, scrollToHash } from './router';
import { isDeep, loadDeep, deepReady, deepPage } from './deep';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Loader from './components/Loader';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Industries from './pages/Industries';
import Solutions from './pages/Solutions';
import Technologies from './pages/Technologies';
import WorkProject from './pages/WorkProject';
import WorkTeam from './pages/WorkTeam';
import WorkCare from './pages/WorkCare';
import WorkHub from './pages/WorkHub';
import FaqPage from './pages/FaqPage';
import Support from './pages/Support';
import Connect from './pages/Connect';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import NotFound from './pages/NotFound';
import './pages/Deep.css';
import SEO from './seo.json';
import { SITE_URL } from './config';

// Page titles and descriptions live in seo.json, shared with the build
// (webpack.config.js), which writes them into each page's HTML too.
const PAGES = {
  '/': Home,
  '/about': About,
  '/services': Services,
  '/industries': Industries,
  '/solutions': Solutions,
  '/technologies': Technologies,
  '/work': WorkHub,
  '/work/project': WorkProject,
  '/work/team': WorkTeam,
  '/work/care': WorkCare,
  '/faq': FaqPage,
  '/support': Support,
  '/contact': Connect,
  '/terms': Terms,
  '/privacy': Privacy,
};
// The service pages and guides come from their own file: see deep.js.
const pageAt = (path) => PAGES[path] || deepPage(path);

const NOT_FOUND = { title: 'Page not found', description: SEO['/'].description };

function setMeta(selector, attr, value) {
  document.querySelector(selector)?.setAttribute(attr, value);
}

// Entry loader ("Sketch. Build. Launch."), about 2 seconds, on the landing
// page only, on computers only, and only the first time in a browser session
// (opened at /, or the first trip back to /). Every other page opens
// instantly, and so does every page on a phone or tablet.
const HOME = '/';
const FADE_IN = 160; // going back home: fade the loader in, then swap the page
const PLAY = 1600; // sketch, build, click
const OUT = 420; // zoom into the site

const reduceMotion = () =>
  typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// The intro plays once per browser session, then every page opens instantly.
// public/index.html reads the same flag before the page is shown.
const INTRO_KEY = 'welqor-intro';
const introSeen = () => {
  try {
    return sessionStorage.getItem(INTRO_KEY) === 'seen';
  } catch {
    return false;
  }
};
const markIntroSeen = () => {
  try {
    sessionStorage.setItem(INTRO_KEY, 'seen');
  } catch {
    /* storage blocked: the intro may play again, which is harmless */
  }
};
// Same rule as public/index.html.
const onComputer = () => window.matchMedia('(min-width: 1000px) and (hover: hover)').matches;
const skipIntro = () => reduceMotion() || !onComputer() || introSeen();

// Same rules as webpack.config.js, which writes the first page's head.
const fullTitle = (title) => (title.includes('Welqor') ? title : `${title} | Welqor`);
const ogImageFor = (route) =>
  `${SITE_URL}/og/${route === '/' || !SEO[route] ? 'home' : route.slice(1).replace(/\//g, '-')}.png`;

export default function App() {
  const path = usePath(); // where the URL is now
  const [shown, setShown] = useState(path); // the page actually rendered
  // The first render must match the saved HTML, which has no loader in it, so
  // the intro starts just after it (before anything is painted).
  const [intro] = useState(() => path === HOME && !skipIntro());
  const [phase, setPhase] = useState('idle');
  const first = useRef(true);

  const Page = pageAt(shown) || NotFound;
  const meta = (pageAt(shown) && SEO[shown]) || NOT_FOUND;

  // The home page's HTML hides the pre-rendered content until the loader is
  // up (see public/index.html), so it does not flash first. Show it now.
  useLayoutEffect(() => {
    if (intro) setPhase('play');
    document.documentElement.classList.remove('intro');
  }, [intro]);

  // Opened at the home page: play, then zoom into the site.
  useEffect(() => {
    if (!intro) return undefined;
    markIntroSeen();
    const t1 = setTimeout(() => setPhase('out'), PLAY);
    const t2 = setTimeout(() => setPhase('idle'), PLAY + OUT);
    return () => [t1, t2].forEach(clearTimeout);
  }, [intro]);

  // Page change: instant, except when going back to the home page.
  useEffect(() => {
    if (path === shown) return undefined;
    // A service page or guide: fetch that file first, then change the page. If
    // it cannot be fetched, let the browser open the saved page itself.
    if (isDeep(path) && !deepReady()) {
      let current = true;
      loadDeep()
        .then(() => {
          if (!current) return;
          setPhase('idle');
          setShown(path);
        })
        .catch(() => window.location.reload());
      return () => {
        current = false;
      };
    }
    if (path !== HOME || skipIntro()) {
      setPhase('idle');
      setShown(path);
      return undefined;
    }
    setPhase('in');
    const t1 = setTimeout(() => {
      setShown(path);
      setPhase('play');
    }, FADE_IN);
    const t2 = setTimeout(() => setPhase('out'), FADE_IN + PLAY);
    const t3 = setTimeout(() => setPhase('idle'), FADE_IN + PLAY + OUT);
    return () => [t1, t2, t3].forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);

  // New page: update the head, jump to the top (or the #section in the URL).
  // The first page's head is already right: the build writes it into the HTML.
  useLayoutEffect(() => {
    const title = fullTitle(meta.title);
    const url = SITE_URL + shown;
    const image = ogImageFor(shown);
    document.title = title;
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[property="og:image"]', 'content', image);
    setMeta('meta[property="og:image:alt"]', 'content', title);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', meta.description);
    setMeta('meta[name="twitter:image"]', 'content', image);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('link[rel="canonical"]', 'href', url);
    // On the first page, leave people where they are: on a slow phone they may
    // have started to scroll before this code arrived.
    if (!scrollToHash(window.location.hash, 'instant') && !first.current) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    first.current = false;
  }, [shown, meta]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Loader phase={phase} />
      <Nav visible />
      <Page />
      <Footer />
    </>
  );
}
