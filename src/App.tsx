import { lazy, Suspense, useLayoutEffect } from 'react';
import { Navigate, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import BackgroundFX from './components/layout/BackgroundFX';
import MarketingPage from './pages/MarketingPage';

const InquiryPage = lazy(() => import('./pages/InquiryPage'));
const BookPage = lazy(() => import('./pages/BookPage'));
const SowIntakePage = lazy(() => import('./pages/SowIntakePage'));
const NewOfferPage = lazy(() => import('./pages/NewOfferPage'));
const PrivacyNoticePage = lazy(() => import('./pages/PrivacyNoticePage'));
const FormConsentPage = lazy(() => import('./pages/FormConsentPage'));

function OfferLegacyRedirect() {
  const location = useLocation();
  return <Navigate to={{ pathname: '/partner-program/', search: location.search, hash: location.hash }} replace />;
}

function PrivacyLegacyRedirect() {
  const location = useLocation();
  return <Navigate to={{ pathname: '/privacy/', search: location.search, hash: location.hash }} replace />;
}

function App() {
  const location = useLocation();
  const isSowWorkspace = location.pathname.startsWith('/sow');
  const onOffer = /^\/(partner-program|new-offer)\/?$/.test(location.pathname);
  const onHome = location.pathname === '/';

  useLayoutEffect(() => {
    if (onHome) document.documentElement.dataset.home = '';
    else delete document.documentElement.dataset.home;
    if (!onOffer && !onHome) return;
    document.documentElement.dataset.page = 'offer';
    return () => {
      delete document.documentElement.dataset.page;
      delete document.documentElement.dataset.home;
    };
  }, [onOffer, onHome]);

  return (
    <>
      {!onOffer && !onHome && <BackgroundFX />}
      {!isSowWorkspace && !onOffer && <Header />}
      <Suspense fallback={onOffer ? <div className="min-h-[70vh]" aria-hidden="true" /> : null}>
        <Routes>
          <Route path="/" element={<MarketingPage />} />
          <Route path="/inquire" element={<InquiryPage />} />
          <Route path="/book" element={<BookPage />} />
          <Route path="/sow/*" element={<SowIntakePage />} />
          {/* Partner page uses OfferChrome; noindex, not in sitemap, robots.txt, or llms.txt. */}
          <Route path="/partner-program" element={<NewOfferPage />} />
          <Route path="/new-offer" element={<OfferLegacyRedirect />} />
          {/* Fallback when the SPA shell is served instead of the static legal page. */}
          <Route path="/privacy" element={<PrivacyNoticePage />} />
          <Route path="/privacy/" element={<PrivacyNoticePage />} />
          <Route path="/form-consent" element={<FormConsentPage />} />
          <Route path="/form-consent/" element={<FormConsentPage />} />
          <Route path="/privacypolicy" element={<PrivacyLegacyRedirect />} />
          <Route path="/privacypolicy/" element={<PrivacyLegacyRedirect />} />
          <Route path="*" element={<MarketingPage />} />
        </Routes>
      </Suspense>
      {!isSowWorkspace && !onOffer && <Footer />}
    </>
  );
}

export default App;
