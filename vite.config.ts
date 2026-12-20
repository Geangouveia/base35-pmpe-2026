import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const APP_BUILD_ID = String(Date.now())

function emitVersionJsonPlugin(): Plugin {
  return {
    name: 'emit-base35-version-json',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: JSON.stringify({ buildId: APP_BUILD_ID, builtAt: new Date().toISOString() }, null, 2),
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: './',
  define: {
    __APP_BUILD_ID__: JSON.stringify(APP_BUILD_ID),
  },
  plugins: [react(), emitVersionJsonPlugin()],
  server: {
    host: true,
    allowedHosts: true,
  },
  build: {
    sourcemap: false,
    chunkSizeWarningLimit: 1200,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'vendor-react',
              test: /node_modules[\\/](react|react-dom|scheduler)/,
              priority: 40,
            },
            {
              name: 'vendor-icons-ui',
              test: /node_modules[\\/](lucide-react|canvas-confetti)/,
              priority: 35,
            },
            {
              name: 'vendor-ocr',
              test: /node_modules[\\/]tesseract\.js/,
              priority: 30,
            },
            {
              name: 'questions-base35',
              test: /src[\\/]data[\\/]questions[\\/]base35_/,
              priority: 25,
            },
            {
              name: 'questions-bank',
              test: /src[\\/]data[\\/]questions[\\/]/,
              priority: 20,
            },
            {
              name: 'study-assets-data',
              test: /src[\\/]data[\\/](?!questions)/,
              priority: 15,
            },
          ],
        },
      },
    },
  },
})
