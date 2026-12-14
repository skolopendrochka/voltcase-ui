import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
      name: 'VoltcaseUI',
      fileName: 'index',
      formats: ['es'],
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
      output: {
        assetFileNames: (info) => {
          const source = info.names?.[0] ?? info.name ?? ''
          return source.endsWith('.css') ? 'style.css' : '[name][extname]'
        },
      },
    },
    sourcemap: true,
    emptyOutDir: true,
  },
})
