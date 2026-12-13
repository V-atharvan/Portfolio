import { useState, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ResumeModal } from './components/common/ResumeModal';
import { HomePage } from './pages/HomePage';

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

export function App() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-[#F7F7F2] text-[#303632]">
        <Navbar />

        <main className="flex-1">
          <Suspense fallback={<PageLoadingFallback />}>
            <Routes>
              <Route path="/" element={<HomePage onOpenResume={() => setResumeModalOpen(true)} />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>

        <Footer onOpenResume={() => setResumeModalOpen(true)} />

        <ResumeModal
          isOpen={resumeModalOpen}
          onClose={() => setResumeModalOpen(false)}
        />
      </div>
    </Router>
  );
}

export default App;
