<!--
  Liste de réponses d'une étape du questionnaire (étapes 3 à 7).
  - Un seul choix (par défaut) : v-model contient la valeur choisie, ex. 'journee'.
  - Plusieurs choix (multiple) : v-model contient une liste, ex. ['nature', 'culture'].
  Le <fieldset> regroupe les réponses ; son nom est la question de l'étape (#question-title).
-->
<script setup>
const props = defineProps({
  name: { type: String, required: true },
  options: { type: Array, required: true },
  multiple: { type: Boolean, default: false }
})

const selection = defineModel({ type: [String, Array], default: '' })

function isChecked (value) {
  if (props.multiple) {
    return selection.value.includes(value)
  }
  return selection.value === value
}

function choose (value) {
  // Un seul choix : on remplace simplement la valeur.
  if (!props.multiple) {
    selection.value = value
    return
  }

  // Plusieurs choix : on ajoute la valeur si elle n'y est pas, on l'enlève sinon.
  const newSelection = [...selection.value]
  const position = newSelection.indexOf(value)

  if (position === -1) {
    newSelection.push(value)
  } else {
    newSelection.splice(position, 1)
  }

  selection.value = newSelection
}
</script>

<template>
  <fieldset class="choices" aria-labelledby="question-title">
    <QuestionnaireAnswer
      v-for="option in options"
      :key="option.value"
      :type="multiple ? 'checkbox' : 'radio'"
      :name="name"
      :value="option.value"
      :label="option.label"
      :meta="option.meta"
      :checked="isChecked(option.value)"
      @change="choose(option.value)"
    />
  </fieldset>
</template>

<style scoped>
.choices {
  display: flex;
  flex-direction: column;
  /* Espace net entre les réponses : on voit tout de suite où finit l'une et où commence
     la suivante, et quelle info de droite va avec quelle réponse. */
  gap: var(--spacing-lg);
  margin: 0;
  padding: 0;
  border: 0;
}

/* Écrans d'ordinateur peu hauts (portables) : un peu moins d'espace,
   pour que les 6 réponses de l'étape « Envies » et les boutons tiennent sans défiler.
   Sur mobile, on garde le grand espace : la fenêtre défile de toute façon, et les
   réponses bien séparées sont plus faciles à toucher au doigt. */
@media (min-width: 801px) and (max-height: 860px) {
  .choices {
    gap: var(--spacing-md);
  }
}
</style>
