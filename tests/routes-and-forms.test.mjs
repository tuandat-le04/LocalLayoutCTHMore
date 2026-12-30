import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isKnownRoute, getSeoForRoute } from '../src/client/data/seoMetadata.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function readProjectFile(relPath) {
  return fs.readFileSync(path.join(rootDir, relPath), 'utf8');
}

function extractInternalRoutes(source) {
  const matches = [...source.matchAll(/href=["'](\/[^"'#?]*)["']/g)];
  return [...new Set(matches.map((m) => m[1]))];
}

test('All routes declared in Header and Footer resolve to known App.jsx routes', () => {
  const headerSrc = readProjectFile('src/client/components/Header.jsx');
  const footerSrc = readProjectFile('src/client/components/Footer.jsx');
  const appSrc = readProjectFile('src/client/ClientApp.jsx');

  const headerRoutes = extractInternalRoutes(headerSrc);
  const footerRoutes = extractInternalRoutes(footerSrc);
  const allMenuFooterRoutes = [...new Set([...headerRoutes, ...footerRoutes])];

  assert.ok(allMenuFooterRoutes.length >= 10, 'Expected at least 10 menu/footer routes');

  for (const route of allMenuFooterRoutes) {
    assert.equal(
      isKnownRoute(route),
      true,
      `Route "${route}" from Header/Footer must be registered in seoMetadata.js`
    );
    assert.ok(
      appSrc.includes(`case '${route}':`),
      `Route "${route}" from Header/Footer must have a case in src/App.jsx`
    );
  }
});

test('Unknown routes are rejected by isKnownRoute and handled by NotFoundPage in App.jsx', () => {
  const appSrc = readProjectFile('src/client/ClientApp.jsx');
  assert.equal(isKnownRoute('/khong-ton-tai-xyz'), false);
  assert.equal(isKnownRoute('/random-missing-page'), false);
  assert.ok(appSrc.includes('<NotFoundPage />'), 'App.jsx must render NotFoundPage for default route');
});

test('vercel.json configures SPA fallback rewrite to /index.html', () => {
  const vercelCfg = JSON.parse(readProjectFile('vercel.json'));
  assert.ok(Array.isArray(vercelCfg.rewrites), 'vercel.json must define rewrites');
  assert.ok(
    vercelCfg.rewrites.some((r) => r.destination === '/index.html'),
    'vercel.json must rewrite routes to /index.html'
  );
});

test('Bilingual SEO metadata updates title and description between VI and EN', () => {
  const viHome = getSeoForRoute('/', 'vi');
  const enHome = getSeoForRoute('/', 'en');
  assert.notEqual(viHome.title, enHome.title);
  assert.ok(enHome.title.includes('Sustainable Wealth'));
  assert.ok(viHome.title.includes('Quản lý gia sản'));
});

test('Consultation forms use POST method, shared options, and accessible attributes', () => {
  const formFiles = [
    'src/client/components/ContactForm.jsx',
    'src/client/components/QuickModal.jsx',
  ];

  for (const file of formFiles) {
    const src = readProjectFile(file);
    assert.equal(/method=["']GET["']/i.test(src), false, `${file} must not use method="GET"`);
    assert.ok(/method=["']POST["']/.test(src), `${file} must explicitly set method="POST"`);
    assert.ok(/name=["']fullName["']/.test(src), `${file} must have name="fullName"`);
    assert.ok(/name=["']phone["']/.test(src), `${file} must have name="phone"`);
    assert.ok(/autoComplete=["']name["']/.test(src), `${file} must have autoComplete="name"`);
    assert.ok(/autoComplete=["']tel["']/.test(src), `${file} must have autoComplete="tel"`);
    assert.ok(/htmlFor=/.test(src), `${file} must associate labels with inputs via htmlFor`);
    assert.ok(/getPropertyTypeOptions/.test(src), `${file} must use shared getPropertyTypeOptions`);
    assert.ok(/getInterestOptions/.test(src), `${file} must use shared getInterestOptions`);
  }

  const homeSrc = readProjectFile('src/client/pages/HomePage.jsx');
  assert.ok(/<ContactForm\b/.test(homeSrc), 'HomePage.jsx must render shared <ContactForm />');
  assert.equal(/<form\b/.test(homeSrc), false, 'HomePage.jsx must not duplicate an inline <form>');
});
