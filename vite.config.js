import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite is the build tool — it runs your dev server and bundles your app for production.
// This plugin lets Vite understand React/JSX syntax.
export default defineConfig({
  plugins: [react()],
})
