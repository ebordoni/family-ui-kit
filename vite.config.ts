import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    lib: { entry: 'src/index.ts', formats: ['es'], fileName: () => 'index.js' },
    rollupOptions: { external: (id) => /^(react|react-dom|@mantine\/core|@mantine\/hooks|@mantine\/dates|dayjs)(\/|$)/.test(id) },
  },
})
