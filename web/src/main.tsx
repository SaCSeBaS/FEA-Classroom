import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { I18nProvider } from '@/features/i18n'
import { ThemeProvider } from '@/features/theme'
import { ProgressProvider } from '@/features/progress'
import { InstallProvider } from '@/features/install'
import { TutorProvider } from '@/features/tutor/TutorProvider'
import './index.css'

const root = document.getElementById('root')
if (!root) throw new Error('#root is missing from index.html')

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <I18nProvider>
          <ProgressProvider>
            {/* Mounted at the root: `beforeinstallprompt` fires once during
                page load, so the listener must exist before any route does. */}
            <InstallProvider>
              <TutorProvider>
                <App />
              </TutorProvider>
            </InstallProvider>
          </ProgressProvider>
        </I18nProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
