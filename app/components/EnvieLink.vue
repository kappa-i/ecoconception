<!--
  EnvieLink : un mot en très grand + le nombre d'activités. Aucune image.
  Ouvre le questionnaire avec l'envie déjà cochée (?envie=nature).
  Le filet est sous le mot : il sépare le mot de son nombre d'activités.
  Survol / focus : mot en rouge, filet noir de 2 px (sans décaler la mise en page).
-->
<script setup>
defineProps({
  slug: { type: String, required: true },
  word: { type: String, required: true },
  count: { type: Number, required: true }
})
</script>

<template>
  <NuxtLink :to="{ path: '/', query: { questionnaire: null, envie: slug } }" class="envie">
    <span class="envie__word t-h2">{{ word }}</span>
    <span class="envie__count t-body-small">{{ count }} activités</span>
  </NuxtLink>
</template>

<style scoped>
.envie {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  text-decoration: none;
}

/* padding-bottom : de la place pour les lettres qui descendent (le « p » de Sport). */
.envie__word {
  padding-bottom: var(--spacing-md);
  border-bottom: 1px solid var(--color-border-rule);
  transition: color 0.15s, border-color 0.15s;
}

.envie__count {
  color: var(--color-text-meta);
}

.envie:hover .envie__word,
.envie:focus-visible .envie__word {
  color: var(--color-red-swiss);
  border-bottom-color: var(--color-text-primary);
  box-shadow: inset 0 -1px 0 var(--color-text-primary);
}

.envie:focus-visible {
  outline-offset: 6px;
}
</style>
