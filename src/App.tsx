
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { BuildTrackProvider } from './context/BuildTrackContext';
import { ResumeProvider } from './context/ResumeContext';

// Build Track Components
import { Layout } from './components/Layout/Layout';
import { StepPage } from './pages/StepPage';
import { ProofPage } from './pages/ProofPage';

// Resume App Pages
import { HomePage } from './pages/HomePage';
import { BuilderPage } from './pages/BuilderPage';
import { PreviewPage } from './pages/PreviewPage';
import { ResumeProofPage } from './pages/ResumeProofPage';

function App() {
  return (
    <BrowserRouter>
      <BuildTrackProvider>
        <ResumeProvider>
          <Routes>
            {/* The "AI Resume Builder" App Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/builder" element={<BuilderPage />} />
            <Route path="/preview" element={<PreviewPage />} />
            <Route path="/proof" element={<ResumeProofPage />} />

            {/* The "Build Track" Guide Routes */}
            <Route path="/rb" element={<Layout><Outlet /></Layout>}>
              <Route path="01-problem" element={<StepPage />} />
              <Route path="02-market" element={<StepPage />} />
              <Route path="03-architecture" element={<StepPage />} />
              <Route path="04-hld" element={<StepPage />} />
              <Route path="05-lld" element={<StepPage />} />
              <Route path="06-build" element={<StepPage />} />
              <Route path="07-test" element={<StepPage />} />
              <Route path="08-ship" element={<StepPage />} />
              <Route path="proof" element={<ProofPage />} />
              <Route index element={<Navigate to="01-problem" replace />} />
            </Route>

            {/* Global Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ResumeProvider>
      </BuildTrackProvider>
    </BrowserRouter>
  );
}

export default App;
