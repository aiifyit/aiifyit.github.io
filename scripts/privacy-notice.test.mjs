import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { privacyNoticeMain, PRIVACY_NOTICE_EFFECTIVE_DATE } from './privacy-notice.mjs';
import { formConsentMain } from './form-consent.mjs';

const html = privacyNoticeMain();
const consent = formConsentMain();
const CONSENT_LINE = 'By submitting this form, you agree to our Form Consent and acknowledge our Privacy Notice. Calls with AIify may be recorded and transcribed.';

test('privacy notice publishes the 20-section v2 text with one effective date', () => {
  assert.equal(PRIVACY_NOTICE_EFFECTIVE_DATE, 'December 18, 2026');
  assert.equal(html.match(/Effective /g).length, 1);
  assert.ok(html.includes(`Effective ${PRIVACY_NOTICE_EFFECTIVE_DATE}`));
  assert.equal((html.match(/<h1>/g) ?? []).length, 1);
  assert.ok(html.includes('<h1>Privacy Notice</h1>'));
  assert.equal((html.match(/<h2>/g) ?? []).length, 20);
  assert.ok(html.includes('<h2>1. Information we collect</h2>'));
  assert.ok(html.includes('<h2>20. Contact us</h2>'));
  assert.equal((html.match(/<table>/g) ?? []).length, 5);
  assert.ok(html.includes('does not currently detect or respond automatically to Global Privacy Control'));
  assert.ok(html.includes('does not currently respond to "Do Not Track" browser signals') || html.includes('does not currently respond to &quot;Do Not Track&quot; browser signals'));
  assert.ok(html.includes('href="/terms/">Terms of Use</a>'));
  assert.ok(html.includes('mailto:joshua@aiifyit.com'));
  assert.ok(html.includes('https://www.texasattorneygeneral.gov/consumer-protection/file-consumer-complaint'));
  assert.equal(html.includes('['), false);
  assert.equal(html.includes(']'), false);
  for (const banned of [
    '[Confirm',
    '[If/when',
    '[Terms of Use]',
    '[other tools',
    'Review memo',
    'Not legal advice',
    'date of publication',
    'YYYY-MM-DD',
    'The short version',
    'will not load the LinkedIn Insight Tag',
    'turning on Global Privacy Control',
    'Checking the phone/text box is optional',
  ]) {
    assert.equal(html.includes(banned), false, banned);
  }
});

test('/privacypolicy redirects to the canonical /privacy/ notice', () => {
  const vercel = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
  assert.deepEqual(vercel.redirects, [
    { source: '/privacypolicy', destination: '/privacy/', permanent: true },
    { source: '/privacypolicy/', destination: '/privacy/', permanent: true },
  ]);
  const app = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8');
  assert.match(app, /path="\/privacy\/?"/);
  assert.match(app, /path="\/privacypolicy" element={<PrivacyLegacyRedirect/);
  assert.match(app, /pathname: '\/privacy\/'/);
  const routes = JSON.parse(readFileSync(new URL('../content/site.json', import.meta.url), 'utf8')).routes;
  assert.equal(routes.includes('/privacy/'), true);
  assert.equal(routes.includes('/form-consent/'), true);
  assert.equal(routes.includes('/privacypolicy/'), false);
});

test('site footers point at /privacy/ and forms use a line, not a checkbox', () => {
  const footer = readFileSync(new URL('../src/components/layout/Footer.tsx', import.meta.url), 'utf8');
  const article = readFileSync(new URL('./article-template.mjs', import.meta.url), 'utf8');
  const home = readFileSync(new URL('./home-template.mjs', import.meta.url), 'utf8');
  const free = readFileSync(new URL('../public/free/index.html', import.meta.url), 'utf8');
  const freeB = readFileSync(new URL('../public/free/b/index.html', import.meta.url), 'utf8');
  const watch = readFileSync(new URL('../public/watch/index.html', import.meta.url), 'utf8');
  assert.match(footer, /'\/privacy\/', 'Privacy Policy'/);
  assert.doesNotMatch(footer, /privacypolicy/);
  for (const source of [article, home, free, freeB, watch]) {
    assert.match(source, /href="\/privacy\/"/);
    assert.doesNotMatch(source, /privacypolicy/);
  }
  assert.doesNotMatch(readFileSync(new URL('../src/components/layout/Header.tsx', import.meta.url), 'utf8'), /\/privacy\//);
  const forms = [
    readFileSync(new URL('../src/components/ui/FormConsentLine.tsx', import.meta.url), 'utf8'),
    readFileSync(new URL('../src/components/ui/LeadForm.tsx', import.meta.url), 'utf8'),
    readFileSync(new URL('../src/components/offer/OfferQuoteForm.tsx', import.meta.url), 'utf8'),
    watch,
    readFileSync(new URL('../public/free/flow/flow.js', import.meta.url), 'utf8'),
  ];
  assert.match(forms[0], /Form Consent/);
  assert.match(forms[0], /Privacy Notice/);
  assert.match(forms[0], /Calls with AIify may be recorded and transcribed/);
  assert.doesNotMatch(forms[0], /Checking the phone\/text box is optional/);
  for (const source of forms.slice(1)) {
    assert.match(source, /FormConsentLine|form-consent|fx-consent/);
    assert.doesNotMatch(source, /type="checkbox"/);
    assert.doesNotMatch(source, /Checking the phone\/text box is optional/);
  }
  assert.ok(CONSENT_LINE.includes('Form Consent'));
});

test('form consent page publishes sections 1 and 2 without draft notes', () => {
  assert.ok(consent.includes('<h1>Form Consent</h1>'));
  assert.ok(consent.includes('<h2>Phone and text messages</h2>'));
  assert.ok(consent.includes('<h2>Privacy</h2>'));
  assert.ok(consent.includes('express written consent'));
  assert.ok(consent.includes('automatic telephone dialing system'));
  assert.ok(consent.includes('Reply STOP to opt out or HELP for help'));
  assert.ok(consent.includes('href="/privacy/">Privacy Notice</a>'));
  assert.ok(consent.includes('href="/terms/">Terms</a>'));
  assert.ok(consent.includes('Calls with AIify may be recorded and transcribed'));
  assert.equal(consent.includes('['), false);
  assert.equal(consent.includes(']'), false);
  for (const banned of [
    'By checking this box',
    'Checking the phone/text box is optional',
    'Counsel to confirm',
    'Developer task',
    'Not legal advice',
    'DRAFT',
    'cookie',
    'Global Privacy Control',
  ]) {
    assert.equal(consent.includes(banned), false, banned);
  }
});
