const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const webpack = require('webpack');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const SEO = require('./src/seo.json');
const SITE = require('./src/site.json');

// One HTML file per page (about.html, work/team.html ...), each with its own
// title, description and canonical address. After the build,
// scripts/prerender.js renders every page into its file, so the content is
// readable without JavaScript. Vercel serves them at clean URLs (cleanUrls
// in vercel.json) and serves 404.html, with a real 404 status, for anything else.
const fileFor = (route) => (route === '/' ? 'index.html' : `${route.slice(1)}.html`);
const urlFor = (route) => SITE.url + route;

// "About Us | Welqor", but not "Contact Welqor ... | Welqor".
const fullTitle = (title) => (title.includes('Welqor') ? title : `${title} | Welqor`);

// The 1200x630 share image for each page, made by scripts/make-images.js
// into public/og/ (home.png, work-team.png ...).
const ogSlug = (route) => (route === '/' ? 'home' : route.slice(1).replace(/\//g, '-'));
const ogImageFor = (route) => `${SITE.url}/og/${ogSlug(route)}.png`;

// Business details for search engines (schema.org), the same on every page.
const BUSINESS = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE.url}/#business`,
  name: 'Welqor',
  slogan: SITE.slogan,
  description: SEO['/'].description,
  url: `${SITE.url}/`,
  logo: `${SITE.url}/icon-512.png`,
  image: ogImageFor('/'),
  email: SITE.email,
  telephone: SITE.phone,
  address: {
    '@type': 'PostalAddress',
    addressCountry: SITE.country,
  },
  areaServed: 'Worldwide',
  founder: SITE.founders.map(({ name, jobTitle }) => ({
    '@type': 'Person',
    name,
    jobTitle,
    url: `${SITE.url}/about`,
    worksFor: { '@id': `${SITE.url}/#business` },
  })),
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: SITE.phone,
    email: SITE.email,
    url: `${SITE.url}/contact`,
    areaServed: 'Worldwide',
    availableLanguage: 'English',
  },
  // Every service that has its own page.
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: Object.keys(SEO)
      .filter((r) => r.startsWith('/services/'))
      .map((r) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: SEO[r].name, url: urlFor(r) },
      })),
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:30',
    closes: '18:30',
  },
  ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
};
// The site itself. This is what makes Google show "Welqor" as the site name
// above each result, rather than "welqor.in".
const WEBSITE = {
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  name: 'Welqor',
  alternateName: ['welqor.in', 'Welqor Software Studio'],
  url: `${SITE.url}/`,
  inLanguage: 'en-IN',
  publisher: { '@id': BUSINESS['@id'] },
};

// Home > How we work > Dedicated teams, shown in place of the URL in results.
const breadcrumbFor = (route) => {
  const parts = route.split('/').filter(Boolean);
  const trail = ['/', ...parts.map((_, i) => `/${parts.slice(0, i + 1).join('/')}`)];
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((r, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: SEO[r].name,
      item: urlFor(r === '/' ? '/' : r),
    })),
  };
};

// One JSON-LD block per page. Safe inside <script>: "<" is escaped, so no
// "</script>" can close the tag early.
const schemaFor = (route) => {
  const { '@context': context, ...business } = BUSINESS;
  const graph = [business, WEBSITE, ...(route && route !== '/' ? [breadcrumbFor(route)] : [])];
  return JSON.stringify({ '@context': context, '@graph': graph }).replace(/</g, '\\u003c');
};

const PAGES = [
  ...Object.entries(SEO).map(([route, page]) => ({
    file: fileFor(route),
    page: {
      ...page,
      fullTitle: fullTitle(page.title),
      image: ogImageFor(route),
      type: route.startsWith('/guides/') ? 'article' : 'website',
    },
    url: urlFor(route),
    schema: schemaFor(route),
  })),
  {
    file: '404.html',
    page: {
      title: 'Page not found',
      fullTitle: fullTitle('Page not found'),
      description: SEO['/'].description,
      image: ogImageFor('/'),
      type: 'website',
    },
    url: null,
    schema: schemaFor(null),
  },
];

// Used by the footer: React's first render must match the saved HTML exactly.
const year = new webpack.DefinePlugin({ BUILD_YEAR: new Date().getFullYear() });

const babel = { test: /\.jsx?$/, exclude: /node_modules/, use: 'babel-loader' };
const assets = (emit) => ({
  test: /\.(png|jpe?g|gif|svg|webp|avif|ico|woff2?)$/i,
  type: 'asset/resource',
  generator: { emit },
});

module.exports = (env, argv) => {
  const isDev = argv.mode !== 'production';

  const client = {
    name: 'client',
    entry: './src/index.js',

    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: isDev ? 'assets/[name].js' : 'assets/[name].[contenthash:8].js',
      assetModuleFilename: 'assets/[name].[contenthash:8][ext]',
      publicPath: '/', // absolute, so nested routes like /work/team still find the bundle
      clean: true,
    },

    resolve: { extensions: ['.js', '.jsx'] },

    module: {
      rules: [
        babel,
        {
          test: /\.css$/i,
          // Production: a real stylesheet <link>, so pre-rendered pages are
          // styled before (and without) JavaScript.
          use: [isDev ? 'style-loader' : MiniCssExtractPlugin.loader, 'css-loader'],
        },
        assets(true),
      ],
    },

    plugins: [
      year,
      ...(isDev ? [] : [new MiniCssExtractPlugin({ filename: 'assets/[name].[contenthash:8].css' })]),
      ...PAGES.map(
        ({ file, page, url, schema }) =>
          new HtmlWebpackPlugin({
            template: './public/index.html',
            favicon: './public/favicon.svg',
            filename: file,
            page,
            url,
            schema,
            verification: SITE.googleSiteVerification,
            bingVerification: SITE.bingSiteVerification,
            intro: file === 'index.html', // the intro animation plays on the landing page only
          })
      ),
    ],

    devtool: isDev ? 'eval-cheap-module-source-map' : false,

    devServer: {
      port: Number(process.env.PORT) || 3000,
      open: true,
      hot: true,
      historyApiFallback: {
        rewrites: Object.keys(SEO)
          .filter((r) => r !== '/')
          .map((r) => ({ from: new RegExp(`^${r}/?$`), to: `/${fileFor(r)}` })),
      },
    },

    performance: { hints: false },
  };

  // A Node build of the app, used only by scripts/prerender.js.
  const server = {
    name: 'server',
    target: 'node',
    entry: './src/prerender.jsx',
    output: {
      path: path.resolve(__dirname, 'build-ssr'),
      filename: 'prerender.js',
      library: { type: 'commonjs2' },
      assetModuleFilename: 'assets/[name].[contenthash:8][ext]', // same URLs as the client
      publicPath: '/',
      clean: true,
    },
    resolve: { extensions: ['.js', '.jsx'] },
    module: {
      rules: [babel, { test: /\.css$/i, type: 'asset/source' }, assets(false)],
    },
    plugins: [year],
    optimization: { minimize: false },
    performance: { hints: false },
  };

  return isDev ? client : [client, server];
};

module.exports.PAGES = PAGES;
module.exports.fileFor = fileFor;
module.exports.ogSlug = ogSlug;
