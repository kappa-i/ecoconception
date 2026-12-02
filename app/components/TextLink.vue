<!--
  Lien de fin de section (« Toutes les activités », « Tout l'agenda »…).
  C'est un bouton secondaire : contour sans fond, classes .button de main.css.
  Sur fond sombre (Agenda), le contour et le texte deviennent blancs tout seuls (currentColor).
-->
<script setup>
defineProps({
  to: { type: String, required: true }
})
</script>

<template>
  <NuxtLink :to="to" class="button button--secondary t-label-button"><slot /></NuxtLink>
</template>
