<!--
  Résultats (« Organiser mon séjour ») — maquette Figma « Parcours — 09b », vue liste.
  - Les lignes d'activité sont le composant ActivityListRow (aussi utilisé sur la page activité).
  - .hotel-row → HotelRow (une ligne de la section « Où dormir ») : écrit ici pour l'instant,
    avec son HTML et son CSS regroupés, pour pouvoir le sortir en composant plus tard.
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
    <SiteHeader :inverse="false" class="resultats__header" />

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
            <p class="view-bar__note t-caption">Liste sans image</p>
          </div>

          <h2 class="visually-hidden">Liste des activités</h2>

          <ul>
            <ActivityListRow v-for="activity in resultActivities" :key="activity.slug" v-bind="activity" />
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
