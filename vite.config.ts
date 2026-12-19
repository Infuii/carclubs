import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Expose only the public web3forms key (ACCESS_KEY) to the browser.
  // Nothing else from .env (e.g. EMAIL_USER / EMAIL_PASS) is bundled.
  envPrefix: ['VITE_', 'ACCESS_KEY'],
})
