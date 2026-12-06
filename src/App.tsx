import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DisclaimerPage } from './pages/DisclaimerPage';
import { EnglishTestPage } from './pages/EnglishTestPage';
import { HighCourtExamPage } from './pages/HighCourtExamPage';
import { HindiTestPage } from './pages/HindiTestPage';
import { HomePage } from './pages/HomePage';
import { KidsTestPage } from './pages/KidsTestPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { SscExamPage } from './pages/SscExamPage';
import { TermsPage } from './pages/TermsPage';
import { UpPoliceExamPage } from './pages/UpPoliceExamPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/english-typing-test" element={<EnglishTestPage />} />
        <Route path="/hindi-typing-test" element={<HindiTestPage />} />
        <Route path="/ssc-typing-test" element={<SscExamPage />} />
        <Route path="/up-police-typing-test" element={<UpPoliceExamPage />} />
        <Route path="/high-court-typing-test" element={<HighCourtExamPage />} />
        <Route path="/typing-test-for-kids" element={<KidsTestPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-and-conditions" element={<TermsPage />} />
        <Route path="/disclaimer" element={<DisclaimerPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
