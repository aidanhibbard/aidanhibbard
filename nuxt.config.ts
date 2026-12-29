import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/content',
    'shadcn-nuxt',
    '@nuxtjs/color-mode',
    '@nuxt/eslint',
    '@nuxtjs/seo',
  ],
  devtools: { enabled: true },
  app: {
    pageTransition: {
      mode: 'out-in',
      name: 'page',
    },
  },
  css: [
    '~/assets/styles/css/tailwind.css',
    '~/assets/styles/css/main.css',
  ],
  compatibilityDate: '2026-12-27',
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  typescript: {
    strict: true,
    typeCheck: true,
    tsConfig: {
      exclude: [
        // Nuxt writes this into .nuxt/tsconfig.*.json (cwd .nuxt/), so ../app/… not ./app/…
        '../app/components/shadcn/ui/**',
      ],
    },
  },
  eslint: {
    config: {
      stylistic: {
        quotes: 'single',
      },
    },
    checker: true,
  },
  shadcn: {
    prefix: '',
    componentDir: '@/components/shadcn/ui',
  },
})
