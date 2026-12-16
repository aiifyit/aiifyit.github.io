import { escapeHtml, renderDocument } from './article-template.mjs';

/**
 * Publication date of the Privacy Notice, shown on the page after "Effective".
 * Set this to the merge date before the page goes live, for example "December 16, 2026".
 */
export const PRIVACY_NOTICE_EFFECTIVE_DATE = 'YYYY-MM-DD';

const e = escapeHtml;

function inline(value) {
  return e(value)
    .replaceAll(
      'joshua@aiifyit.com',
      '<a href="mailto:joshua@aiifyit.com">joshua@aiifyit.com</a>',
    )
    .replaceAll(
      'https://www.linkedin.com/psettings/guest-controls',
      '<a href="https://www.linkedin.com/psettings/guest-controls">https://www.linkedin.com/psettings/guest-controls</a>',
    );
}

const p = (value) => `<p>${inline(value)}</p>`;
const h2 = (value) => `<h2>${e(value)}</h2>`;
const h3 = (value) => `<h3>${e(value)}</h3>`;
const items = (values) => `<ul>${values.map((value) => `<li>${inline(value)}</li>`).join('')}</ul>`;

function table(headers, rows) {
  const head = headers.map((header) => `<th scope="col">${e(header)}</th>`).join('');
  const body = rows
    .map(
      (row) =>
        `<tr>${row
          .map((cell, index) => `<td data-label="${e(headers[index])}">${inline(cell)}</td>`)
          .join('')}</tr>`,
    )
    .join('');
  return `<div class="privacy-table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

function section(id, title, body) {
  return `<section id="${e(id)}">${h2(title)}${body}</section>`;
}

export function privacyNoticeMain() {
  const effective = e(PRIVACY_NOTICE_EFFECTIVE_DATE);
  return `<main id="main" class="info-page privacy-notice"><header class="article-hero"><p class="article-eyebrow">AIify / Privacy Notice</p><h1>Privacy Notice</h1><p class="privacy-effective">Effective ${effective}</p></header><div class="article-prose">${p('AI-ify, LLC, a Florida limited liability company ("AIify it," "AIify," "we," "us"), builds and manages AI agents and automation for organizations. This notice explains how we handle personal information collected through aiifyit.com (the "Site") and in our client work. It is written in plain English. It is not a contract, and the Site\'s Terms and any signed client agreement are separate.')}
${section('short-version', 'The short version', items([
    'We collect what you send us (name, email, phone, company, message), recordings and transcripts of calls (announced at the start), and some basic technical data when you visit.',
    'We use it to answer you, schedule calls, deliver the services you ask for, run and secure our business, and measure whether our pages and ads work.',
    'We do not sell personal information for money. On three campaign landing pages we use LinkedIn\'s advertising tag, which some state laws treat as "sharing" or "targeted advertising." You can opt out (see "Advertising, selling and sharing").',
    'When we build systems for a client, we handle that client\'s data only on the client\'s instructions, as its service provider.',
    'You can ask to see, correct or delete your personal information at any time by emailing joshua@aiifyit.com. That is our only contact point for privacy questions.',
  ]))}
${section('information-we-collect', '1. Information we collect', `${h3('Information you give us.')}
${table(['Where', 'What we collect'], [
    ['Contact and inquiry forms (home page, /inquire/)', 'Name, company, email, your message (up to 500 characters), phone number if you add one, and which page or button you used.'],
    ['Partnership inquiry form (/partner-program)', 'Name, company, email and a short note.'],
    ['Strategy-call request on the video page (/watch/)', 'Two multiple-choice answers (your business\'s approximate yearly revenue range and what eats your team\'s time most), your name, email and, if you choose, phone number.'],
    ['Free AI chief-of-staff file pages (/free/)', 'Downloading the file needs no form or email. If you ask to hear about hiring us, we collect your name, email and, if you choose, phone number.'],
    ['Booking a call (/book/)', 'The scheduling form is run by Calendly. It collects your name, email, the time you pick and anything you add. Calendly\'s notice also applies.'],
    ['Email, calls and meetings', 'Whatever you tell us, including your contact details and your business\'s needs.'],
    ['Recorded calls', 'We record and transcribe calls and meetings with Fireflies, a meeting transcription service. Each call opens with a recording announcement, and by continuing you consent to the recording. The recording, transcript and AI-generated notes include your voice, name and what is said. If you do not want to be recorded, say so before continuing, or ask us for another way to talk.'],
  ])}
${h3('Information collected automatically.')}
${p('When you visit the Site, our hosting and infrastructure providers receive standard technical data, such as your IP address (which can show your approximate location), browser and device type, the pages you request, the date and time, and the page that referred you. On the video and free-file landing pages (/watch/, /free/ and /free/b/) we also record, using our own code:')}
${items([
    'a random visitor ID and session ID (so we can recognize repeat visits and tie steps together),',
    'the tracking tags on the link you clicked (such as UTM campaign tags and LinkedIn\'s click ID),',
    'your device type (desktop, mobile or tablet), a count of visits, time spent, and which parts of the page or video you used (for example how far you watched, whether you unmuted, whether you clicked a button, and whether you downloaded the file),',
    'which test version of the page you saw (for example the video playback speed we tested).',
  ])}
${p('If you then fill in a form on one of those pages, we can connect those IDs and events to your submission. We use this to see what works, not to build a profile of you for others.')}
${h3('Information from other sources.')}
${p('LinkedIn (if you reached us through a LinkedIn ad, it reports ad clicks and conversions to us), Calendly (booking details), business contacts who refer you, and publicly available business information. If someone sends us your details, we use them only to respond to the matter at hand.')}
${h3('Client data.')}
${p('When we work for a client we may handle personal information the client controls. That is covered separately in "Client data" below.')}`)}
${section('cookies', '2. Cookies, local storage and similar tools', `${p('Our own pages set very little. The main Site pages (home page, articles, service pages, About, Privacy, Terms) run no analytics and our code on them sets no cookies or browser storage. Here is everything else we found:')}
${table(['Tool', 'Where', 'What it does'], [
    ['LinkedIn Insight Tag (LinkedIn, owned by Microsoft)', '/watch/, /free/, /free/b/ only', 'Sets or reads LinkedIn cookies and sends LinkedIn the page address, referrer, IP address, browser and device details, and events such as page views, video progress and form submissions. We use it to measure our LinkedIn ads. It can also be used to build ad audiences.'],
    ['Visitor and session IDs (our own code, saved in your browser\'s local and session storage)', '/watch/, /free/, /free/b/', 'A random visitor ID stays in your browser until you clear it. A session ID lasts until you close the tab. Also saved: how far you watched, whether you have seen the call-to-action, your visit count and your test-version assignment. Sent to our Cloudflare servers with page events.'],
    ['Calendly embed', '/book/', 'Calendly loads the calendar in a frame and may set its own cookies. We ask your browser not to send our page address to it.'],
    ['Google Fonts', '/watch/ only', 'Loads one font from Google, which therefore receives your IP address. All other pages use fonts we host ourselves.'],
    ['jsDelivr (content delivery network)', '/watch/ only', 'Delivers a video-player library, so jsDelivr receives your IP address.'],
    ['Cloudflare', 'Forms, video and file downloads', 'Our forms, event collection, video and file delivery run on Cloudflare, which processes your IP address and request data to deliver and protect them.'],
    ['Google Sign-In', '/sow/ only', 'A sign-in page for AIify team members with company Google accounts. It is not for general visitors.'],
  ])}
${p('We do not use Google Analytics, Google Tag Manager, Meta (Facebook) pixels, session-replay or heat-map tools, live-chat widgets or newsletter pop-ups on the Site.')}
${h3('Your controls.')}
${p('You can block or delete cookies and local storage in your browser settings. Blocking the tag or storage will not stop you from using the Site. LinkedIn lets you manage ad personalization and opt out at https://www.linkedin.com/psettings/guest-controls (for non-members) or in your LinkedIn settings.')}
${h3('Global Privacy Control and Do Not Track.')}
${p('Our Site does not otherwise change how it works in response to Do Not Track signals, because there is no common standard for them.')}`)}
${section('advertising', '3. Advertising, selling and sharing', `${p('We do not sell your personal information for money. We do not knowingly sell or share the personal information of anyone under 18. We do not use or disclose sensitive personal information to infer characteristics about you.')}
${p('The one exception to a simple "no sharing for advertising" answer is the LinkedIn Insight Tag described above. Because it lets LinkedIn collect information about your visit to our campaign pages, California treats that as "sharing" for cross-context behavioral advertising, and other states treat it as "targeted advertising." You can opt out by using LinkedIn\'s settings above, by not visiting those three pages, or by emailing joshua@aiifyit.com with "Opt out" in the subject. We will honor requests within the time the law allows.')}`)}
${section('use', '4. How we use information', `${items([
    'Respond to your inquiries, schedule calls and follow up on the work you asked about.',
    'Record and transcribe calls (after the opening announcement) so we have accurate notes, action items and a record of what was agreed.',
    'Provide and manage our services, enter into and carry out client agreements, and send service messages.',
    'Run our business: billing, accounting, record-keeping, quality control, security, and preventing fraud or misuse.',
    'Understand which pages, videos and ads work, and improve the Site and our offers. We use summary and test results for this.',
    'Measure and run advertising on LinkedIn, as described above.',
    'Meet legal obligations, resolve disputes and enforce our agreements.',
  ])}
${p('We may call or text you about your inquiry if you gave us your number. Where a form includes a checkbox, that is your consent to be contacted by phone or text about your inquiry. Message and data rates may apply, and you can reply STOP to texts or tell us to stop calling.')}
${p('We do not run automated marketing email sequences from website forms: a person on our team reads each message. If that changes, every marketing email will include an unsubscribe link.')}`)}
${section('legal-bases', '5. Our legal bases (EEA and UK visitors)', `${p('If you are in the European Economic Area or the United Kingdom, we rely on these legal bases:')}
${items([
    'Contract or steps before a contract, when you ask us for a call, a quote or services.',
    'Legitimate interests, such as running, securing and improving our business and responding to business inquiries, balanced against your rights.',
    'Consent, for advertising tags such as the LinkedIn Insight Tag where the law requires it, and for call recording. You can withdraw consent at any time.',
    'Legal obligation, where the law requires us to keep or give out information.',
  ])}
${p('You may have the right to access, correct, delete, restrict or object to our use of your information, to receive a copy in a portable format, and to complain to your local data protection authority.')}`)}
${section('sharing', '6. Who we share information with', `${p('We share personal information only as needed to run our business. We do not sell it. Our main categories of recipients are:')}
${table(['Category', 'What we use', 'Why'], [
    ['Website hosting and infrastructure', 'GitHub Pages; Cloudflare (Workers and storage)', 'To serve the Site, receive forms and events, and deliver video and files.'],
    ['Domain registration and DNS', 'iwantmyname', 'To keep aiifyit.com online.'],
    ['Email, calendar and documents', 'Google Workspace', 'To read and reply to your messages and manage our work.'],
    ['Scheduling', 'Calendly', 'To book calls.'],
    ['Call recording and transcription', 'Fireflies', 'To record, transcribe and summarize calls and meetings after the opening announcement.'],
    ['Advertising measurement', 'LinkedIn (Microsoft)', 'To measure our ads (see above). LinkedIn acts under its own terms.'],
    ['Content delivery and fonts', 'jsDelivr; Google Fonts', 'To load the video player and a font on /watch/.'],
    ['AI providers', 'OpenAI, Anthropic, SpaceXSI and other business AI providers', 'To help our team and our agents do the work. We use business/API terms under which they do not use your data to train their models, and we use minimal or zero data retention settings where the provider offers them.'],
    ['Contractors', 'Independent contractors working for AIify', 'To help deliver our services. They are bound by written confidentiality terms and may use the information only for AIify.'],
    ['Professional advisers', 'Lawyers, accountants, insurers, banks', 'To get advice, keep records and meet legal duties.'],
  ])}
${h3('Legal reasons.')}
${p('We may disclose information if we believe it is required by law, subpoena or court order, or needed to protect the rights, safety or property of AIify, our clients, you or others, or to detect and prevent fraud or abuse.')}
${h3('Business transfers.')}
${p('If AIify is involved in a merger, financing, acquisition, or sale of some or all of its assets, personal information may be transferred as part of that deal. We will require the recipient to honor this notice or give you notice of any material change.')}
${h3('With your direction.')}
${p('If you ask us to share information with someone (for example, a client or partner you want us to introduce you to), we will.')}
${p('We may also share information that is aggregated or de-identified so that it no longer identifies you.')}`)}
${section('client-data', '7. Client data', `${p('When we build or run systems for a client, the client decides why and how its data is used. We act as its service provider (processor). That means:')}
${items([
    'We handle client personal data only on the client\'s documented instructions and for the purpose of delivering the services, under a written data processing agreement or equivalent contract terms.',
    'We do not sell it, use it for our own marketing, or combine it with other data, and we do not use it to train AI models.',
    'Only people who need access to do the work (contractors bound by written confidentiality terms) can reach it.',
    'We use only service providers and AI providers that we have vetted, under written terms that protect the data. Our AI providers do not use the data to train their models, and we use minimal or zero data retention settings where the provider offers them. We tell the client about its subprocessors. We never put client personal data into consumer AI apps.',
    'We protect it with the safeguards in the Security section and tell the client without undue delay if we learn of a breach affecting its data.',
    'We help the client answer privacy requests. If you contact us about your data in a client\'s system, we will forward your request to that client.',
    'At the end of the engagement we return or delete client data as the contract says, unless the law requires us to keep it.',
  ])}
${p('That client\'s privacy notice governs its data. Where client work involves regulated data (for example health or financial information), we work under any additional agreements the law or the client requires.')}`)}
${section('ai', '8. AI and automated decisions', `${p('Our business is building AI agents, and our team uses AI tools. We use multiple business AI providers, such as OpenAI, Anthropic, SpaceXSI and others, on business/API terms. They do not use your data to train their models, and we use minimal or zero data retention settings where the provider offers them. We never put client personal data into consumer AI apps. We may use AI tools to help our team read, sort, summarize or draft replies to the messages you send us, and to transcribe and summarize recorded calls, with a person reviewing before anything is sent.')}
${p('We do not use the Site to make decisions about visitors that have legal or similarly significant effects, such as eligibility, pricing or access. We do not profile visitors for that purpose. When we build agents for clients, the client decides how its agents are used and remains responsible for decisions about its own customers and workers.')}`)}
${section('sensitive', '9. Sensitive information', p('We do not seek sensitive personal information through the Site or our forms, such as Social Security or government ID numbers, financial account numbers, health information, precise location, biometric data, race or ethnicity, religion, sexual orientation, or immigration status. Please do not send any in a form or email. If you do, we use it only to respond or to delete it. Client work can involve sensitive data, which we handle under the client\'s instructions and agreement.'))}
${section('transfers', '10. Where information is stored and international transfers', p('We store and process personal information in the United States. Some of our providers run global networks, and contractors may access information from other countries, so your information may pass through or be accessed from outside the U.S. If you use the Site from outside the U.S., you understand that your information will be handled in the U.S. and countries where our providers operate, which may have different privacy laws. Where the law requires, we use safeguards such as standard contractual clauses for transfers of EEA or UK personal information.'))}
${section('retention', '11. How long we keep information', `${p('We keep personal information for as long as our business relationship with you continues or AIify has a legitimate business need for it (for example, to follow up on an inquiry, keep accurate records of calls and agreements, or serve a client), or until you ask us to delete it. We may keep information longer where a legal hold or legal obligation requires it, or where we need it to establish or defend legal claims. When we no longer need information, we delete it or de-identify it.')}
${table(['Type', 'How long we keep it'], [
    ['Inquiries, leads and contact details', 'Kept while the relationship or our legitimate business need continues, or until you ask us to delete it'],
    ['Booking records, call recordings, transcripts and notes', 'Kept while the relationship or our legitimate business need continues, or until you ask us to delete it'],
    ['Page, video and ad event data (visitor/session IDs, UTMs)', 'Kept while it is useful for measuring and improving our pages and ads, or until you ask us to delete it'],
    ['Client data', 'As the client contract says, then returned or deleted'],
    ['Business, tax and legal records', 'As long as the law requires, and longer under a legal hold'],
  ])}`)}
${section('security', '12. Security and breach notification', `${p('We protect information with encryption in transit, restricted and need-to-know access, multi-factor sign-in where available, and regular reviews of our systems and access. No method of transmission or storage is perfectly secure, so we cannot guarantee absolute security.')}
${p('If a security incident affects your personal information, we will notify affected people, clients and regulators as the law requires (including Florida, Texas and California breach laws), and notify affected clients as our agreements require.')}`)}
${section('rights', '13. Your choices and rights', `${p('You can ask to see, correct or delete your personal information, or to opt out, by emailing joshua@aiifyit.com. We respond within 30 days. If your request is about a client system we operate, we will forward it to that client.')}
${h3('U.S. state privacy rights.')}
${p('Depending on where you live (for example California, Texas, Florida, Virginia, Colorado, Connecticut, Utah, Oregon and other states), you may have the right to:')}
${items([
    'know and access the personal information we hold about you,',
    'correct inaccurate information,',
    'delete your information,',
    'get a portable copy,',
    'opt out of sale, sharing for cross-context behavioral advertising, targeted advertising, and certain profiling,',
    'limit use of sensitive information (we do not use it in ways that give rise to this right),',
    'appeal if we decline your request, and',
    'not be discriminated against for using these rights.',
  ])}
${p('Many of these laws (including the California Consumer Privacy Act as amended by CPRA, the Texas Data Privacy and Security Act, and the Florida Digital Bill of Rights) apply only to businesses above certain revenue or data-volume thresholds, which AIify may not meet. We offer these rights to everyone who asks, wherever you live, as described here.')}
${h3('How to make a request.')}
${p('Email joshua@aiifyit.com and tell us what you want. To protect you, we will verify your identity, usually by confirming you control the email address you used with us and matching details you gave us. We will ask for only what we need. Authorized agents: you may use an agent. We will need your written permission for the agent, and we may confirm directly with you. Appeals: if we decline, you can appeal by replying to our response with "Appeal" in the subject. We will answer within 45 days and explain our decision in writing. If you are still not satisfied, you can contact your state attorney general (or, in California, the California Privacy Protection Agency).')}
${h3('California details.')}
${p('In the past 12 months we collected the categories below. We disclosed them only to the service providers described in Section 6. We did not sell personal information. We "shared" identifiers and internet activity with LinkedIn only through the Insight Tag on the three campaign pages, unless you opted out. California\'s "Shine the Light" law lets California residents ask about disclosures for third parties\' direct marketing. We make none. We do not knowingly collect data from anyone under 16 and do not sell or share it.')}
${table(['Category (CCPA)', 'Examples', 'Sources', 'Purpose'], [
    ['Identifiers', 'Name, email, phone, IP address, random visitor/session IDs', 'You; your device; LinkedIn', 'Replying, scheduling, security, measurement'],
    ['Audio and electronic information', 'Call recordings and transcripts', 'You (on calls, after the announcement)', 'Accurate notes and records of calls'],
    ['Customer records', 'Name, phone, email, company, message', 'You', 'Replying and delivering services'],
    ['Internet or network activity', 'Pages viewed, video progress, clicks, referrer, UTM tags', 'Your device; LinkedIn', 'Measuring pages and ads, improving the Site'],
    ['Approximate location', 'City or region from IP address', 'Your device', 'Security, analytics'],
    ['Professional information', 'Company, revenue range, business pain point', 'You', 'Scoping and replying'],
    ['Sensitive personal information', 'None sought', 'N/A', 'N/A'],
  ])}
${h3('Nevada.')}
${p('We do not sell covered information as Nevada law defines "sale." You may still email us with a request.')}`)}
${section('third-parties', '14. Third-party sites and services', p('The Site links to and embeds other services, such as Calendly, LinkedIn and AI apps like ChatGPT, Claude, Gemini and Grok. We do not control them, and their privacy practices are theirs. Read their notices before you use them. If you upload our free file into an AI app, that app\'s terms govern what happens to what you share with it.'))}
${section('children', '15. Children', p('Our Site is not directed to children under 18, and we do not knowingly collect personal information from anyone under 18. If you think we have, email us and we will delete it.'))}
${section('changes', '16. Changes to this notice', p('We review this notice at least every six months and will post any update here with a new effective date. If a change is significant, we will make that clear on the Site and may also email people we have an active relationship with.'))}
${section('contact', '17. Contact us', `${p('AI-ify, LLC, a Florida limited liability company')}
${p('Email: joshua@aiifyit.com')}`)}
</div></main>`;
}

export function renderPrivacyNotice(site, stylesheets) {
  const description = 'How AI-ify, LLC handles personal information collected through aiifyit.com and in client work.';
  return renderDocument(site, stylesheets, {
    title: 'Privacy Notice',
    description,
    path: '/privacypolicy/',
    body: privacyNoticeMain(),
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Privacy Notice',
      description,
      url: `${site.url}/privacypolicy/`,
    },
  });
}
