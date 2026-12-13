import { Suspense, lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AppShell from '@/components/layout/AppShell'
import ScrollToTop from '@/components/layout/ScrollToTop'
import HomePage from '@/pages/HomePage'

// Home ships in the entry chunk; everything else splits. The service worker
// precaches all chunks anyway, so offline use is unaffected.
const LearnIndexPage = lazy(() => import('@/pages/LearnIndexPage'))
const LessonPage = lazy(() => import('@/pages/LessonPage'))
const AnalysisTypesPage = lazy(() => import('@/pages/AnalysisTypesPage'))
const ExercisesPage = lazy(() => import('@/pages/ExercisesPage'))
const ExerciseDetailPage = lazy(() => import('@/pages/ExerciseDetailPage'))
const EquationsPage = lazy(() => import('@/pages/EquationsPage'))
const LibraryPage = lazy(() => import('@/pages/LibraryPage'))
const GlossaryPage = lazy(() => import('@/pages/GlossaryPage'))
const TutorPage = lazy(() => import('@/pages/TutorPage'))
const SettingsPage = lazy(() => import('@/pages/SettingsPage'))
const LabsPage = lazy(() => import('@/pages/LabsPage'))
const VerificationPage = lazy(() => import('@/pages/VerificationPage'))
const EvaluationPage = lazy(() => import('@/pages/EvaluationPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

function PageFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" role="status" aria-live="polite">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-ink-300 border-t-accent-500 dark:border-ink-700 dark:border-t-accent-400" />
    </div>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <AppShell>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/learn" element={<LearnIndexPage />} />
            <Route path="/learn/:moduleId" element={<LearnIndexPage />} />
            <Route path="/learn/:moduleId/:lessonId" element={<LessonPage />} />
            <Route path="/analysis-types" element={<AnalysisTypesPage />} />
            <Route path="/exercises" element={<ExercisesPage />} />
            <Route path="/exercises/:exerciseId" element={<ExerciseDetailPage />} />
            <Route path="/equations" element={<EquationsPage />} />
            <Route path="/library" element={<LibraryPage />} />
            <Route path="/glossary" element={<GlossaryPage />} />
            <Route path="/labs" element={<LabsPage />} />
            <Route path="/labs/:labId" element={<LabsPage />} />
            <Route path="/verification" element={<VerificationPage />} />
            <Route path="/evaluation" element={<EvaluationPage />} />
            <Route path="/tutor" element={<TutorPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            {/* Friendly aliases for the Spanish-language URLs people guess. */}
            <Route path="/sesiones" element={<Navigate to="/learn" replace />} />
            <Route path="/ejercicios" element={<Navigate to="/exercises" replace />} />
            <Route path="/formulario" element={<Navigate to="/equations" replace />} />
            <Route path="/biblioteca" element={<Navigate to="/library" replace />} />
            <Route path="/glosario" element={<Navigate to="/glossary" replace />} />
            <Route path="/laboratorio" element={<Navigate to="/labs" replace />} />
            <Route path="/verificacion" element={<Navigate to="/verification" replace />} />
            <Route path="/evaluacion" element={<Navigate to="/evaluation" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </AppShell>
    </>
  )
}
