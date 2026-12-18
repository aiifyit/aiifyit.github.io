import { escapeHtml, renderDocument } from './article-template.mjs';

const e = escapeHtml;

function inline(value) {
  return e(value)
    .replaceAll(
      'joshua@aiifyit.com',
      '<a href="mailto:joshua@aiifyit.com">joshua@aiifyit.com</a>',
    )
    .replaceAll('Privacy Notice', '<a href="/privacy/">Privacy Notice</a>')
    .replaceAll('Terms', '<a href="/terms/">Terms</a>');
}

const p = (value) => `<p>${inline(value)}</p>`;

function section(id, title, body) {
  return `<section id="${e(id)}"><h2>${e(title)}</h2>${body}</section>`;
}

export function formConsentMain() {
  return `<main id="main" class="info-page"><header class="article-hero"><p class="article-eyebrow">AIify / Form Consent</p><h1>Form Consent</h1><p class="article-deck">${inline('These terms apply when you submit a form on aiifyit.com.')}</p></header><div class="article-prose">${section('phone-text', 'Phone and text messages', p('By submitting this form, I give AI-ify, LLC ("AIify") my express written consent to contact me about AIify\'s services by phone calls and text messages, including marketing calls and texts, made using an automatic telephone dialing system, an artificial or prerecorded voice, or an AI-generated voice, at the phone number I provided. Consent is not a condition of purchase. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. I can also opt out by emailing joshua@aiifyit.com. See our Privacy Notice and Terms.'))}
${section('privacy', 'Privacy', p('By submitting this form, you acknowledge our Privacy Notice. Calls with AIify may be recorded and transcribed.'))}
</div></main>`;
}

export function renderFormConsent(site, stylesheets) {
  const description = 'What you agree to when you submit a form on aiifyit.com, including phone and text messages and the Privacy Notice.';
  return renderDocument(site, stylesheets, {
    title: 'Form Consent',
    description,
    path: '/form-consent/',
    body: formConsentMain(),
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Form Consent',
      description,
      url: `${site.url}/form-consent/`,
    },
  });
}
