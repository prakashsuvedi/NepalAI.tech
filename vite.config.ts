import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [
          'favicon.ico',
          'favicon.png',
          'favicon-32x32.png',
          'favicon-16x16.png',
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
          'nepalai-logo-light.png',
          'nepalai-logo-dark.png',
          'nepalai-mark.png',
        ],
        manifest: {
          id: '/',
          name: 'nepalai.tech – Sovereign AI Hub & Daily Utilities',
          short_name: 'NepalAI',
          description: "Nepal's sovereign AI workbench, Gold & Silver bullion, EV road tax, NEPSE terminal, and Section 95Ka IT export tax engine.",
          lang: 'ne',
          categories: ['productivity', 'education', 'finance', 'utilities'],
          orientation: 'portrait-primary',
          theme_color: '#0A3572',
          background_color: '#071225',
          display: 'standalone',
          start_url: '/',
          scope: '/',
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
          shortcuts: [
            {
              name: 'Daily Nepal Tools',
              short_name: 'Daily Tools',
              description: 'Open all 14 daily Nepal AI utilities and calculators',
              url: '/daily-tools',
              icons: [{ src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' }],
            },
            {
              name: 'AI Academy (9 Levels)',
              short_name: 'Academy',
              description: 'Learn AI in Nepali and English with offline study packs',
              url: '/learn',
              icons: [{ src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' }],
            },
            {
              name: 'Income Tax & TDS',
              short_name: 'Tax Calc',
              description: 'IRD Fiscal Year 2081/82 salary tax and Section 95Ka calculator',
              url: '/tools/income-tax',
              icons: [{ src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' }],
            },
            {
              name: 'NRB Forex & Dollar Card',
              short_name: 'NRB Forex',
              description: 'Live NRB exchange rates and $500 dollar card calculator',
              url: '/tools/forex',
              icons: [{ src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' }],
            },
          ],
        },
        workbox: {
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
          globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2}'],
          navigateFallbackDenylist: [
            /^\/api\//,
            /^\/sitemap\.xml$/i,
            /^\/robots\.txt$/i,
            /^\/llms\.txt$/i,
            /^\/llms-full\.txt$/i,
            /\.(?:xml|txt|json|webmanifest|pdf|png|jpg|jpeg|svg|webp|ico)$/i,
          ],
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /\/api\/forex\/nrb/i,
              handler: 'NetworkFirst',
              options: {
                cacheName: 'nrb-forex-cache',
                networkTimeoutSeconds: 4,
                expiration: {
                  maxEntries: 5,
                  maxAgeSeconds: 60 * 60 * 24,
                },
              },
            },
            {
              urlPattern: /\/api\/academy\/study-pack\/coverage/i,
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'academy-coverage-cache',
                expiration: {
                  maxEntries: 5,
                  maxAgeSeconds: 60 * 60 * 24,
                },
              },
            },
          ],
        },
        devOptions: {
          // Keep disabled in dev: HMR is off in this environment, and vite-plugin-pwa's
          // dev SW helper invokes import.meta.hot.send() before connect.
          // Production builds still generate dist/sw.js and dist/manifest.webmanifest.
          enabled: false,
        },
      }),
    ],
    build: {
      chunkSizeWarningLimit: 600,
      modulePreload: {
        resolveDependencies: (_filename, deps) =>
          deps.filter(
            (dep) =>
              !dep.includes('vendor-jspdf') &&
              !dep.includes('vendor-html2canvas') &&
              !dep.includes('vendor-d3')
          ),
      },
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (id.includes('three')) return 'vendor-three';
              if (id.includes('jspdf')) return 'vendor-jspdf';
              if (id.includes('html2canvas')) return 'vendor-html2canvas';
              if (id.includes('d3')) return 'vendor-d3';
              if (id.includes('firebase')) return 'vendor-firebase';
              if (id.includes('lucide-react')) return 'vendor-lucide';
              if (id.includes('motion')) return 'vendor-motion';
              if (id.includes('react') || id.includes('react-dom')) return 'vendor-react';
            }
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: false,
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
