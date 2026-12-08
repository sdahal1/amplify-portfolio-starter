import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite writes the production build to dist/. amplify.jsonc points
// deploy.output_directory at the same folder.
export default defineConfig({
  plugins: [react()],
})
