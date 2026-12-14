import { useState, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { BottomNav } from './components/layout/BottomNav';
import { Footer } from './components/layout/Footer';
import { ResumeModal } from './components/common/ResumeModal';
import { HomePage } from './pages/HomePage';
import { useSectionNavigation } from './hooks/useSectionNavigation';

// Route-level code splitting for production performance
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const PageLoadingFallback = () => (
  <div className="min-h-[50vh] flex items-center justify-center bg-[#F7F7F2]">
    <span className="text-sm font-mono text-[#737A75]">Loading project specification...</span>
  </div>
);

function AppShell() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const { activeNavId, navigateToSection } = useSectionNavigation();

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F2] text-[#303632] pb-[calc(4.75rem+env(safe-area-inset-bottom,0px))] lg:pb-0">
      <Navbar activeNavId={activeNavId} onNavigate={navigateToSection} />

      <main className="flex-1 pt-6 sm:pt-8 lg:pt-0">
        <Suspense fallback={<PageLoadingFallback />}>
          <Routes>
            <Route path="/" element={<HomePage onOpenResume={() => setResumeModalOpen(true)} />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      <Footer
        onOpenResume={() => setResumeModalOpen(true)}
        onScrollToTop={() => navigateToSection('hero')}
      />

      <BottomNav activeNavId={activeNavId} onNavigate={navigateToSection} />

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
}

export function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  );
}

export default App;
