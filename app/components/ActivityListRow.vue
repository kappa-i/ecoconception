<!--
  ActivityListRow : une ligne de la liste d'activités (icône, titre, lieu, durée / prix, « Voir »).
  Utilisée dans « À combiner avec » de la page activité.
  Même présentation que les lignes de la page résultats (resultats.vue), sans la case à cocher
  du panier « Mon séjour » : c'est pour ça que la page résultats garde ses propres lignes.
  Que du texte et une icône SVG : aucune image à télécharger.
  À placer dans une liste <ul> : la ligne est un <li>.
-->
<script setup>
defineProps({
  slug: { type: String, required: true },
  // Nom du pictogramme : voir la liste dans ActivityIcon.vue (marche, musee, bains…).
  icon: { type: String, required: true },
  title: { type: String, required: true },
  place: { type: String, required: true },
  facts: { type: Array, required: true }
})
</script>

<template>
  <li class="activity-row">
    <div class="activity-row__main">
      <ActivityIcon :name="icon" class="activity-row__icon" />
      <h3 class="activity-row__title t-h3">
        <NuxtLink :to="`/activites/${slug}`" class="activity-row__link">{{ title }}</NuxtLink>
      </h3>
    </div>
    <p class="activity-row__place t-label-tag">{{ place }}</p>
    <p class="activity-row__facts t-caption">
      <span v-for="fact in facts" :key="fact">{{ fact }}</span>
    </p>
    <!-- « Voir » est décoratif : le vrai lien est le titre, qui couvre toute la ligne. -->
    <span class="activity-row__more t-label-button" aria-hidden="true">Voir</span>
  </li>
</template>

<style scoped>
.activity-row {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px 150px 48px;
  align-items: center;
  gap: var(--spacing-lg);
  padding-block: var(--spacing-lg);
  border-top: 1px solid var(--color-border-rule);
}

.activity-row__main {
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
}

.activity-row__link {
  text-decoration: none;
}

/* Étend la zone cliquable du lien à toute la ligne. */
.activity-row__link::after {
  content: "";
  position: absolute;
  inset: 0;
}

.activity-row__place {
  color: var(--color-text-meta);
}

.activity-row__facts span {
  display: block;
}

.activity-row__more {
  text-align: right;
}

/* Survol ou clavier : les deux filets de la ligne passent en noir
   (le filet du bas est le filet du haut de la ligne suivante). */
.activity-row:hover,
.activity-row:focus-within,
.activity-row:hover + .activity-row,
.activity-row:focus-within + .activity-row {
  border-top-color: var(--color-text-primary);
}

.activity-row:hover .activity-row__more {
  text-decoration: underline;
}

/* Survol ou clavier : l'icône passe en rouge, comme sur la page résultats.
   Son trait suit la couleur du texte (currentColor) : changer `color` suffit. */
.activity-row__icon {
  transition: color 0.15s;
}

.activity-row:hover .activity-row__icon,
.activity-row:focus-within .activity-row__icon {
  color: var(--color-red-swiss);
}

/* Tablette et mobile : le titre prend toute la largeur, les infos passent dessous. */
@media (max-width: 800px) {
  .activity-row {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: var(--spacing-2xs) var(--spacing-md);
    padding-block: var(--spacing-md);
  }

  .activity-row__main {
    grid-column: 1 / -1;
  }

  .activity-row__title {
    font-size: 26px;
  }

  .activity-row__more {
    display: none;
  }
}
</style>
