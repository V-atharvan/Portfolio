import { Component, useState, lazy, Suspense, type ErrorInfo, type ReactNode } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { BottomNav } from './components/layout/BottomNav';
import { Footer } from './components/layout/Footer';
import { ResumeModal } from './components/common/ResumeModal';
import { HomePage } from './pages/HomePage';
import { useSectionNavigation } from './hooks/useSectionNavigation';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message || 'Unexpected rendering error.' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F7F7F2] text-[#303632] px-5">
          <div className="max-w-md border border-[#E5E7E2] rounded-lg bg-[#FAF9F5] p-6 space-y-3">
            <h1 className="text-xl font-bold text-[#303632]">Unable to render page</h1>
            <p className="text-sm text-[#737A75] leading-relaxed">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-md bg-[#E9EEE7] text-[#263B32] border border-[#263B32]/25 text-sm font-medium"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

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
    <AppErrorBoundary>
      <Router>
        <AppShell />
      </Router>
    </AppErrorBoundary>
  );
}

export default App;
