import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// One setting controls the address of the whole site: VITE_SITE_URL.
// Leave it unset for the GitHub Pages project address. For the custom domain,
// set it to https://www.precisioncabling.com.au/ (see README).
const DEFAULT_SITE_URL = 'https://precis60.github.io/Precision-Cabling-Automation-Website/'

export default defineConfig(({ mode, isSsrBuild }) => {
  const env = loadEnv(mode, '.', 'VITE_')
  const siteUrl = (env.VITE_SITE_URL?.trim() || DEFAULT_SITE_URL).replace(/\/*$/, '/')
  return {
    plugins: [react()],
    base: new URL(siteUrl).pathname,
    define: { 'import.meta.env.VITE_SITE_URL': JSON.stringify(siteUrl) },
    build: isSsrBuild
      ? { copyPublicDir: false }
      : {
          rollupOptions: {
            output: {
              manualChunks: { vendor: ['react', 'react-dom', 'react-router-dom'] },
            },
          },
        },
  }
})
