<!--
  ActivityCard : photo (lazy-loading), puis un seul bloc de texte serré :
  titre, lieu (gris) et durée / prix (noir) sur une ligne. Pas de filet : le lieu et
  les infos appartiennent au titre (loi de proximité), on ne les sépare pas. Survol : les autres cartes
  passent en gris (style dans index.vue), le titre n'est pas souligné.
  Toute la carte est cliquable via le lien du titre.
-->
<script setup>
const props = defineProps({
  slug: { type: String, required: true },
  title: { type: String, required: true },
  place: { type: String, required: true },
  facts: { type: Array, required: true },
  // { src, width, height } et, si on le connaît, `credit` : le texte du crédit photo.
  // Sans image : bloc noir à la place de la photo.
  image: { type: Object, default: null }
})

// Les infos (["2 h · 7 km", "Gratuit"]) réunies sur une ligne, séparées par « · ».
const factsText = computed(() => {
  return props.facts.join(' · ')
})
</script>

<template>
  <article class="card">
    <!--
      Largeur affichée (grille de index.vue) : 1 colonne < 600 px, 2 colonnes < 900 px,
      puis 352 px (maquette). Nuxt Image : chaque valeur s'applique à partir de son écran.
      densities="x1" : les photos sources font 352 px de large, une version double
      pour les écrans haute densité serait la même image, en double.
    -->
    <div v-if="image" class="card__media">
      <NuxtImg
        class="card__image"
        :src="image.src"
        :width="image.width"
        :height="image.height"
        sizes="390:100vw 600:50vw 900:352px"
        densities="x1"
        format="webp"
        alt=""
        loading="lazy"
        decoding="async"
      />
      <!-- Crédit photo (facultatif) : du texte posé sur le coin de la photo, pas écrit dans l'image.
           Il reste net à toutes les tailles et les lecteurs d'écran peuvent le lire. -->
      <p v-if="image.credit" class="card__credit t-caption">{{ image.credit }}</p>
    </div>
    <div v-else class="card__image" aria-hidden="true" />
    <div class="card__text">
      <h3 class="card__title t-h4">
        <NuxtLink :to="`/activites/${slug}`" class="card__link">{{ title }}</NuxtLink>
      </h3>
      <p class="card__place t-label-tag">{{ place }}</p>
      <!-- Durée et prix sur une ligne : « 2 h · 7 km · Gratuit » -->
      <p class="card__facts t-label-tag">{{ factsText }}</p>
    </div>
  </article>
</template>

<style scoped>
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.card__image {
  width: 100%;
  height: 264px;
  object-fit: cover;
  background: #000;
}

/* Le cadre de la photo sert de repère pour placer le crédit dans son coin. */
.card__media {
  position: relative;
}

/* Crédit : en bas à droite de la photo. Fond noir plein et texte blanc,
   pour rester lisible quelle que soit la photo dessous (contraste AA). */
.card__credit {
  position: absolute;
  right: 0;
  bottom: 0;
  padding: var(--spacing-2xs) 8px;
  background: var(--color-bg-inverse);
  color: var(--color-text-inverse);
}

.card__link {
  text-decoration: none;
}

/* Étend la zone cliquable du lien à toute la carte. */
.card__link::after {
  content: "";
  position: absolute;
  inset: 0;
}

/* Titre, lieu et infos : un seul groupe, lignes rapprochées (4 px). */
.card__text {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2xs);
}

.card__place {
  color: var(--color-text-meta);
}
</style>
