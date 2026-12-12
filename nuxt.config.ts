import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/content'],
  css: ['~/assets/css/main.css'],
  content: {
    // Node 22.5+ ships SQLite, so there's no need for the native better-sqlite3 package.
    experimental: { sqliteConnector: 'native' },
    // Section headings are plain text, not "#" self-links.
    renderer: { anchorLinks: false }
  },
  vite: {
    plugins: [tailwindcss()]
  },
  routeRules: {
    '/uptownid': { redirect: '/uptownid/' },
    '/uptownid/**': { proxy: 'https://<project>.vercel.app/uptownid/**' }
  }
})
