import tailwindcss from "@tailwindcss/vite"
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: !true },
  modules : ['@nuxt/ui', '@nuxtjs/color-mode', '@pinia/nuxt'],
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  pinia :{
    storesDirs : ['~/store/**']
  },
 postcss: {
    plugins: {
      "@tailwindcss/postcss": {
        config: "./tailwind.config.ts", // yoki .js ishlatishingiz mumkin
      },
      autoprefixer: {},
    },
  },
  ssr : false,
  
    colorMode: {
    classSuffix: '',
    preference: 'system', // yoki 'dark' yoki 'light'
    fallback: 'light',
  },
  css : ['~/assets/css/main.css',  '@fortawesome/fontawesome-svg-core/styles.css'],
  runtimeConfig : {
    public : {
      api : process.env.API || 'ERROR_ENV_FILE',
      url : process.env.URL || 'ERROR_ENV_FILE'

    }
  },
  
})