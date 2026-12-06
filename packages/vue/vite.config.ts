import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: { entry: resolve(__dirname, 'src/index.ts'), formats: ['es'], fileName: () => 'index.js' },
    // The controls' WebGL renderer stays its own chunk, fetched only when a control mounts (as upstream).
    rollupOptions: { external: ['vue'], output: { chunkFileNames: 'chunks/[name]-[hash].js' } },
    sourcemap: true,
    emptyOutDir: true,
  },
  test: { environment: 'happy-dom', include: ['test/**/*.test.ts'] },
} as never)
