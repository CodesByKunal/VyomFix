import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],

  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@features': path.resolve(__dirname, './src/features'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
      '@services': path.resolve(__dirname, './src/services'),
      '@utils': path.resolve(__dirname, './src/utils'),
      '@api': path.resolve(__dirname, './src/api'),
      '@assets': path.resolve(__dirname, './src/assets'),
    },
  },

  build: {
    outDir: 'dist',
    sourcemap: false,
    // Raise the warning limit slightly (default is 500 kB)
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        // Split large vendor libs into separate cache-friendly chunks
        manualChunks: {
          'vendor-router': ['react-router-dom'],
          'vendor-redux': ['@reduxjs/toolkit', 'react-redux'],
          'vendor-charts': ['recharts'],
        },
      },
    },
  },

  // Allow `vite preview` to be reached from outside (e.g. Linux server)
  preview: {
    host: '0.0.0.0',
    port: 4173,
  },

  server: {
    host: '0.0.0.0',
    port: 5173,
  },
})
