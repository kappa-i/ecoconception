<!--
  EnvieLink : un mot en très grand + le nombre d'activités. Aucune image.
  Ouvre le questionnaire avec l'envie déjà cochée (?envie=nature).
  Le mot est en style H3, plus petit que le titre de section (H2) : on voit la hiérarchie.
  Filet au-dessus du mot. Survol / focus : mot et filet en rouge, filet de 2 px
  (sans décaler la mise en page).
-->
<script setup>
defineProps({
  slug: { type: String, required: true },
  word: { type: String, required: true },
  count: { type: Number, required: true }
})
</script>

<template>
  <!--
    L'adresse du lien pointe vers l'accueil (/?questionnaire&envie=…). Nuxt croit donc
    que c'est « la page en cours » et l'annoncerait ainsi aux lecteurs d'écran.
    aria-current-value="false" l'en empêche : le lien ouvre le questionnaire.
  -->
  <NuxtLink
    :to="{ path: '/', query: { questionnaire: null, envie: slug } }"
    aria-current-value="false"
    class="envie"
  >
    <span class="envie__word t-h2">{{ word }}</span>
    <span class="envie__count t-body-small">{{ count }} activités</span>
  </NuxtLink>
</template>

<style scoped>
.envie {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2xs);
  padding-top: var(--spacing-md);
  border-top: 1px solid var(--color-border-rule);
  text-decoration: none;
  transition: border-color 0.15s, box-shadow 0.15s;
}

.envie__word {
  transition: color 0.15s;
}

.envie__count {
  color: var(--color-text-meta);
}

/* Le filet passe à 2 px avec une ombre intérieure d'1 px en plus de la bordure :
   la bordure ne change pas d'épaisseur, donc rien ne bouge sous le filet. */
.envie:hover,
.envie:focus-visible {
  border-top-color: var(--color-red-swiss);
  box-shadow: inset 0 1px 0 var(--color-red-swiss);
}

.envie:hover .envie__word,
.envie:focus-visible .envie__word {
  color: var(--color-red-swiss);
}

.envie:focus-visible {
  outline-offset: 6px;
}
</style>
