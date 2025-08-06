// plugins/vuetify.ts
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { th, en } from 'vuetify/locale'

export default defineNuxtPlugin((nuxtApp) => {
  const vuetify = createVuetify({
    components,
    directives,
    locale: {
      locale: 'th',
      fallback: 'th',
      messages: { th, en }
    },
    theme: {
      defaultTheme: 'light',
      themes: {
        light: {
          dark: false,
          colors: {
            background: '#FFFFFF',
            surface: '#FFFFFF',
            primary: '#1976D2',
            secondary: '#424242',
            // ...อื่น ๆ
          },
        },
        dark: {
          dark: true,
          colors: {
            background: '#121212',
            surface: '#1E1E1E',
            primary: '#1976D2',
            secondary: '#BDBDBD',
            // ...อื่น ๆ
          },
        },
      }
    }
  })

  nuxtApp.vueApp.use(vuetify)
  nuxtApp.provide('vuetify', vuetify) // ✅ สำคัญมาก!!
})
