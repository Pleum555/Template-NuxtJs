// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/eslint', '@pinia/nuxt'],
  vite: {
    server: {
      watch: {
        usePolling: true,
      },
    },
  },
  srcDir: 'app',
  css: [
    'vuetify/styles', 
    '@mdi/font/css/materialdesignicons.min.css',
    '@/assets/styles/main.scss' 
  ],
  build: {
    transpile: ['vuetify']
  },
  typescript: {
    strict: true
  },
})