import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { IntegrationsPage, PlatformPage, TeamsPage } from "./pages/PlatformPages";
import SiteShell from "./components/SiteShell";
import {
  AboutPage,
  AccessibilityPage,
  AlertsPage,
  ContactPage,
  CorrectionsPage,
  LimitationsPage,
  MethodologyPage,
  PrivacyPage,
  SourcesPage,
  TermsPage,
} from "./pages/ContentPages";

function RouteEffects() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView({ behavior: "smooth" }));
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [location.pathname, location.hash]);
  return null;
}

const App = () => (
  <BrowserRouter>
    <RouteEffects />
    <Routes>
      <Route element={<SiteShell />}>
        <Route path="/" element={<Index />} />
        <Route path="/platform" element={<PlatformPage />} />
        <Route path="/integrations" element={<IntegrationsPage />} />
        <Route path="/teams" element={<TeamsPage />} />
        <Route path="/methodology" element={<MethodologyPage />} />
        <Route path="/sources" element={<SourcesPage />} />
        <Route path="/limitations" element={<LimitationsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/corrections" element={<CorrectionsPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/accessibility" element={<AccessibilityPage />} />
        <Route path="/alerts" element={<AlertsPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

export default App;
