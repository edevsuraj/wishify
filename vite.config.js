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
      'lucide-react',
      'qrcode',
    ],
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    // Keep an eye on the size of the heavier route-specific bundles.
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Keep React, React DOM, and React Router together to avoid cycles.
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
