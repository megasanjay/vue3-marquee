export default defineNuxtConfig({
  // https://github.com/nuxt-themes/docus
  extends: '@nuxt-themes/docus',

  app: {
    head: {
      script: [
        {
          src: 'https://umami.sanjaysoundarajan.dev/mushroom',
          defer: true,
          'data-website-id': '8cd637ad-4104-48b9-a46e-0183d1206eff',
        },
      ],
    },
  },

  modules: [
    // https://github.com/nuxt-modules/plausible
    '@nuxtjs/plausible',
    // https://github.com/nuxt/devtools
    '@nuxt/devtools',
  ],

  components: {
    global: true,
    dirs: ['~/components'],
  },
})
