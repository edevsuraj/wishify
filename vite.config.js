import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Static, client-only build. Deploy `dist/` to Cloudflare Pages.
export default defineConfig({
  plugins: [react()],
  base: '/',
  resolve: {
    dedupe: ['react', 'react-dom'],
  },
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-dom/client',
      'react/jsx-runtime',
      'react/jsx-dev-runtime',
      'react-router-dom',
      'framer-motion',
      'lucide-react',
      'qrcode',
    ],
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    // Increase chunk size warning threshold (framer-motion is intentionally large)
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Isolate the heaviest dependencies into named chunks.
          // Keep framer-motion and all its motion-* sub-packages in one chunk.
          // Do NOT split react / react-dom / react-router from each other — they
          // share internal helpers and separating them causes a circular reference
          // with framer-motion which also imports react.
          if (
            id.includes('framer-motion') ||
            id.includes('/motion-dom/') ||
            id.includes('/motion-utils/')
          ) return 'motion'
          if (
            id.includes('/react-dom/') ||
            id.includes('/react-router') ||
            id.includes('/react/') ||
            id.includes('/scheduler/')
          ) return 'react'
          if (id.includes('qrcode') || id.includes('dijkstrajs')) return 'qrcode'
          if (id.includes('lucide-react')) return 'icons'
        },
      },
    },
  },
  // Avoid stale HTML, styles, and scripts while developing.
  server: {
    headers: {
      'Cache-Control': 'no-store',
    },
  },
})
