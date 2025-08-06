# Guideline

## Init Nuxt Project

### 1. สร้าง Project โดยใช้ bun
```bash
$ bun create nuxt@latest <project-name>
```

### 2. ติดตั้ง Dependencies

## Installation

```bash
$ bun add typescript
$ bun add vuetify
$ bun add @mdi/font
$ bun add sass
$ bun add sass-loader
$ bun add @pinia/nuxt
```
### 3. Project Structure

```text
project-root/
│
├── app/                      # Custom app directory (Nuxt reads from here)
│   ├── assets/               # Static assets (e.g., SCSS, images)
│   ├── components/           # Auto-imported Vue components
│   ├── composables/          # Reusable functions (e.g., useXyz)
│   ├── layouts/              # Application layouts (e.g., default.vue)
│   ├── pages/                # Auto-routed pages
│   ├── plugins/              # Nuxt plugins (run before app loads)
│   ├── stores/               # Pinia stores (auto-imported)
│   └── tests/                # Unit/integration tests for your app
│
├── public/                   # Static files served directly (e.g., favicon, images)
├── nuxt.config.ts            # Nuxt configuration file
├── package.json              # Project metadata and dependencies
└── README.md                 # Project documentation

```
### 4. Config

## plugins/vuetify.ts
```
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
          },
        },
        dark: {
          dark: true,
          colors: {
            background: '#121212',
            surface: '#1E1E1E',
            primary: '#1976D2',
            secondary: '#BDBDBD',
          },
        },
      }
    }
  })
  nuxtApp.vueApp.use(vuetify)
  nuxtApp.provide('vuetify', vuetify)
})

```

## nuxt.config.ts
```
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
```

## eslint.config.mjs
```
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
  rules: {
    'vue/multi-word-component-names': 'off',
    'vue/no-multiple-template-root': 'off',
    'no-console': 'warn',
    'prefer-const': 'error',
    'comma-spacing': ['error', { 'after': true }],
    'indent': ['warn', 2],
    'key-spacing': ['error', { 'afterColon': true }],
    'keyword-spacing': ['error', { 'before': true, 'after': true }],
    'space-before-blocks': ['error', 'always'],
    'no-unused-vars': 'error',
    'quotes': ['error', 'single', { 'allowTemplateLiterals': true }],
    'semi': [2, 'never'],
    'space-infix-ops': ['error', { int32Hint: false }], 
  }
})
```

## tsconfig.json
```
{
  // https://nuxt.com/docs/guide/concepts/typescript
  "files": [],
  "references": [
    {
      "path": "./.nuxt/tsconfig.app.json"
    },
    {
      "path": "./.nuxt/tsconfig.server.json"
    },
    {
      "path": "./.nuxt/tsconfig.shared.json"
    },
    {
      "path": "./.nuxt/tsconfig.node.json"
    }
  ],
  "compilerOptions": {
    "noUnusedLocals": true,
    "noUnusedParameters": true,
  }
}
```