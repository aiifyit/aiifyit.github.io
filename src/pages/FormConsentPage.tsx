import { formConsentMain } from '../../scripts/form-consent.mjs';

// Used only when a host serves the SPA shell instead of dist/form-consent/index.html.
export default function FormConsentPage() {
  return (
    <>
      <title>Form Consent | AIify</title>
      <link rel="stylesheet" href="/articles.css" />
      <div className="article-site" dangerouslySetInnerHTML={{ __html: formConsentMain() }} />
    </>
  );
}
