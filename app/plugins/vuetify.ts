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
    defaultTheme: "light",
    themes: {
      light: {
        colors: {
          primary: "#5d0a7dff",
          secondary: "#424242",
          accent: "#82B1FF",
          error: "#FF5252",
          info: "#2196F3",
          success: "#4CAF50",
          warning: "#FFC107",
        },
      },
    },
  },
  })

  nuxtApp.vueApp.use(vuetify)
})
