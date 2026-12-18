import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { escapeHtml } from './article-template.mjs';
const site = JSON.parse(await readFile('content/site.json', 'utf8'));
const articles = await Promise.all((await readdir('content/articles')).filter(name => name.endsWith('.json')).map(async name => JSON.parse(await readFile(`content/articles/${name}`, 'utf8'))));
const index = await readFile('dist/articles/index.html', 'utf8');
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const home = await readFile('dist/index.html', 'utf8');
assert(home.includes('Joshua Pellicer'));
assert(!home.includes('Joshua Fulkner'));
assert(!home.includes('Sam Depp'));
assert(!home.includes('Co-Founder &amp; CTO'));
function assertNoPartnerLink(html, label) {
  assert(!html.includes('href="/partner-program/"'), `${label} must not link to the partner page`);
  assert(!html.includes('>Partner Program<'), `${label} must not label a Partner Program link`);
}
assertNoPartnerLink(index, 'Article index');
assertNoPartnerLink(home, 'Homepage');
assert(!home.includes('name="robots" content="noindex'), 'Homepage must stay indexable');
assert(!index.includes('name="robots" content="noindex'), 'Article index must stay indexable');
for (const article of articles) {
  const path = `/articles/${article.slug}/`;
  const html = await readFile(`dist${path}index.html`, 'utf8');
  assertNoPartnerLink(html, path);
  assert(!html.includes('name="robots" content="noindex'), `${path} must stay indexable`);
  assert(html.includes(`<h1>${escapeHtml(article.title)}</h1>`), 'Raw HTML headline');
  assert(html.includes(`<link rel="canonical" href="${site.url}${path}">`), 'Canonical');
  assert(html.includes(`<meta name="description" content="${escapeHtml(article.description)}">`));
  assert(html.includes(`<meta property="og:type" content="article">`));
  for (const section of article.sections) for (const paragraph of section.paragraphs) assert(html.includes(escapeHtml(paragraph)), 'Every paragraph in raw HTML');
  const jsonld = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  assert.equal(jsonld.headline, article.title);
  assert.equal(jsonld.description, article.description);
  assert.equal(jsonld.url, site.url + path);
  assert.equal(jsonld.author.name, site.name);
  assert(index.includes(`href="${path}"`), 'Index links to article');
  assert(sitemap.includes(`<loc>${site.url}${path}</loc>`));
  assert.equal((html.match(/<h1>/g) ?? []).length, 1);
  assert(!html.includes('src="/assets/'), 'Static articles need no app JavaScript');
  for (const [, href] of html.matchAll(/href="([^"#]+)"/g)) {
    if (!href.startsWith('/')) continue;
    const clean = href.split(/[?#]/)[0];
    const disk = `dist${clean}${clean.endsWith('/') ? 'index.html' : ''}`;
    if (clean === '/book') await stat('dist/book/index.html');
    else await stat(disk);
  }
}
for (const route of ['book', 'inquire', 'sow', 'partner-program']) {
  const entry = await readFile(`dist/${route}/index.html`, 'utf8');
  assert(entry.includes(home.match(/<script type="module"[^>]*><\/script>/)[0]), `Preserved ${route} app bundle`);
  assert(entry.includes('<div id="root"></div>'), `Preserved ${route} React root`);
}
assert((await readFile('dist/book/index.html', 'utf8')).includes(`rel="canonical" href="${site.url}/inquire/"`), 'Booking canonical');
assert((await readFile('dist/sow/index.html', 'utf8')).includes('name="robots" content="noindex, nofollow"'), 'Do not index SOW entry');
assert.equal(await readFile('dist/404.html', 'utf8'), home, 'Preserved SPA fallback');
assert(!sitemap.includes('/sow'), 'Do not index private workspace');
assert(!sitemap.includes('client-feedback'), 'Do not index feedback form');
console.log(`Raw HTML, metadata, JSON-LD, internal links and app entry checks passed (${articles.length} article).`);

const services = JSON.parse(await readFile('content/services.json', 'utf8'));
for (const service of services) {
  const route = `/services/${service.slug}/`;
  const html = await readFile(`dist${route}index.html`, 'utf8');
  assertNoPartnerLink(html, route);
  assert(html.includes(`<h1>${escapeHtml(service.title)}</h1>`));
  assert(html.includes(`rel="canonical" href="${site.url}${route}"`));
  assert(html.includes('action="/inquire/" method="get"'));
  assert(html.includes(`name="service" value="${service.slug}"`));
  assert(html.includes('Get started →'));
  assert(!html.includes('type="email"'));
  const jsonld = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  assert.equal(jsonld['@type'], 'Service');
  assert.equal(jsonld.url, site.url + route);
  assert(sitemap.includes(`<loc>${site.url}${route}</loc>`));
  for (const [, href] of html.matchAll(/href="([^"#]+)"/g)) {
    if (!href.startsWith('/')) continue;
    const clean=href.split(/[?#]/)[0];
    await stat(`dist${clean}${clean.endsWith('/') ? 'index.html' : ''}`);
  }
}
console.log(`Service funnel checks passed (${services.length} pages).`);

assert((await readFile('dist/inquire/index.html', 'utf8')).includes(`rel="canonical" href="${site.url}/inquire/"`), 'Inquiry canonical');
for (const name of await readdir('dist/assets')) {
  if (!name.endsWith('.js')) continue;
  const bundle = await readFile(`dist/assets/${name}`, 'utf8');
  assert(!bundle.includes('calendly.com/jon-aiifyit/30min'), 'Broken calendar must not be linked or loaded by shipped code');
}

assert(!sitemap.includes('/book/'), 'Do not index duplicate booking alias');

const offer = await readFile('dist/partner-program/index.html', 'utf8');
const offerRedirect = await readFile('dist/new-offer/index.html', 'utf8');
const robots = await readFile('dist/robots.txt', 'utf8');
assert(offer.includes('name="robots" content="noindex, nofollow"'), 'Hidden offer is noindex');
assert(offer.includes('name="googlebot" content="noindex, nofollow"'), 'Hidden offer is noindex for googlebot');
assert(offer.includes('name="bingbot" content="noindex, nofollow"'), 'Hidden offer is noindex for bingbot');
assert(offer.includes('<title>Offer AI Agent Swarms Under Your Brand | AIify Partner Program</title>'));
assert(offer.includes('content="Offer your clients done-for-them AI agent swarms under your brand. You keep the client and set the price. We co-manage the work behind you for a fixed fee."'));
assert(offer.includes('<h1>Give your clients a premium AI offer under your brand.</h1>'));
assert(offer.includes('Message us'));
assert(!offer.includes('Get a quote'));
assert(offer.includes('We reply personally. No automated sequence.'));
assert(offer.includes(`rel="canonical" href="${site.url}/partner-program/"`));
assert(offer.includes(`property="og:url" content="${site.url}/partner-program/"`));
assert(offer.includes('mailto:joshua@aiifyit.com'));
assert(offer.includes('Source%3A%20%2Fpartner-program'), 'Quote draft names the offer page');
assert(!offer.includes('/images/offer/hero.webp'), 'Graphic hero needs no photo preload');
assert(offer.includes(`${site.url}/images/offer/hero.jpg`));
assert(!offer.includes('Book a call'));
assert(!offer.includes('Get your quarterly goals done'));
assert(!offer.includes('The tool is not the problem'));
assert(!offer.includes('calendly.com'), 'Hidden offer must use the mailto handoff');
assert.notEqual(offer, home, 'Offer entry is its own document, not the homepage shell');
assert(offerRedirect.includes('http-equiv="refresh"'), 'Old URL uses a meta refresh');
assert(offerRedirect.includes('location.replace'), 'Old URL uses JS location.replace');
assert(offerRedirect.includes('location.search') && offerRedirect.includes('location.hash'), 'Redirect preserves query and hash');
assert(offerRedirect.includes(`rel="canonical" href="${site.url}/partner-program/"`), 'Redirect canonical points at the new URL');
assert(offerRedirect.includes('name="robots" content="noindex, nofollow"'), 'Redirect is noindex');
assert(!offerRedirect.includes('<div id="root"></div>'), 'Old URL is a static redirect, not the app shell');
assert(!sitemap.includes('new-offer'), 'Do not list the old offer URL in the sitemap');
assert(!sitemap.includes('partner-program'), 'Do not list the hidden offer in the sitemap');
assert(!sitemap.includes('/partners/'), 'Do not publish a partners route');
assert(!robots.includes('new-offer'), 'Do not list the old offer URL in robots.txt');
assert(!robots.includes('partner-program'), 'Do not list the hidden offer in robots.txt');
assert(!robots.includes('Disallow: /partner-program'), 'Do not Disallow the partner page; crawlers must be able to see noindex');
assert.equal(robots, `User-agent: *\nAllow: /\nDisallow: /sow\nDisallow: /client-feedback/\nSitemap: ${site.url}/sitemap.xml\n`);
assert(!home.includes('new-offer'), 'Homepage shell must not link the old offer URL');
assert(!home.includes('partner-program'), 'Homepage shell must not link the hidden offer');
for (const file of [
  'src/components/layout/Header.tsx',
  'src/components/layout/Footer.tsx',
  'scripts/article-template.mjs',
  'src/pages/MarketingPage.tsx',
  'src/data/constants.ts',
  'content/site.json',
]) {
  const text = await readFile(file, 'utf8');
  assert(!text.includes('new-offer'), `${file} must not link the old offer URL`);
  assert(!/\/partners(?!-)/.test(text), `${file} must not add a partners route`);
}
for (const file of [
  'src/components/layout/Header.tsx',
  'src/components/layout/Footer.tsx',
  'scripts/article-template.mjs',
  'src/pages/MarketingPage.tsx',
  'src/data/constants.ts',
  'content/site.json',
]) {
  const text = await readFile(file, 'utf8');
  assert(!text.includes('partner-program'), `${file} must not link the partner page`);
  assert(!text.includes('>Partner Program<'), `${file} must not show a Partner Program nav label`);
}
for (const route of ['book', 'inquire']) {
  const html = await readFile(`dist/${route}/index.html`, 'utf8');
  assertNoPartnerLink(html, route);
  assert(html.includes('<noscript>'));
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  assert(html.includes('<h1>Get started</h1>'));
  assert(html.includes('mailto:joshua@aiifyit.com'));
  assert(html.includes('<title>Get started | AIify</title>'));
}

const homeCopy = JSON.parse(await readFile('src/data/homeCopy.json', 'utf8'));
assert(home.includes(`<h1>${escapeHtml(homeCopy.hero.heading)}</h1>`));
assert(home.includes(escapeHtml(homeCopy.hero.body)));
assert(home.includes(escapeHtml(homeCopy.economics.body)));
assert(home.includes('Your first company account is $10,000 a month. Each account after that is $4,000 a month.'));
assert(home.includes(escapeHtml(homeCopy.quote.body)));
assert.equal((home.match(/<h1\b/g) ?? []).length, 1);
const initialRoot = home.slice(home.indexOf('<div id="root">'));
for (const section of ['intro', 'model', 'evidence', 'economics', 'ownership', 'about', 'quote', 'explore']) {
  assert(initialRoot.includes(escapeHtml(homeCopy[section].heading)), `${section} heading in initial HTML`);
}
for (const faq of homeCopy.ownership.questions) {
  assert(initialRoot.includes(escapeHtml(faq.q)));
  assert(initialRoot.includes(escapeHtml(faq.a)));
}
assert.equal(homeCopy.ownership.questions.length, 6);
for (const value of ['Joshua Pellicer', 'Founder and CEO', homeCopy.about.body]) assert(initialRoot.includes(escapeHtml(value)));
assert(initialRoot.includes('src="/images/team/joshua.jpg"'));
assert(initialRoot.includes('href="/about/">More about AIify</a>'));
assert(initialRoot.indexOf('id="ownership"') < initialRoot.indexOf('id="about"'));
assert(initialRoot.indexOf('id="about"') < initialRoot.indexOf('id="quote"'));
assert(!/calendly|timewithjosh|href="\/book\/?"/i.test(home));
const homeHead = home.slice(0, home.indexOf('</head>'));
const faqSchemas = [...homeHead.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  .map(match => JSON.parse(match[1])).filter(schema => schema['@type'] === 'FAQPage');
assert.equal(faqSchemas.length, 1, 'Homepage has one FAQPage schema in the document head');
assert.equal(faqSchemas[0]['@context'], 'https://schema.org');
assert.deepEqual(faqSchemas[0].mainEntity, homeCopy.ownership.questions.map(({ q, a }) => ({
  '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a },
})));
assert(!initialRoot.includes('application/ld+json'), 'FAQ schema stays outside the React root');
const originalHome = await readFile('index.html', 'utf8');
assert.equal(home.match(/<title>.*?<\/title>/)[0], originalHome.match(/<title>.*?<\/title>/)[0]);
for (const meta of ['name="description"', 'property="og:image"', 'name="twitter:image"']) {
  const pattern = new RegExp(`<meta ${meta} content="[^"]*"`);
  assert.equal(home.match(pattern)[0], originalHome.match(pattern)[0]);
}
assert(home.includes(`property="og:image" content="${site.url}/og-image.png"`));
assert(home.includes(`name="twitter:image" content="${site.url}/og-image.png"`));
const png = await readFile('dist/og-image.png');
assert.deepEqual(png.subarray(0, 8), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
assert.equal(png.toString('ascii', 12, 16), 'IHDR');
assert.equal(png.readUInt32BE(16), 1200);
assert.equal(png.readUInt32BE(20), 630);
assert(png.includes(Buffer.from('IDAT')) && png.includes(Buffer.from('IEND')), 'PNG contains image data and an end chunk');
for (const slug of ['about', 'terms']) {
  const page = JSON.parse(await readFile(`content/pages/${slug}.json`, 'utf8'));
  const html = await readFile(`dist/${slug}/index.html`, 'utf8');
  assertNoPartnerLink(html, slug);
  assert(!/noindex/i.test(html), `${slug} stays indexable`);
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  assert(html.includes(`<h1>${escapeHtml(page.heading)}</h1>`));
  assert(html.includes(escapeHtml(page.intro)));
  assert(html.includes(`rel="canonical" href="${site.url}/${slug}/"`));
  assert(!html.includes('type="module"'), 'Static information pages need no app JS');
  assert(sitemap.includes(`<loc>${site.url}/${slug}/</loc>`));
  if (page.founder) {
    assert(html.includes('src="/images/team/joshua.jpg"'));
    await stat('dist/images/team/joshua.jpg');
    assert(html.includes(escapeHtml(page.founder.bio)));
    assert(!/87%|millions saved/.test(html));
  }
  for (const section of page.sections ?? []) {
    assert(html.includes(`<h2>${escapeHtml(section.title)}</h2>`));
    for (const paragraph of section.paragraphs) assert(html.includes(escapeHtml(paragraph)));
  }
  if (slug === 'terms') {
    const engagement = "An engagement starts with 90 days on a month-to-month basis. After those 90 days, there is an 18-month commitment. Either way, cancelling takes 30 days' notice.";
    const summary = 'This is a summary, not the agreement itself. A signed engagement, if we work together, is what governs the actual work.';
    const security = 'AIify carries cyber insurance and has an advanced company security protocol that covers the business, all team members, and our clients, with an utmost focus on safety and innovation.';
    for (const text of [engagement, summary, security]) assert(html.includes(escapeHtml(text)));
    assert(html.indexOf('<h2>Engagement length and cancellation</h2>') < html.indexOf('<h2>Security</h2>'));
    assert(html.indexOf('<h2>Security</h2>') < html.indexOf('<h2>Contact</h2>'));
  }
  for (const href of ['/about/', '/privacy/', '/terms/']) assert(html.includes(`href="${href}"`));
  assert(!html.includes('href="/privacypolicy/"'), `${slug} footer points at the old privacy URL`);
}
{
  const html = await readFile('dist/privacy/index.html', 'utf8');
  assertNoPartnerLink(html, '/privacy/');
  assert(!/noindex/i.test(html), '/privacy/ stays indexable');
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  assert(html.includes('<h1>Privacy Notice</h1>'));
  assert(html.includes('Effective December 18, 2026'));
  assert(html.includes('<h2>20. Contact us</h2>'));
  assert(html.includes(`rel="canonical" href="${site.url}/privacy/"`));
  assert(!html.includes('type="module"'), 'Privacy notice needs no app JavaScript');
  assert.equal((html.match(/<table>/g) ?? []).length, 5);
  assert(!html.includes('[Confirm'));
  assert(!html.includes('[If/when'));
  assert(!html.includes('[Terms of Use]'));
  assert(!html.includes('date of publication'));
  assert(!html.includes('Review memo'));
  assert(!html.includes('not a complete legal policy'));
  assert(html.includes('href="/terms/">Terms of Use</a>'));
  assert(sitemap.includes(`<loc>${site.url}/privacy/</loc>`));
  assert(!sitemap.includes('/privacypolicy/'), 'Do not list the old privacy URL in the sitemap');
  for (const href of ['/about/', '/privacy/', '/terms/']) assert(html.includes(`href="${href}"`));
}
{
  const html = await readFile('dist/form-consent/index.html', 'utf8');
  assertNoPartnerLink(html, '/form-consent/');
  assert(!/noindex/i.test(html), '/form-consent/ stays indexable');
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
  assert(html.includes('<h1>Form Consent</h1>'));
  assert(html.includes(`rel="canonical" href="${site.url}/form-consent/"`));
  assert(!html.includes('type="module"'), 'Form consent needs no app JavaScript');
  assert(!html.includes('[Confirm'));
  assert(!html.includes('[Counsel'));
  assert(!html.includes('[Developer'));
  assert(!html.includes('Checking the phone/text box is optional'));
  assert(!html.includes('By checking this box'));
  assert(html.includes('href="/privacy/">Privacy Notice</a>'));
  assert(html.includes('href="/terms/">Terms</a>'));
  assert(sitemap.includes(`<loc>${site.url}/form-consent/</loc>`));
  for (const href of ['/about/', '/privacy/', '/terms/']) assert(html.includes(`href="${href}"`));
}
{
  const html = await readFile('dist/privacypolicy/index.html', 'utf8');
  assert(html.includes('http-equiv="refresh"'), '/privacypolicy/ uses a meta refresh');
  assert(html.includes('location.replace'), '/privacypolicy/ uses JS location.replace');
  assert(html.includes(`rel="canonical" href="${site.url}/privacy/"`), 'Old privacy URL canonical points at /privacy/');
  assert(html.includes('name="robots" content="noindex, nofollow"'), '/privacypolicy/ is noindex');
  assert(!html.includes('<h1>Privacy Notice</h1>'), 'Old privacy URL does not publish the notice');
  assert(!html.includes('<div id="root"></div>'), 'Old privacy URL is a static redirect, not the app shell');
}
for (const bot of ['robots', 'googlebot', 'bingbot']) {
  for (const html of [offer, offerRedirect]) assert(html.includes(`name="${bot}" content="noindex, nofollow"`));
  for (const html of [home, index]) assert(!new RegExp(`name="${bot}" content="[^"]*noindex`).test(html));
}
for (const service of services) assert(!/noindex/i.test(await readFile(`dist/services/${service.slug}/index.html`, 'utf8')));
try {
  assert(!(await readFile('dist/llms.txt', 'utf8')).includes('partner-program'));
} catch (error) { if (error.code !== 'ENOENT') throw error; }
console.log('Homepage prerender, PNG, information pages, inquiry title and indexing checks passed.');
