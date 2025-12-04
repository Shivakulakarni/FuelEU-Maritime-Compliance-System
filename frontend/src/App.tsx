import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Navbar from "./adapters/ui/components/Navbar";
import Footer from "./adapters/ui/components/Footer";
import LiveChat from "./adapters/ui/components/LiveChat";
import ErrorBoundary from "./adapters/ui/components/ErrorBoundary";
import Breadcrumb from "./adapters/ui/components/Breadcrumb";
import BackToTop from "./adapters/ui/components/BackToTop";
import QuickSearch from "./adapters/ui/components/QuickSearch";
import KeyboardShortcutsHelp from "./adapters/ui/components/KeyboardShortcutsHelp";
import NetworkStatus from "./adapters/ui/components/NetworkStatus";
import ProgressBar from "./adapters/ui/components/ProgressBar";
import AnnouncementBar from "./adapters/ui/components/AnnouncementBar";
import FloatingCTA from "./adapters/ui/components/FloatingCTA";
import { ToastProvider } from "./adapters/ui/context/ToastContext";
import { ThemeProvider, useTheme } from "./adapters/ui/context/ThemeContext";
import { useKeyboardShortcuts } from "./adapters/ui/hooks/useKeyboardShortcuts";

// Pages
import LandingPage from "./adapters/ui/pages/LandingPage";
import BankingPage from "./adapters/ui/pages/BankingPage";
import ComparePage from "./adapters/ui/pages/ComparePage";
import PoolingPage from "./adapters/ui/pages/PoolingPage";
import RoutesPage from "./adapters/ui/pages/RoutesPage";
import ProjectsPage from "./adapters/ui/pages/ProjectsPage";
import InnovationsPage from "./adapters/ui/pages/InnovationsPage";
import TestimonialsPage from "./adapters/ui/pages/TestimonialsPage";
import ContactPage from "./adapters/ui/pages/ContactPage";
import FAQPage from "./adapters/ui/pages/FAQPage";

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}

// App content with keyboard shortcuts
function AppContent() {
  const { toggleTheme } = useTheme();
  const location = useLocation();

  useKeyboardShortcuts({
    'ctrl+d': toggleTheme,
    'alt+h': () => window.location.href = '/',
    'alt+r': () => window.location.href = '/routes',
    'alt+c': () => window.location.href = '/contact',
  });

  return (
    <>
      <AnnouncementBar />
      <ProgressBar />
      <ScrollToTop />
      <Navbar />
      <LiveChat />
      <BackToTop />
      <FloatingCTA />
      <QuickSearch />
      <KeyboardShortcutsHelp />
      <NetworkStatus />

      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 dark:from-gray-900 dark:via-slate-900 dark:to-gray-900 transition-colors">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/routes" element={<div className="pt-24 px-6 max-w-7xl mx-auto pb-16"><Breadcrumb /><RoutesPage /></div>} />
          <Route path="/banking" element={<div className="pt-24 px-6 max-w-7xl mx-auto pb-16"><Breadcrumb /><BankingPage /></div>} />
          <Route path="/compare" element={<div className="pt-24 px-6 max-w-7xl mx-auto pb-16"><Breadcrumb /><ComparePage /></div>} />
          <Route path="/pooling" element={<div className="pt-24 px-6 max-w-7xl mx-auto pb-16"><Breadcrumb /><PoolingPage /></div>} />
          <Route path="/projects" element={<div className="pt-24 px-6 max-w-7xl mx-auto pb-16"><Breadcrumb /><ProjectsPage /></div>} />
          <Route path="/innovations" element={<div className="pt-24 px-6 max-w-7xl mx-auto pb-16"><Breadcrumb /><InnovationsPage /></div>} />
          <Route path="/testimonials" element={<div className="pt-24 px-6 max-w-7xl mx-auto pb-16"><Breadcrumb /><TestimonialsPage /></div>} />
          <Route path="/faq" element={<div className="pt-24 px-6 max-w-7xl mx-auto pb-16"><Breadcrumb /><FAQPage /></div>} />
          <Route path="/contact" element={<div className="pt-24 px-6 max-w-7xl mx-auto pb-16"><Breadcrumb /><ContactPage /></div>} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <ToastProvider>
          <Router>
            <AppContent />
          </Router>
        </ToastProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
