import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    // The only large chunk is @google/model-viewer (~1 MB), which EarthGlobe.jsx
    // loads on demand when the globe nears the screen, so it does not slow the
    // first load. The limit sits just above it to still flag anything new.
    chunkSizeWarningLimit: 1100,
  },
})
