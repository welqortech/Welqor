import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/fonts.css';
import './styles/base.css';
import { inject } from '@vercel/analytics';
import App from './App';
import { currentPath, setServerPath } from './router';
import { isDeep, loadDeep } from './deep';

// Vercel Web Analytics: cookie-free page views (turn it on in the Vercel
// project under Analytics). Route changes are picked up automatically.
inject();

// The page arrives pre-rendered (scripts/prerender.js) and React takes it over
// as it is. That is much lighter on a phone than building it all again.
// These two pages show times and dates straight away, so there React starts
// afresh with the visitor's clock instead of the build's.
const LIVE = ['/contact', '/support'];
const root = document.getElementById('root');
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);
setServerPath(currentPath());
const start = () => {
  if (root.hasChildNodes() && !LIVE.includes(currentPath())) hydrateRoot(root, app);
  else createRoot(root).render(app);
};
// A service page or guide needs its own file first. The saved page is already
// on screen, and its links still work, so nobody waits for this.
if (isDeep(currentPath())) loadDeep().then(start);
else start();
