// The service pages (/services/...) and guides (/guides/...) hold a lot of
// text, so they are a separate file that loads only when one is opened.
// index.js loads it before React takes over such a page, App.jsx before
// moving to one, and the build before rendering them all.

let pages = null;

export const isDeep = (path) => /^\/(services\/.|guides(\/|$))/.test(path);

export const loadDeep = () =>
  import(/* webpackChunkName: "deep" */ './pages/deep-pages').then((m) => {
    pages = m.DEEP_PAGES;
  });

export const deepReady = () => pages !== null;
export const deepPage = (path) => pages?.[path];
