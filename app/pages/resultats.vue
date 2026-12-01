<!--
  Résultats (« Organiser mon séjour ») — maquette Figma « Parcours — 09b », vue liste.
  Pour l'instant toute la page est écrite ici. Elle est découpée en blocs qui portent
  le nom des composants Figma, pour pouvoir les sortir plus tard dans app/components/ :
  - .activity-row → ActivityListRow (une ligne de la liste d'activités)
  - .hotel-row    → HotelRow (une ligne de la section « Où dormir »)
  Chaque bloc a son HTML et son CSS regroupés : il suffira de les couper-coller.
-->
<script setup>
import { resultActivities, resultHotels } from '~/data/resultats'

useHead({
  title: 'Organiser mon séjour — Suisse Tourisme'
})

// Les réponses du questionnaire (vide tant qu'on ne les a pas lues).
const answers = ref(null)

// Lecture dans le navigateur uniquement (pas de localStorage pendant `npm run generate`).
onMounted(() => {
  const savedAnswers = localStorage.getItem('questionnaireAnswers')

  if (savedAnswers !== null) {
    answers.value = JSON.parse(savedAnswers)
  }
})

// La section « Où dormir » n'existe dans la page que si on a répondu « Oui » à l'hébergement.
// Sinon, aucun hôtel n'est ajouté à la page (voir CONCEPT.md).
const showHotels = computed(() => {
  if (answers.value === null) {
    return false
  }
  return answers.value.hebergement === 'oui'
})
</script>

<template>
  <div class="resultats">
    <SiteHeader :inverse="false" :show-cta="false" class="resultats__header" />

    <main>
      <section class="section" aria-labelledby="resultats-title">
        <div class="section__inner">
          <!-- En-tête : nombre d'activités + retour au questionnaire -->
          <div class="results-head">
            <h1 id="resultats-title" class="t-h2">12 activités<br>pour votre week-end</h1>
            <NuxtLink :to="{ path: '/', query: { questionnaire: null } }" class="results-head__edit t-label-button">
              Modifier mes choix
            </NuxtLink>
          </div>

          <!-- Choix de la vue. Seule la liste existe : « Carte » et « Programme » ne sont pas encore des liens. -->
          <div class="view-bar">
            <p class="view-bar__views t-label-tag">
              <span class="view-bar__label t-caption">Afficher</span>
              <span aria-current="true">Liste</span>
              <span class="view-bar__off">Carte</span>
              <span class="view-bar__off">Programme</span>
            </p>
            <p class="view-bar__note t-caption">Aucune image au chargement, vignette au survol</p>
          </div>

          <h2 class="visually-hidden">Liste des activités</h2>

          <!-- ActivityListRow : une ligne par activité -->
          <ul class="activity-list">
            <li v-for="activity in resultActivities" :key="activity.slug" class="activity-row">
              <div class="activity-row__main">
                <!--
                  Vignette : cachée (display: none) et loading="lazy", donc le navigateur
                  ne la télécharge pas au chargement de la page. Elle n'est téléchargée
                  que si on survole la ligne (ou si on y arrive au clavier).
                -->
                <NuxtImg
                  v-if="activity.image"
                  class="activity-row__thumb"
                  :src="activity.image"
                  width="120"
                  height="80"
                  sizes="390:120px"
                  format="webp"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <h3 class="activity-row__title t-h3">
                  <NuxtLink :to="`/activites/${activity.slug}`" class="activity-row__link">{{ activity.title }}</NuxtLink>
                </h3>
              </div>
              <p class="activity-row__place t-body-small">{{ activity.place }}</p>
              <p class="activity-row__facts t-caption">
                <span v-for="fact in activity.facts" :key="fact">{{ fact }}</span>
              </p>
              <!-- « Voir » est décoratif : le vrai lien est le titre, qui couvre toute la ligne. -->
              <span class="activity-row__more t-label-button" aria-hidden="true">Voir</span>
            </li>
          </ul>

          <TextLink to="/activites" class="resultats__all">Voir tout</TextLink>
        </div>
      </section>

      <!-- Où dormir : seulement si on a demandé un hébergement -->
      <section v-if="showHotels" class="section section--muted" aria-labelledby="hotels-title">
        <div class="section__inner">
          <h2 id="hotels-title" class="hotels-title t-h3">Où dormir, près de ces activités</h2>

          <!-- HotelRow : une ligne par hôtel, sans photo ni widget de réservation -->
          <ul>
            <li v-for="hotel in resultHotels" :key="hotel.name" class="hotel-row">
              <div class="hotel-row__main">
                <h3 class="t-h4">{{ hotel.name }}</h3>
                <p class="hotel-row__place t-caption">{{ hotel.place }}</p>
              </div>
              <p class="hotel-row__facts t-caption">
                <span v-for="fact in hotel.facts" :key="fact">{{ fact }}</span>
              </p>
              <a :href="hotel.url" class="hotel-row__link t-label-button">
                Site de l’hôtel<span class="visually-hidden"> {{ hotel.name }}</span>
              </a>
            </li>
          </ul>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
</template>

<style scoped>
.resultats__header {
  border-bottom: 1px solid var(--color-border-rule);
}

.resultats__all {
  margin-top: var(--spacing-md);
}

/* --- En-tête de la page --- */
.results-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--spacing-lg);
}

/* Button / Secondary : contour noir, angles droits. */
.results-head__edit {
  padding: var(--spacing-md) var(--spacing-lg);
  border: 1px solid var(--color-text-primary);
  text-decoration: none;
}

.results-head__edit:hover {
  background: var(--color-bg-inverse);
  color: var(--color-text-inverse);
}

/* --- Choix de la vue --- */
.view-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--spacing-md);
  margin-top: 40px;
  margin-bottom: var(--spacing-lg);
}

.view-bar__views {
  display: flex;
  align-items: baseline;
  gap: var(--spacing-md);
}

.view-bar__label,
.view-bar__off,
.view-bar__note {
  color: var(--color-text-meta);
}

/* --- ActivityListRow --- */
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

.activity-row__thumb {
  display: none;
  flex: none;
  width: 120px;
  height: 80px;
  object-fit: cover;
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

/* Survol ou clavier : la vignette apparaît, les deux filets de la ligne passent en noir
   (le filet du bas est le filet du haut de la ligne suivante). */
.activity-row:hover .activity-row__thumb,
.activity-row:focus-within .activity-row__thumb {
  display: block;
}

.activity-row:hover,
.activity-row:focus-within,
.activity-row:hover + .activity-row,
.activity-row:focus-within + .activity-row {
  border-top-color: var(--color-text-primary);
}

.activity-row:hover .activity-row__more {
  text-decoration: underline;
}

/* --- Où dormir / HotelRow --- */
.hotels-title {
  margin-bottom: var(--spacing-lg);
}

.hotel-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px 130px;
  align-items: start;
  gap: var(--spacing-lg);
  padding-block: var(--spacing-md);
  border-top: 1px solid var(--color-border-rule);
}

.hotel-row__main {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2xs);
}

.hotel-row__place {
  color: var(--color-text-meta);
}

.hotel-row__facts span {
  display: block;
}

.hotel-row__link {
  text-align: right;
  text-decoration: none;
}

.hotel-row__link:hover {
  text-decoration: underline;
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

  .hotel-row {
    grid-template-columns: minmax(0, 1fr) auto;
  }

  .hotel-row__main {
    grid-column: 1 / -1;
  }

  .hotel-row__link {
    text-align: left;
  }
}
</style>
