import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: {
    // In development the tutor API runs locally on :8787 (`npm run dev` in
    // ../api). Proxying it here keeps the browser on one origin, so the client
    // can leave VITE_TUTOR_API unset and call a same-origin `/api`.
    proxy: {
      '/api': {
        target: 'http://localhost:8787',
        changeOrigin: true,
      },
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icons/apple-touch-icon.png', 'robots.txt'],
      workbox: {
        // The whole classroom is static — precache it so the course works offline.
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2,json}'],
        // KaTeX fonts + the tutor index push past the 2 MiB default.
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
        navigateFallback: 'index.html',
        // The library PDFs under /books/ are deliberately NOT precached — a
        // few of them would dwarf the rest of the app and make the first
        // install painfully slow. They're cached on first open instead, so a
        // student has offline access to what they've actually read.
        navigateFallbackDenylist: [/^\/books\//],
        cleanupOutdatedCaches: true,
        // Third-party video is never cached: the YouTube facade
        // (components/content/VideoEmbed) loads its thumbnail from i.ytimg.com
        // and the player from youtube-nocookie.com only on demand. No route
        // here may match those origins (the `/books/` rule is same-origin
        // only), so the service worker leaves them to the network.
        runtimeCaching: [
          {
            urlPattern: ({ url, sameOrigin }) => sameOrigin && url.pathname.startsWith('/books/'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'course-books',
              expiration: { maxEntries: 40, maxAgeSeconds: 60 * 60 * 24 * 180 },
              cacheableResponse: { statuses: [0, 200] },
              rangeRequests: true, // PDF viewers fetch byte ranges
            },
          },
        ],
      },
      manifest: {
        name: 'Aula Virtual — Simulación y Análisis de Elementos Finitos',
        short_name: 'Aula FEA',
        description:
          'Curso guiado de 8 módulos de simulación y análisis por elementos finitos con SOLIDWORKS Simulation: laboratorio, verificación, evaluación, ejercicios, formulario, biblioteca y tutor con IA.',
        theme_color: '#0f172a',
        background_color: '#0f172a',
        display: 'standalone',
        orientation: 'portrait-primary',
        start_url: '/',
        scope: '/',
        lang: 'es',
        categories: ['education', 'productivity'],
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          {
            src: '/icons/icon-512-maskable.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
    }),
  ],
  build: {
    // The course *is* the payload: every lesson (course and reference tracks),
    // equation and exercise is bundled as data so the whole classroom works
    // offline, which is a core requirement. Splitting it per-module wouldn't help much either —
    // search and the AI tutor both index the entire corpus. So rather than
    // chase a smaller first load, we make the big chunks cache well.
    chunkSizeWarningLimit: 2500,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/katex')) return 'katex'
          if (id.includes('node_modules/minisearch')) return 'search'
          if (id.includes('node_modules/react')) return 'react'
          // Course content changes far more often than app code, and vice
          // versa — separate chunks mean editing a lesson doesn't invalidate
          // the framework bundle in students' caches, and vice versa.
          if (id.includes('/src/content/')) return 'course-content'
          if (id.includes('/src/components/diagrams/')) return 'diagrams'
          return undefined
        },
      },
    },
  },
})
