/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/react" />

interface ImportMetaEnv {
  /**
   * Base URL of the tutor proxy (the Render Web Service), e.g.
   * `https://aula-fea-api.onrender.com`. Empty means same-origin `/api`,
   * which is what the local dev proxy serves.
   */
  readonly VITE_TUTOR_API?: string
  /** Overrides the Gemini model used in own-key mode. */
  readonly VITE_GEMINI_MODEL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
