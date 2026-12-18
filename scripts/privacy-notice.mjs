import { escapeHtml, renderDocument } from './article-template.mjs';

/**
 * Publication date of the Privacy Notice, shown on the page after "Effective".
 */
export const PRIVACY_NOTICE_EFFECTIVE_DATE = 'December 18, 2026';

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
    )
    .replaceAll(
      'https://www.texasattorneygeneral.gov/consumer-protection/file-consumer-complaint',
      '<a href="https://www.texasattorneygeneral.gov/consumer-protection/file-consumer-complaint">https://www.texasattorneygeneral.gov/consumer-protection/file-consumer-complaint</a>',
    )
    .replaceAll('Terms of Use', '<a href="/terms/">Terms of Use</a>');
}

const p = (value) => `<p>${inline(value)}</p>`;
const h2 = (value) => `<h2>${e(value)}</h2>`;
const h3 = (value) => `<h3>${e(value)}</h3>`;
const items = (values) => `<ul>${values.map((value) => `<li>${inline(value)}</li>`).join('')}</ul>`;
const lead = (label, rest) => `<p><strong>${e(label)}</strong> ${inline(rest)}</p>`;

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
  return `<main id="main" class="info-page privacy-notice"><header class="article-hero"><p class="article-eyebrow">AIify / Privacy Notice</p><h1>Privacy Notice</h1><p class="privacy-effective">Effective ${effective}</p></header><div class="article-prose">${p('AI-ify, LLC, a Florida limited liability company ("AIify it," "AIify," "we," "us" or "our"), builds and manages AI agents and automation for organizations. This Privacy Notice ("Notice") describes how we collect, use and disclose personal information through aiifyit.com and its pages (the "Site"), our forms, calls and meetings, and our other business communications. By using the Site or giving us information, you acknowledge that your information will be handled as described in this Notice. If you do not agree with these practices, please do not use the Site or provide information to us.')}
${section('information-we-collect', '1. Information we collect', `${p('Depending on how you interact with us, we may collect the following.')}
${h3('Information you give us.')}
${table(['Where', 'What we may collect'], [
    ['Contact and inquiry forms (home page, /inquire/)', 'Name, company, email, your message, phone number if you add one, and which page or button you used.'],
    ['Partnership inquiry form (/partner-program)', 'Name, company, email and a short note.'],
    ['Strategy-call request (/watch/)', 'Answers to multiple-choice questions (such as your business\'s approximate yearly revenue range and what takes up your team\'s time), name, email and, if you choose, phone number.'],
    ['Free-file pages (/free/)', 'Downloading the file requires no form. If you ask about hiring us: name, email and, if you choose, phone number.'],
    ['Booking a call (/book/)', 'Calendly runs the scheduling form. It collects your name, email, the time you choose and anything you add.'],
    ['Calls and meetings', 'Recordings, transcripts and AI-generated notes of calls and meetings, including your voice, name and what is said (see Section 2).'],
    ['Email and other communications', 'Whatever you send us, including contact details and information about your business.'],
  ])}
${h3('Information collected automatically.')}
${p('When you visit the Site, we and our providers may receive technical data such as your IP address (which can show approximate location), browser and device type, pages requested, date and time, and referring page. On certain landing pages (currently /watch/, /free/ and /free/b/) our own code may also record a random visitor ID and session ID, campaign tags on the link you clicked (such as UTM tags and LinkedIn\'s click ID), device type, visit count, time on page, video progress, clicks, downloads and which test version of a page you saw. If you submit a form on those pages, we may connect this information to your submission.')}
${h3('Information from other sources.')}
${p('We may receive information from advertising partners such as LinkedIn (for example, ad clicks and conversions), from Calendly and Fireflies, from people who refer you to us, from our clients, and from publicly available sources.')}
${h3('Information about other people.')}
${p('If you give us information about someone else (for example, a colleague or a client contact), you represent that you have the authority and any notice or consent required to do so. You are responsible for the accuracy of the information you give us.')}`)}
${section('recorded-calls', '2. Recorded calls and meetings', `${p('We record and transcribe calls and meetings using Fireflies, a meeting transcription service, and may use AI tools to summarize them. At the start of a recorded call we announce that it is being recorded. By continuing the call after the announcement, you consent to the recording, transcription and summary. If you do not consent, do not continue the call. Tell us, and we will arrange another way to communicate.')}
${p('Some states, including California and Florida, require the consent of every party to a call before it is recorded. Our announcement is designed to obtain that consent from everyone on the call. If you invite others to a call with us, please tell them it may be recorded.')}`)}
${section('cookies', '3. Cookies, tracking and similar technologies', `${p('As of the effective date, the Site uses the following. We may change these tools and will update this Notice as required by applicable law.')}
${table(['Tool', 'Where', 'What it does'], [
    ['LinkedIn Insight Tag (LinkedIn, owned by Microsoft)', 'Currently /watch/, /free/, /free/b/', 'Uses cookies or similar technology to send LinkedIn information about your visit (such as page address, referrer, IP address, device data and events like page views, video progress and form submissions). We use it to measure and run LinkedIn advertising. LinkedIn may use this information under its own terms, including to build ad audiences.'],
    ['Visitor and session IDs (our code; browser local and session storage)', 'Same landing pages', 'Random IDs and page-state values (video progress, visit count, test version) sent to our servers with page events.'],
    ['Calendly embed', '/book/', 'Calendly may set its own cookies under its own policies.'],
    ['Google Fonts; jsDelivr', '/watch/', 'These receive your IP address when they deliver a font and a video-player library.'],
    ['Cloudflare', 'Forms, video and file delivery', 'Processes IP address and request data to deliver and protect those services.'],
    ['Google Sign-In', '/sow/ (AIify team only)', 'Sign-in for authorized team members with company Google accounts.'],
  ])}
${p('You can block or delete cookies and local storage in your browser settings. Some Site features may not work if you do. LinkedIn offers its own controls at https://www.linkedin.com/psettings/guest-controls and in LinkedIn account settings.')}
${lead('Do Not Track.', 'The Site does not currently respond to "Do Not Track" browser signals.')}
${lead('Global Privacy Control.', 'The Site does not currently detect or respond automatically to Global Privacy Control (GPC) signals. You can opt out of the "sale," "sharing" or targeted-advertising uses described in Section 4 by emailing joshua@aiifyit.com with "Opt out" in the subject.')}`)}
${section('sale-sharing', '4. Sale, sharing and targeted advertising', `${p('We do not sell personal information in exchange for money. We do not sell sensitive personal data. We do not knowingly sell or share the personal information of consumers under 16.')}
${p('Because the LinkedIn Insight Tag lets LinkedIn collect information about visits to some of our pages for advertising, that activity may be considered a "sale" or "sharing" for cross-context behavioral advertising under California law, and "targeted advertising" (and possibly a "sale") under the Texas Data Privacy and Security Act and other state laws. The categories involved are identifiers (such as IP address and cookie or device IDs) and internet activity on those pages, and the recipient is LinkedIn. To opt out, email joshua@aiifyit.com with "Opt out" in the subject. You can also use LinkedIn\'s controls or block cookies in your browser.')}`)}
${section('use', '5. How we use information', `${p('We may use personal information to:')}
${items([
    'respond to inquiries, schedule and hold calls, and follow up;',
    'provide, operate, maintain and improve our services and the Site;',
    'enter into and carry out agreements, including billing and account management;',
    'keep records of calls, meetings and agreements, including through recordings and transcripts;',
    'send service-related messages and, where permitted by law, marketing communications;',
    'understand how the Site, our content and our ads perform, and measure and run advertising;',
    'protect the security and integrity of our systems, and detect, prevent and investigate fraud, abuse and illegal activity;',
    'debug and fix problems;',
    'enforce our agreements and terms, and establish, exercise or defend legal claims;',
    'comply with laws, regulations, legal process and lawful requests from authorities;',
    'protect the rights, property and safety of AIify, our clients, you and others;',
    'carry out a merger, acquisition, financing, reorganization or sale of assets, or a similar transaction, or a bankruptcy proceeding; and',
    'do anything else we describe when we collect the information, or with your consent or at your direction.',
  ])}
${lead('Marketing.', 'You can unsubscribe from marketing emails using the link in the email or by emailing joshua@aiifyit.com. You may still receive transactional or relationship messages.')}
${lead('Calls and texts.', 'Where applicable law requires your consent to call or text you, we will rely on the consent you give in our forms. You can opt out of texts by replying STOP, and out of calls by telling us.')}`)}
${section('disclosure', '6. How we disclose information', `${p('We may disclose personal information to:')}
${table(['Recipient', 'Examples', 'Why'], [
    ['Service providers and contractors', 'GitHub Pages (hosting); Cloudflare (forms, events, media); iwantmyname (domain); Google Workspace (email, calendar, documents); Calendly (scheduling); Fireflies (call recording and transcription); independent contractors subject to confidentiality obligations', 'To perform services for us.'],
    ['AI providers', 'OpenAI, Anthropic, SpaceXSI and other business AI providers', 'To help our team and the agents we build do the work (see Section 9).'],
    ['Advertising partners', 'LinkedIn', 'Ad measurement and advertising (see Section 4).'],
    ['Content delivery', 'jsDelivr, Google Fonts', 'To deliver Site resources.'],
    ['Professional advisers and insurers', 'Lawyers, accountants, auditors, insurers, banks', 'Advice, audits, insurance, financial services and legal duties.'],
    ['Affiliates', 'Any current or future company under common control with AIify', 'For the purposes in this Notice.'],
    ['Parties to a business transaction', 'Buyers, successors, investors, lenders and their advisers', 'In connection with a merger, acquisition, financing, reorganization, sale of assets or bankruptcy, including during negotiations.'],
    ['Authorities and others, for legal reasons', 'Courts, regulators, law enforcement, parties to litigation', 'To comply with law, subpoenas, court orders or other lawful requests, and to protect rights, property and safety, enforce our terms, and prevent fraud.'],
    ['Clients and others you direct', 'A client your inquiry concerns, or anyone you ask us to share with', 'With your consent or at your direction.'],
  ])}`)}
${section('aggregated', '7. Aggregated and de-identified information', p('We may create aggregated or de-identified information that cannot reasonably be linked to you and use or disclose it for any lawful purpose. We will maintain and use de-identified information in de-identified form and will not attempt to re-identify it, except as permitted by applicable law. Where required, we contractually require recipients to do the same.'))}
${section('client-data', '8. Client data', `${p('When we build or operate systems for a client, we may process personal information on the client\'s behalf. Where we have agreed in a written agreement to act as a service provider, contractor or processor, we process that information as the agreement provides, and the agreement controls if it conflicts with this Notice. The client\'s own privacy notice governs how the client uses that information. If you contact us about information in a client\'s system, we may forward your request to that client.')}`)}
${section('ai', '9. AI providers and automated decisions', `${p('We use business AI providers, such as OpenAI, Anthropic, SpaceXSI and others, under their business or API terms. As of the effective date, those terms state that customer data submitted through those services is not used to train their models. We use minimal or zero data retention settings where the provider offers them. Providers may still keep data for limited periods under their terms (for example, for abuse monitoring). Each provider\'s practices are governed by its own terms and policies, and we are not responsible for them. Our practice is not to put client personal data into consumer versions of AI apps. We may use AI tools to help our team read, sort, summarize or draft replies to messages and to summarize recorded calls.')}
${p('We do not use the Site to make decisions about visitors, based solely on automated processing, that produce legal or similarly significant effects.')}`)}
${section('sensitive', '10. Sensitive information', p('Please do not send sensitive information through the Site, our forms or email. That includes Social Security or other government ID numbers, financial account numbers, health information, precise location, biometric data, racial or ethnic origin, religious beliefs, sexual orientation, immigration status, and information about children. We do not intentionally collect it through the Site. If you send it anyway, you consent to our processing it as described in this Notice, and we may delete it. Sensitive data in client work is handled under the client agreement.'))}
${section('retention', '11. How long we keep information', `${p('We keep personal information for as long as our business relationship with you continues or AIify has a legitimate business need for it (for example, to follow up on an inquiry, keep records of calls and agreements, or serve a client), or until you ask us to delete it, subject to legal holds, legal obligations, and the need to establish or defend legal claims. When we no longer need it, we may delete or de-identify it.')}
${table(['Type', 'How long we keep it'], [
    ['Inquiries, leads and contact details', 'While the relationship or our legitimate business need continues, or until you ask us to delete it'],
    ['Booking records, call recordings, transcripts and notes', 'While the relationship or our legitimate business need continues, or until you ask us to delete it'],
    ['Page, video and ad event data', 'While useful for measuring and improving our pages and ads, or until you ask us to delete it'],
    ['Client data', 'As the client agreement provides'],
    ['Business, tax and legal records', 'As long as the law requires, and longer under a legal hold'],
  ])}`)}
${section('security', '12. Security', `${p('We use reasonable administrative, technical and physical safeguards designed to protect personal information. However, no method of transmission over the internet or of electronic storage is 100% secure, and we cannot guarantee the security of your information. You share information with us at your own risk, to the extent permitted by law.')}
${lead('Breach notification.', 'If a security incident affects your personal information, we will provide notice as required by applicable law.')}`)}
${section('rights', '13. Your privacy rights', `${p('Depending on where you live, and where required by applicable law, you may have the right to: access or know the personal information we hold about you; correct it; delete it; receive a portable copy; opt out of its sale, sharing for cross-context behavioral advertising, targeted advertising, or certain profiling; and appeal our decision on your request. We will not discriminate against you for exercising rights that applicable law gives you.')}
${p('Some of these laws apply only to businesses that meet certain thresholds. Where a law does not apply to us, we may respond to requests at our discretion, but we are not obligated to.')}
${lead('How to make a request.', 'Email joshua@aiifyit.com with "Privacy request" in the subject. We will respond within the time required by applicable law. We may need to verify your identity, for example by confirming you control the email address you used with us, and we may decline requests we cannot verify or that the law allows us to decline. Authorized agents may submit requests where the law allows. We may require written proof of authority and may confirm directly with you.')}
${lead('Appeals.', 'If we decline your request, you may appeal by replying with "Appeal" in the subject. We will respond within the time required by applicable law. If your appeal is denied, you may contact your state attorney general. Texas residents can file a complaint with the Texas Attorney General at https://www.texasattorneygeneral.gov/consumer-protection/file-consumer-complaint.')}
${lead('California.', 'This section is our notice at collection. In the past 12 months we collected the categories below, for the purposes in Section 5, and disclosed them to the categories of recipients in Section 6. We may have "sold" or "shared" identifiers and internet activity to LinkedIn through the Insight Tag (Section 4). Retention is described in Section 11. We do not use sensitive personal information to infer characteristics about you. Under California\'s "Shine the Light" law, we do not disclose personal information to third parties for their own direct marketing.')}
${table(['Category', 'Examples', 'Sources', 'Sold or shared?'], [
    ['Identifiers', 'Name, email, phone, IP address, visitor/session and cookie IDs', 'You; your device; LinkedIn', 'IP/cookie IDs may be shared with LinkedIn'],
    ['Customer records', 'Name, phone, email, company, message', 'You', 'No'],
    ['Internet or network activity', 'Pages viewed, video progress, clicks, referrer, UTM tags', 'Your device; LinkedIn', 'Activity on campaign pages may be shared with LinkedIn'],
    ['Approximate location', 'City or region from IP address', 'Your device', 'May be inferred by LinkedIn from IP'],
    ['Audio and electronic information', 'Call recordings and transcripts', 'You, on calls after the announcement', 'No'],
    ['Professional information', 'Company, revenue range, business needs', 'You', 'No'],
    ['Sensitive personal information', 'Not intentionally collected', 'N/A', 'No'],
  ])}
${lead('Texas.', 'Texas residents may have the rights above under the Texas Data Privacy and Security Act. We process the categories of personal data in the table above for the purposes in Section 5 and disclose them to the categories of third parties in Section 6. Our targeted-advertising activity and how to opt out are described in Section 4.')}
${lead('Florida.', 'Florida residents may have rights under the Florida Digital Bill of Rights to the extent it applies to us. You may send any privacy request to joshua@aiifyit.com.')}
${lead('Nevada.', 'We do not sell covered information as Nevada law defines it. You may email us with a request.')}`)}
${section('eea-uk', '14. Visitors from the EEA and UK', p('If you are in the European Economic Area or the United Kingdom, we rely on these legal bases: performing a contract or taking steps at your request before one; our legitimate interests in running, securing and growing our business; your consent (for example, for call recording and, where required, advertising cookies), which you may withdraw at any time; and compliance with legal obligations. You may have rights to access, correct, delete, restrict, object to, or port your information, and to complain to your local data protection authority.'))}
${section('international', '15. International users', p('AIify operates in the United States. If you access the Site or contact us from outside the U.S., you understand that your information will be transferred to, stored and processed in the U.S., and in other countries where our providers or contractors operate. Those countries\' data protection laws may differ from yours.'))}
${section('third-parties', '16. Third-party sites, services and embeds', p('The Site links to or embeds third-party services, including LinkedIn, Calendly, Fireflies and AI apps such as ChatGPT, Claude, Gemini and Grok. Those services are governed by their own terms and privacy policies, not this Notice, and we are not responsible for their content or practices. Please review their policies before you use them.'))}
${section('children', '17. Children', p('The Site is intended for users 18 and older. We do not knowingly collect personal information from children under 13. If we learn that we have, we will delete it. If you believe a child has given us information, email joshua@aiifyit.com.'))}
${section('changes', '18. Changes to this Notice', p('We may update this Notice from time to time. Changes take effect when we post the updated Notice with a new effective date, unless applicable law requires otherwise. Where required by law, we will give additional notice or obtain consent for material changes. Your continued use of the Site or our services after an update means you acknowledge the updated Notice.'))}
${section('other-terms', '19. Other legal terms', p('This Notice is a statement of our practices. It is not a contract and does not create rights for any third party, except where applicable law requires otherwise. Nothing in this Notice limits any right you have that cannot be waived under applicable law. Your use of the Site is also governed by our Terms of Use, including its provisions on dispute resolution, limitation of liability and governing law (Florida).'))}
${section('contact', '20. Contact us', `${p('AI-ify, LLC, a Florida limited liability company')}
${p('Email: joshua@aiifyit.com')}`)}
</div></main>`;
}

export function renderPrivacyNotice(site, stylesheets) {
  const description = 'How AI-ify, LLC collects, uses and discloses personal information through aiifyit.com, its forms, calls and meetings, and other business communications.';
  return renderDocument(site, stylesheets, {
    title: 'Privacy Notice',
    description,
    path: '/privacy/',
    body: privacyNoticeMain(),
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Privacy Notice',
      description,
      url: `${site.url}/privacy/`,
    },
  });
}
