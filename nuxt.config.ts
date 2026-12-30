import tailwindcss from '@tailwindcss/vite'

const name = 'Aidan Hibbard'
const description = 'Aidan Hibbard writes about Nuxt, background jobs and debugging web apps. Explore his open source projects and tracks for Assetto Corsa.'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/content',
    '@nuxt/image',
    '@nuxt/scripts',
    'shadcn-nuxt',
    '@nuxtjs/color-mode',
    '@nuxt/eslint',
    '@nuxtjs/mcp-toolkit',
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
  site: {
    url: 'https://aidanhibbard.dev',
    name,
    description,
    defaultLocale: 'en-US',
  },
  compatibilityDate: '2026-12-27',
  nitro: {
    // Build the Markdown index and share images from the same public pages as the sitemap.
    prerender: {
      crawlLinks: true,
      routes: ['/', '/about', '/articles', '/projects', '/creative', '/sitemap.xml'],
    },
  },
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
  aiReady: {
    database: { type: 'sqlite' },
    // Same-origin browser tools share the server's public page index.
    webmcp: true,
  },
  eslint: {
    config: {
      stylistic: {
        quotes: 'single',
      },
    },
    checker: {
      // Resolves: ERROR  [vite:eslint2] Failed to initialize ESLint. Have you installed and configured correctly?
      eslintPath: 'eslint',
    },
  },
  mcp: { name, description, route: '/mcp' },
  ogImage: { zeroRuntime: true },
  schemaOrg: {
    identity: {
      type: 'Person',
      name,
      url: 'https://aidanhibbard.dev/about',
      sameAs: ['https://github.com/aidanhibbard', 'https://www.linkedin.com/in/aidan-hibbard/'],
    },
  },
  shadcn: {
    prefix: '',
    componentDir: '@/components/shadcn/ui',
  },
})
