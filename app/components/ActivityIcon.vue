<!--
  ActivityIcon : le pictogramme du type d'activité (composant Figma « Icônes activités »).
  Utilisé dans la liste des résultats à la place des vignettes photo.

  🌱 Pourquoi des icônes plutôt que des photos :
  - le SVG est écrit directement dans la page : aucune requête en plus, aucune image à télécharger ;
  - une icône fait environ 300 octets, contre 1,3 à 1,9 Ko par vignette WebP.

  Les tracés viennent de l'export SVG de Figma (arrondis à 3 décimales), où les 8 icônes sont
  côte à côte (une tous les 56 px). Plutôt que de recalculer les coordonnées,
  chaque icône a son propre viewBox : la « fenêtre » de 32 × 32 px qui la montre.
  stroke="currentColor" : le trait prend la couleur du texte autour.
-->
<script setup>
const props = defineProps({
  // marche, randonnee, glacier, telepherique, train, musee, bains, bateau
  name: { type: String, required: true }
})

const icons = {
  marche: {
    viewBox: '24 24 32 32',
    paths: [
      'M43.667 30a2.333 2.333 0 1 1-4.667 0 2.333 2.333 0 0 1 4.667 0Z',
      'M41.334 34.667 38.667 42.667',
      'M35.333 39.333 39.333 35.333 44 38 46 41.333',
      'M38.667 42.667 42.667 46.667 43.334 52',
      'M38.667 42.667 36 48 32.667 52'
    ]
  },
  randonnee: {
    viewBox: '80 24 32 32',
    paths: [
      'M97.667 30a2.333 2.333 0 1 1-4.667 0 2.333 2.333 0 0 1 4.667 0Z',
      'M95.333 34.667 93.333 42.667',
      'M94.4 35.733 90.667 37.333 92.267 42.667 94.4 41.867',
      'M94.934 37.067 98.934 40',
      'M100.667 36.667 103.334 52',
      'M93.333 42.667 97.333 46.667V52',
      'M93.333 42.667 91.333 48 88 52'
    ]
  },
  glacier: {
    viewBox: '136 24 32 32',
    paths: [
      'M139.333 50 148 34.667 152.666 42.667 156 38 164.666 50H139.333Z',
      'M144.934 40 146.667 41.333 148.267 39.733 149.867 41.333 151.067 40'
    ]
  },
  telepherique: {
    viewBox: '192 24 32 32',
    paths: [
      'M194.667 29.333 221.334 36',
      'M208 32.667V37.333',
      'M202.666 37.333H213.333C214.069 37.333 214.666 37.93 214.666 38.667V48C214.666 48.736 214.069 49.333 213.333 49.333H202.666C201.93 49.333 201.333 48.736 201.333 48V38.667C201.333 37.93 201.93 37.333 202.666 37.333Z',
      'M201.333 42.667H214.666'
    ]
  },
  train: {
    viewBox: '248 24 32 32',
    paths: [
      'M258.667 28H269.333C270.806 28 272 29.194 272 30.667V44C272 45.473 270.806 46.667 269.333 46.667H258.667C257.194 46.667 256 45.473 256 44V30.667C256 29.194 257.194 28 258.667 28Z',
      'M256 37.333H272',
      'M260 42H260.013M268 42H268.013',
      'M260 46.667 256.667 52M268 46.667 271.334 52',
      'M258.4 49.333H269.6'
    ]
  },
  musee: {
    viewBox: '304 24 32 32',
    paths: [
      'M308 36 320 29.333 332 36H308Z',
      'M311.333 38.667V47.333M317.333 38.667V47.333M322.666 38.667V47.333M328.666 38.667V47.333',
      'M308 50.667H332'
    ]
  },
  bains: {
    viewBox: '360 24 32 32',
    paths: [
      'M364 45.333C366 43.733 368 43.733 370 45.333C372 46.933 374 46.933 376 45.333C378 43.733 380 43.733 382 45.333C384 46.933 386 46.933 388 45.333',
      'M364 50.667C366 49.067 368 49.067 370 50.667C372 52.267 374 52.267 376 50.667C378 49.067 380 49.067 382 50.667C384 52.267 386 52.267 388 50.667',
      'M370.667 40C369.067 38 372.267 36.667 370.667 34.667C369.067 32.667 372.267 31.333 370.667 29.333M376 40C374.4 38 377.6 36.667 376 34.667C374.4 32.667 377.6 31.333 376 29.333M381.334 40C379.734 38 382.934 36.667 381.334 34.667C379.734 32.667 382.934 31.333 381.334 29.333'
    ]
  },
  bateau: {
    viewBox: '416 24 32 32',
    paths: [
      'M432 28V42.667',
      'M432 29.333 440 41.333H432',
      'M420.667 42.667H443.334L440 48H424L420.667 42.667Z',
      'M420 52C422 50.667 424 50.667 426 52C428 53.333 430 53.333 432 52C434 50.667 436 50.667 438 52C440 53.333 442 53.333 444 52'
    ]
  }
}

const icon = computed(() => {
  return icons[props.name]
})
</script>

<template>
  <!-- aria-hidden : l'icône est décorative, le titre de l'activité dit déjà ce que c'est. -->
  <svg
    v-if="icon"
    class="activity-icon"
    width="32"
    height="32"
    :viewBox="icon.viewBox"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path v-for="path in icon.paths" :key="path" :d="path" />
  </svg>
</template>

<style scoped>
.activity-icon {
  flex: none;
}
</style>
