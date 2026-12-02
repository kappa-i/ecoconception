// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/image'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  image: {
    // Photos redimensionnées et converties (format="webp" sur chaque <NuxtImg>)
    // au moment de `nuxt generate`.
    quality: 70
  },
  nitro: {
    prerender: {
      // Pages liées mais pas encore créées : à retirer au fur et à mesure.
      // Chaque texte vaut pour toutes les adresses qui commencent pareil.
      ignore: [
        // Liste de toutes les activités. /^…$/ = cette adresse exacte seulement :
        // écrire '/activites' bloquerait aussi la fiche /activites/glacier-morteratsch.
        /^\/activites$/,
        // Activités sans fiche (seul le glacier de Morteratsch en a une).
        '/activites/sentier-eiger', '/activites/balade-weggis', '/activites/diavolezza',
        '/activites/kleine-scheidegg-wengen', '/activites/rigi', '/activites/musee-segantini',
        '/activites/bains-de-bormio',
        '/regions', '/recherche', '/agenda',
        '/a-propos', '/accessibilite', '/mentions-legales', '/contact',
        '/de/', '/it/', '/en/'
      ]
    }
  },
  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      title: 'Suisse Tourisme — La Suisse, sans aller loin',
      meta: [
        {
          name: 'description',
          content: 'Quelques questions, et on vous emmène directement vers les bonnes activités en Suisse.'
        }
      ]
    }
  }
})
