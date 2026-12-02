<!--
  Answer (taille Medium) : une réponse du questionnaire en grande liste typographique.
  Gris par défaut, rouge doux au survol, rouge suisse quand elle est choisie. Colonne d'infos à droite.
  C'est un vrai bouton radio (ou case à cocher) caché visuellement : le clavier
  et les lecteurs d'écran fonctionnent comme avec un formulaire classique.
-->
<script setup>
defineProps({
  type: { type: String, default: 'radio' }, // 'radio' (un seul choix) ou 'checkbox' (plusieurs)
  name: { type: String, required: true },
  value: { type: String, required: true },
  label: { type: String, required: true },
  meta: { type: String, default: '' },
  checked: { type: Boolean, default: false }
})

const emit = defineEmits(['change'])
</script>

<template>
  <label class="answer" :class="{ 'answer--selected': checked }">
    <input
      class="visually-hidden"
      :type="type"
      :name="name"
      :value="value"
      :checked="checked"
      @change="emit('change')"
    >
    <span class="answer__label">{{ label }}</span>
    <span class="answer__meta t-label-tag">{{ meta }}</span>
  </label>
</template>

<style scoped>
.answer {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--spacing-lg);
  color: var(--color-text-muted);
  cursor: pointer;
}

.answer__label {
  font-family: var(--font-heading);
  font-weight: 400;
  font-size: 56px;
  line-height: 1;
  letter-spacing: -0.04em;
  transition: color 0.15s;
}

.answer__meta {
  flex: 0 0 170px;
  padding-top: 10px;
  color: var(--color-text-meta);
  /* Respecte les retours à la ligne (\n) des textes. */
  white-space: pre-line;
  transition: color 0.15s;
}

/*
  Survol : la réponse ET son info de droite passent en rouge doux ensemble
  (moins saturé que le rouge de la réponse choisie, pour qu'on distingue les deux).
  On voit ainsi quelle info va avec quelle réponse (les deux colonnes sont liées).
  Rouge doux sur blanc : contraste 4,7:1, conforme WCAG AA.
  (hover: hover) : seulement avec une souris, pour qu'un tap sur mobile
  ne laisse pas une réponse rouge « bloquée ».
*/
@media (hover: hover) {
  .answer:hover,
  .answer:hover .answer__meta {
    color: var(--color-red-swiss-soft);
  }
}

/* Même chose au clavier, quand la réponse a le focus. */
.answer:has(input:focus-visible),
.answer:has(input:focus-visible) .answer__meta {
  color: var(--color-red-swiss-soft);
}

/*
  Choisie : rouge suisse, avec son info de droite. Le survol montre la réponse
  qu'on va choisir, le rouge vif qui reste montre celle qu'on a choisie.
  On répète :hover et :focus-visible ici : sinon les règles du survol, plus
  précises, gardent le rouge doux tant que la souris reste sur la réponse cliquée.
*/
.answer--selected,
.answer--selected .answer__meta,
.answer--selected:hover,
.answer--selected:hover .answer__meta,
.answer--selected:has(input:focus-visible),
.answer--selected:has(input:focus-visible) .answer__meta {
  color: var(--color-red-swiss);
}

/* Focus clavier : le bouton radio est caché, on souligne donc la réponse entière. */
.answer:has(input:focus-visible) {
  outline: 2px solid var(--color-red-swiss);
  outline-offset: 4px;
}

/* Tablette : taille intermédiaire, pour que les réponses longues (« Gastronomie, »)
   tiennent sur une ligne à côté de la colonne d'infos. */
@media (min-width: 801px) and (max-width: 1080px) {
  .answer__label {
    font-size: 44px;
  }

  .answer__meta {
    flex-basis: 140px;
    padding-top: 6px;
  }
}

@media (max-width: 800px) {
  .answer__label {
    font-size: 40px;
  }

  .answer__meta {
    flex-basis: 120px;
    padding-top: 4px;
  }
}
</style>
