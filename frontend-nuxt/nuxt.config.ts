export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss'],

  runtimeConfig: {
    public: {
      apiBase: 'http://127.0.0.1:8080/api'  // Laravel API base
    }
  }
})