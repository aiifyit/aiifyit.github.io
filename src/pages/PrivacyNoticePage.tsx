import { privacyNoticeMain } from '../../scripts/privacy-notice.mjs';

// Used only when a host serves the SPA shell instead of dist/privacypolicy/index.html.
export default function PrivacyNoticePage() {
  return (
    <>
      <title>Privacy Notice | AIify</title>
      <link rel="stylesheet" href="/articles.css" />
      <div className="article-site" dangerouslySetInnerHTML={{ __html: privacyNoticeMain() }} />
    </>
  );
}
