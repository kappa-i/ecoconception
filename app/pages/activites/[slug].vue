<!--
  Page activité — maquette Figma « Parcours — 10 ».
  Un seul fichier pour toutes les activités : [slug] est remplacé par le nom dans l'adresse
  (/activites/glacier-morteratsch), et on va chercher le contenu dans app/data/activites.js.

  La page est découpée en blocs qui portent le nom des composants Figma, pour pouvoir
  les sortir plus tard dans app/components/ s'ils servent ailleurs :
  - .activity-hero → ActivityHero (photo, fil d'Ariane, titre géant, faits clés)
  - .train-access  → TrainAccess (durée en train, itinéraire, CO₂)
  - .season-bar    → SeasonBar (les 12 mois)
  - .timeline-row  → TimelineRow (une étape de la journée type)
  InfoRow et ActivityListRow sont déjà des composants.
-->
<script setup>
import { activityDetails } from '~/data/activites'
import { cantons } from '~/data/home'

// --- Quelle activité afficher ? ---
// route.params.slug = ce qui remplace [slug] dans l'adresse.
const route = useRoute()
const activity = activityDetails[route.params.slug]

// Adresse inconnue (/activites/nimporte-quoi) : vraie page 404.
if (activity === undefined) {
  throw createError({ statusCode: 404, statusMessage: 'Activité introuvable', fatal: true })
}

const cantonName = cantons[activity.canton].name

useHead({
  title: `${activity.title} — Suisse Tourisme`,
  meta: [
    { name: 'description', content: activity.intro }
  ]
})

// --- Lieu de départ : celui du questionnaire ---
// Dans le HTML généré, on met le lieu par défaut des données. Une fois la page ouverte,
// on le remplace par le lieu de départ donné dans le questionnaire, s'il y en a un.
// (localStorage n'existe que dans le navigateur, d'où onMounted.)
const departure = ref(activity.train.defaultFrom)

onMounted(() => {
  const savedAnswers = localStorage.getItem('questionnaireAnswers')

  if (savedAnswers === null) {
    return
  }

  const answers = JSON.parse(savedAnswers)

  if (answers.depart) {
    departure.value = answers.depart
  }
})

// Lien vers l'horaire CFF, déjà rempli avec le départ et la gare d'arrivée.
// encodeURIComponent : rend le texte utilisable dans une adresse (espaces, accents…).
const timetableUrl = computed(() => {
  const from = encodeURIComponent(departure.value)
  const to = encodeURIComponent(activity.train.station)
  return `https://www.sbb.ch/fr?von=${from}&nach=${to}`
})

// --- Saison : les 12 mois ---
const months = [
  { number: 1, letter: 'J' },
  { number: 2, letter: 'F' },
  { number: 3, letter: 'M' },
  { number: 4, letter: 'A' },
  { number: 5, letter: 'M' },
  { number: 6, letter: 'J' },
  { number: 7, letter: 'J' },
  { number: 8, letter: 'A' },
  { number: 9, letter: 'S' },
  { number: 10, letter: 'O' },
  { number: 11, letter: 'N' },
  { number: 12, letter: 'D' }
]

function isOpenMonth (monthNumber) {
  return activity.season.openMonths.includes(monthNumber)
}
</script>

<template>
  <div>
    <!-- ActivityHero : la seule photo de la page -->
    <section class="activity-hero">
      <!--
        Seule image visible à l'ouverture : préchargée, pas de lazy-loading.
        Le fichier source fait 1198 px de large : pas de taille au-dessus de 1024 px.
        densities="x1" : pas de version double pour les écrans haute densité.
      -->
      <NuxtImg
        class="activity-hero__photo"
        :src="activity.image.src"
        :width="activity.image.width"
        :height="activity.image.height"
        sizes="sm:100vw md:100vw lg:100vw"
        densities="x1"
        format="webp"
        alt=""
        preload
        fetchpriority="high"
      />
      <div class="activity-hero__scrim" aria-hidden="true" />

      <div class="activity-hero__top">
        <SiteHeader />

        <nav class="breadcrumb t-caption" aria-label="Fil d’Ariane">
          <ol>
            <li><NuxtLink to="/">Accueil</NuxtLink></li>
            <li>{{ cantonName }}</li>
            <li>{{ activity.region }}</li>
          </ol>
        </nav>
      </div>

      <div class="activity-hero__bottom">
        <h1 class="activity-hero__title">{{ activity.title }}</h1>
        <ul class="activity-hero__facts t-caption">
          <li v-for="fact in activity.keyFacts" :key="fact">{{ fact }}</li>
        </ul>
      </div>
    </section>

    <main>
      <!-- Présentation : fond blanc -->
      <section class="section">
        <div class="section__inner overview">
          <div class="overview__main">
            <p class="t-body-large">{{ activity.intro }}</p>

            <div>
              <h2 class="block-title t-h4">Infos pratiques</h2>
              <ul>
                <InfoRow v-for="info in activity.practical" :key="info.label" as="li">
                  <template #label>{{ info.label }}</template>
                  {{ info.value }}
                </InfoRow>
              </ul>
            </div>

            <!-- SeasonBar -->
            <div>
              <div class="block-head">
                <h2 class="t-h4">Saison</h2>
                <p class="block-head__note t-caption">{{ activity.season.label }}</p>
              </div>
              <!-- aria-hidden : le dessin répète la phrase « Ouvert de juin à octobre ». -->
              <ol class="season-bar t-caption" aria-hidden="true">
                <li
                  v-for="month in months"
                  :key="month.number"
                  class="season-bar__month"
                  :class="{ 'season-bar__month--open': isOpenMonth(month.number) }"
                >
                  {{ month.letter }}
                </li>
              </ol>
            </div>
          </div>

          <aside class="overview__side" aria-label="Accès">
            <!-- TrainAccess -->
            <div class="train-access">
              <h2 class="train-access__label t-caption">Accès en train depuis {{ departure }}</h2>
              <p class="t-h2">{{ activity.train.duration }}</p>
              <p class="t-body-small">{{ departure }} → {{ activity.train.via }}</p>
              <p class="train-access__co2 t-caption">
                {{ activity.train.changes }}<br>
                {{ activity.train.comparison }}
              </p>
              <!-- Un lien vers l'horaire des CFF plutôt qu'un widget d'horaires intégré. -->
              <TextLink :to="timetableUrl">Voir l’horaire CFF</TextLink>
            </div>

            <!--
              Carte de situation : un fichier SVG à part, affiché avec <img> et loading="lazy".
              - Elle n'est ni dans le HTML ni dans le JavaScript de la page : le navigateur
                ne la télécharge qu'en s'en approchant, puis la garde en cache pour les autres activités.
              - Le « #GR » à la fin de l'adresse noircit le canton de l'activité
                (règle path:target écrite dans le fichier SVG).
              <img> et pas <NuxtImg> : c'est un dessin vectoriel, il n'y a rien à convertir.
            -->
            <img
              class="locator-map"
              :src="`/cantons-locator.svg#${activity.canton}`"
              width="720"
              height="509"
              :alt="`Carte de la Suisse. Canton en noir : ${cantonName}`"
              loading="lazy"
              decoding="async"
            >
          </aside>
        </div>
      </section>

      <!-- Votre journée type : fond inverse -->
      <section class="section section--inverse" aria-labelledby="day-title">
        <div class="section__inner">
          <div class="block-head">
            <h2 id="day-title" class="t-h4">Votre journée type</h2>
            <p class="block-head__note t-caption">Depuis {{ departure }}, horaires indicatifs</p>
          </div>
          <ol>
            <!-- TimelineRow -->
            <li v-for="step in activity.day" :key="step.time" class="timeline-row">
              <time class="t-h4" :datetime="step.time">{{ step.time }}</time>
              <div>
                <p class="t-label-button">
                  {{ step.title }}
                  <template v-if="step.withDeparture">{{ departure }}</template>
                </p>
                <p class="timeline-row__detail t-caption">{{ step.detail }}</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <!-- Infos utiles : fond muted -->
      <section class="section section--muted" aria-labelledby="useful-title">
        <div class="section__inner">
          <h2 id="useful-title" class="block-title t-h4">Infos utiles</h2>
          <ul>
            <InfoRow v-for="info in activity.useful" :key="info.label" as="li">
              <template #label>{{ info.label }}</template>
              <a v-if="info.url" :href="info.url">{{ info.value }}</a>
              <template v-else>{{ info.value }}</template>
            </InfoRow>
          </ul>
        </div>
      </section>

      <!-- À combiner avec : fond blanc -->
      <section class="section" aria-labelledby="nearby-title">
        <div class="section__inner">
          <h2 id="nearby-title" class="block-title t-h3">À combiner avec</h2>
          <ul>
            <ActivityListRow v-for="nearby in activity.nearby" :key="nearby.slug" v-bind="nearby" />
          </ul>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
</template>

<style scoped>
/* --- ActivityHero --- */
.activity-hero {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 600px;
  overflow: hidden;
  background: var(--color-bg-inverse); /* visible avant le chargement de la photo */
  color: var(--color-text-inverse);
}

.activity-hero__photo,
.activity-hero__scrim {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.activity-hero__photo {
  object-fit: cover;
}

/* Voile sombre en CSS (pas dans l'image) : le texte blanc reste lisible sur la photo. */
.activity-hero__scrim {
  background: linear-gradient(
    180deg,
    rgba(28, 31, 35, 0.45) 0%,
    rgba(28, 31, 35, 0.1) 35%,
    rgba(28, 31, 35, 0.7) 100%
  );
}

/* Au-dessus de la photo et du voile. */
.activity-hero__top,
.activity-hero__bottom {
  position: relative;
}

.activity-hero__bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--spacing-lg);
  padding: var(--spacing-2xl) var(--page-gutter);
}

/* Titre géant : plus grand que .t-h2, il rétrécit avec la largeur de l'écran. */
.activity-hero__title {
  max-width: 760px;
  font-family: var(--font-heading);
  font-weight: 400;
  font-size: clamp(3rem, 1.5rem + 7vw, 6.5rem);
  line-height: 0.95;
  letter-spacing: -0.04em;
  text-wrap: balance;
}

/* --- Fil d'Ariane --- */
.breadcrumb {
  padding-inline: var(--page-gutter);
}

.breadcrumb ol {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2xs) 8px;
}

/* La barre oblique entre deux niveaux. */
.breadcrumb li + li::before {
  content: "/";
  margin-right: 8px;
}

.breadcrumb a {
  text-decoration: none;
}

.breadcrumb a:hover {
  text-decoration: underline;
}

/* --- Présentation : deux colonnes --- */
.overview {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 336px;
  gap: var(--spacing-3xl);
  align-items: start;
}

.overview__main,
.overview__side {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2xl);
}

/* --- Titres de bloc --- */
.block-title {
  margin-bottom: var(--spacing-lg);
}

/* Titre à gauche, petite note grise à droite. */
.block-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--spacing-2xs) var(--spacing-md);
  margin-bottom: var(--spacing-lg);
}

.block-head__note {
  color: var(--ctx-meta);
}

/* --- SeasonBar --- */
.season-bar {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: var(--spacing-2xs);
}

.season-bar__month {
  padding-top: 8px;
  border-top: 3px solid var(--color-border-rule);
  color: var(--color-text-meta);
}

.season-bar__month--open {
  border-top-color: var(--color-text-primary);
  color: var(--color-text-primary);
}

/* --- TrainAccess --- */
.train-access {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  padding-top: var(--spacing-md);
  border-top: 1px solid var(--color-border-rule);
}

.train-access__label,
.train-access__co2 {
  color: var(--color-text-meta);
}

/* --- Carte de situation (les couleurs sont dans le fichier SVG) --- */
.locator-map {
  width: 100%;
  height: auto;
}

/* --- TimelineRow --- */
.timeline-row {
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr);
  gap: var(--spacing-lg);
  padding-block: var(--spacing-md);
  border-top: 1px solid var(--ctx-rule);
}

.timeline-row__detail {
  margin-top: var(--spacing-2xs);
  color: var(--ctx-meta);
}

/* Tablette et mobile : une seule colonne, l'accès en train passe sous les infos. */
@media (max-width: 900px) {
  .overview {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-2xl);
  }

  .locator-map {
    max-width: 460px;
  }
}

@media (max-width: 600px) {
  .activity-hero {
    min-height: 480px;
  }

  .activity-hero__bottom {
    padding-block: var(--spacing-xl);
  }

  .timeline-row {
    grid-template-columns: 72px minmax(0, 1fr);
    gap: var(--spacing-md);
  }
}
</style>
