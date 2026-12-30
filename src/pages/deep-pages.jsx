// Every page in the separate file described in ../deep.js.
import { SERVICE_PAGES } from '../service-pages';
import { GUIDES } from '../guides';
import ServicePage from './ServicePage';
import GuidePage from './GuidePage';
import GuidesHub from './GuidesHub';

export const DEEP_PAGES = {
  '/guides': GuidesHub,
  ...Object.fromEntries(SERVICE_PAGES.map((s) => [`/services/${s.slug}`, () => <ServicePage page={s} />])),
  ...Object.fromEntries(GUIDES.map((g) => [`/guides/${g.slug}`, () => <GuidePage guide={g} />])),
};
