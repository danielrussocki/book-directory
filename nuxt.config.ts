import tailwindcss from "@tailwindcss/vite"

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  css: ["~/assets/main.css"],

  vite: {
    plugins: [tailwindcss()]
  },

  modules: ["@pinia/nuxt", "pinia-plugin-persistedstate/nuxt"],
  typescript: {
    strict: true,
  },

  pinia: {
    autoImports: ['defineStore', 'storeToRefs'],
  },

  app: {
    head: {
      title: 'Book Finder (Open Library)',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ],
    },
    pageTransition: { name: 'fade', mode: 'out-in' },
  },
})