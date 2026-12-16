import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { privacyNoticeMain, PRIVACY_NOTICE_EFFECTIVE_DATE } from './privacy-notice.mjs';

const html = privacyNoticeMain();

test('privacy notice publishes terms only, with one effective-date constant', () => {
  assert.equal(PRIVACY_NOTICE_EFFECTIVE_DATE, 'YYYY-MM-DD');
  assert.equal(html.match(/Effective /g).length, 1);
  assert.ok(html.includes(`Effective ${PRIVACY_NOTICE_EFFECTIVE_DATE}`));
  assert.equal((html.match(/<h1>/g) ?? []).length, 1);
  assert.ok(html.includes('<h1>Privacy Notice</h1>'));
  assert.equal((html.match(/<h2>/g) ?? []).length, 18);
  assert.ok(html.includes('<h2>17. Contact us</h2>'));
  assert.equal((html.match(/<table>/g) ?? []).length, 5);
  for (const banned of [
    '[Confirm',
    'Review memo',
    'Not legal advice',
    'date of publication',
    'once implemented',
    'Only keep this sentence',
    'will not load the LinkedIn Insight Tag',
    'turning on Global Privacy Control',
    '[CRM',
    'Prepared Dec',
  ]) {
    assert.equal(html.includes(banned), false, banned);
  }
  assert.ok(html.includes('does not otherwise change how it works in response to Do Not Track signals'));
  assert.ok(html.includes('You can opt out by using LinkedIn'));
  assert.ok(html.includes('mailto:joshua@aiifyit.com'));
});

test('unsuffixed /privacypolicy redirects to the directory page', () => {
  const vercel = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
  assert.deepEqual(vercel.redirects, [
    { source: '/privacypolicy', destination: '/privacypolicy/', permanent: true },
  ]);
});

test('site footers point at the notice and the old privacy page stays', () => {
  const footer = readFileSync(new URL('../src/components/layout/Footer.tsx', import.meta.url), 'utf8');
  const article = readFileSync(new URL('./article-template.mjs', import.meta.url), 'utf8');
  const home = readFileSync(new URL('./home-template.mjs', import.meta.url), 'utf8');
  const lead = readFileSync(new URL('../src/components/ui/LeadForm.tsx', import.meta.url), 'utf8');
  for (const source of [footer, article, home]) {
    assert.match(source, /\/privacypolicy\//);
    assert.doesNotMatch(source, /href="\/privacy\/"|'\/privacy\/'/);
  }
  assert.match(lead, /href="\/privacy\/"/);
  assert.equal(JSON.parse(readFileSync(new URL('../content/site.json', import.meta.url), 'utf8')).routes.includes('/privacy/'), true);
});
