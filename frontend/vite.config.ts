import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The Flask app (python api.py). Override with API_URL=http://localhost:5002 npm run dev.
const API_URL = process.env.API_URL ?? 'http://localhost:5001'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Forward API calls to Flask: /analyze, /analyze-contract and /analyze-file.
    proxy: {
      '/analyze': API_URL,
    },
  },
})
