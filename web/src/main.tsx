import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { I18nProvider } from '@/features/i18n'
import { ThemeProvider } from '@/features/theme'
import { ProgressProvider } from '@/features/progress'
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
            <TutorProvider>
              <App />
            </TutorProvider>
          </ProgressProvider>
        </I18nProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
