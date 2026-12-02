<!--
  Résultats (« Revoir mes résultats » dans le menu) — maquette Figma « Parcours — 09b », vue liste.
  Pour l'instant toute la page est écrite ici. Elle est découpée en blocs qui portent
  le nom des composants Figma, pour pouvoir les sortir plus tard dans app/components/ :
  - .activity-row → ActivityListRow (une ligne de la liste d'activités)
  - .hotel-row    → HotelRow (une ligne de la section « Où dormir »)
  Chaque bloc a son HTML et son CSS regroupés : il suffira de les couper-coller.
-->
<script setup>
import { resultActivities, resultHotels } from '~/data/resultats'

useHead({
  title: 'Mes résultats — Suisse Tourisme'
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

/*
  « Mon séjour » : un panier d'activités.
  On garde seulement les identifiants (slug) des activités ajoutées, dans le
  navigateur (localStorage), comme les réponses du questionnaire : rien n'est
  envoyé à un serveur. La future page d'une activité pourra lire et modifier
  la même liste, avec la même clé « sejourActivities ».
*/
const selectedSlugs = ref([])

onMounted(() => {
  const savedSlugs = localStorage.getItem('sejourActivities')

  if (savedSlugs !== null) {
    selectedSlugs.value = JSON.parse(savedSlugs)
  }
})

// À chaque case cochée ou décochée, on enregistre la nouvelle liste.
watch(selectedSlugs, (newSlugs) => {
  localStorage.setItem('sejourActivities', JSON.stringify(newSlugs))
}, { deep: true })

// Les activités ajoutées, dans l'ordre de la liste (et pas dans l'ordre des clics).
const selectedActivities = computed(() => {
  const activities = []

  for (const activity of resultActivities) {
    if (selectedSlugs.value.includes(activity.slug)) {
      activities.push(activity)
    }
  }
  return activities
})

const selectionText = computed(() => {
  const count = selectedActivities.value.length

  if (count === 0) {
    return 'Ajoutez des activités pour composer votre séjour'
  }
  if (count === 1) {
    return '1 activité dans mon séjour'
  }
  return `${count} activités dans mon séjour`
})

// Imprimer ouvre la fenêtre du navigateur, où l'on peut aussi choisir « Enregistrer en PDF ».
// Pas de librairie PDF à charger : la mise en page imprimée est faite en CSS (@media print, plus bas).
function printSejour() {
  window.print()
}

/*
  Lien « M'envoyer par mail » : un lien mailto: qui ouvre le logiciel de mail
  de la personne, avec l'objet et le texte déjà remplis.
  Pas de serveur ni de formulaire : on ne collecte aucune adresse e-mail.
*/
const mailtoHref = computed(() => {
  const lines = []
  lines.push('Mon séjour en Suisse')
  lines.push('')
  lines.push('Activités :')

  for (const activity of selectedActivities.value) {
    const facts = activity.facts.join(' · ')
    lines.push(`- ${activity.title} (${activity.place}) : ${facts}`)
  }

  if (showHotels.value) {
    lines.push('')
    lines.push('Où dormir :')

    for (const hotel of resultHotels) {
      const facts = hotel.facts.join(' · ')
      lines.push(`- ${hotel.name} (${hotel.place}) : ${facts}`)
    }
  }

  // Les retours à la ligne d'un mailto: s'écrivent \r\n (norme des liens mailto).
  const subject = encodeURIComponent('Mon séjour en Suisse')
  const body = encodeURIComponent(lines.join('\r\n'))
  return `mailto:?subject=${subject}&body=${body}`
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
            <!-- À l'impression, le titre devient « Mon séjour en Suisse » (voir @media print). -->
            <h1 id="resultats-title" class="t-h2">
              <span class="resultats__title-screen">12 activités<br>pour votre week-end</span>
              <span class="resultats__title-print">Mon séjour en Suisse</span>
            </h1>
            <NuxtLink :to="{ path: '/', query: { questionnaire: null } }" class="results-head__edit button button--secondary t-label-button">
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
          </div>

          <h2 class="visually-hidden">Liste des activités</h2>

          <!-- ActivityListRow : une ligne par activité -->
          <ul class="activity-list">
            <li v-for="activity in resultActivities" :key="activity.slug" class="activity-row">
              <div class="activity-row__main">
                <ActivityIcon :name="activity.icon" class="activity-row__icon" />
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

              <!--
                Bouton « Ajouter » : une vraie case à cocher HTML, cachée visuellement
                mais toujours utilisable au clavier et lue par les lecteurs d'écran
                (« Ajouter … à mon séjour, case cochée »). Les textes « + Ajouter » et
                « ✓ Ajoutée » ne sont que visuels : l'état est donné par la case.
              -->
              <label class="activity-row__toggle button button--secondary t-label-button">
                <input
                  v-model="selectedSlugs"
                  type="checkbox"
                  :value="activity.slug"
                  class="activity-row__checkbox visually-hidden"
                >
                <span class="activity-row__toggle-off" aria-hidden="true">+ Ajouter</span>
                <span class="activity-row__toggle-on" aria-hidden="true">✓ Ajoutée</span>
                <span class="visually-hidden">Ajouter {{ activity.title }} à mon séjour</span>
              </label>
            </li>
          </ul>

          <TextLink to="/activites" class="resultats__all">Voir tout</TextLink>

          <!--
            Barre « Mon séjour » : reste collée en bas de l'écran tant qu'on est dans la liste
            (position: sticky, en CSS, sans JavaScript de défilement).
          -->
          <div class="export-bar">
            <!-- aria-live : le nouveau nombre est lu par les lecteurs d'écran à chaque ajout. -->
            <p class="export-bar__count t-label-tag" aria-live="polite">{{ selectionText }}</p>
            <div v-if="selectedActivities.length > 0" class="export-bar__actions">
              <button type="button" class="button button--primary t-label-button" @click="printSejour">
                Imprimer ou PDF
              </button>
              <a :href="mailtoHref" class="button button--secondary t-label-button">M’envoyer par mail</a>
            </div>
          </div>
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

    <SiteFooter class="resultats__footer" />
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
.view-bar__off {
  color: var(--color-text-meta);
}

/* --- ActivityListRow --- */
.activity-row {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px 150px 48px 120px;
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

/* Survol ou clavier : l'icône passe en rouge (comme dans la maquette).
   Son trait suit la couleur du texte (currentColor) : changer `color` suffit. */
.activity-row__icon {
  transition: color 0.15s;
}

.activity-row:hover .activity-row__icon,
.activity-row:focus-within .activity-row__icon {
  color: var(--color-red-swiss);
}

/*
  Bouton « Ajouter » : classes .button de main.css (secondaire, puis rempli une fois ajoutée).
  Il passe au-dessus du lien de la ligne (qui couvre toute la ligne).
*/
.activity-row__toggle {
  position: relative;
  z-index: 1;
}

/* Ajoutée : rempli en noir, comme un bouton principal. */
.activity-row__toggle:has(.activity-row__checkbox:checked) {
  border-color: var(--color-bg-inverse);
  background: var(--color-bg-inverse);
  color: var(--color-text-inverse);
}

.activity-row__toggle-on {
  display: none;
}

.activity-row__toggle:has(.activity-row__checkbox:checked) .activity-row__toggle-on {
  display: inline;
}

.activity-row__toggle:has(.activity-row__checkbox:checked) .activity-row__toggle-off {
  display: none;
}

/* La case est cachée visuellement : le contour de focus est mis sur le bouton entier. */
.activity-row__toggle:has(.activity-row__checkbox:focus-visible) {
  outline: 2px solid var(--color-red-swiss);
  outline-offset: 3px;
}

/* --- Barre « Mon séjour » --- */
.export-bar {
  position: sticky;
  bottom: 0;
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-md);
  margin-top: var(--spacing-lg);
  padding: var(--spacing-md) 0;
  border-top: 1px solid var(--color-text-primary);
  background: var(--color-bg-surface);
}

.export-bar__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-md);
}

/* Titre imprimé : caché à l'écran. */
.resultats__title-print {
  display: none;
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

  .activity-row__toggle {
    grid-column: 1 / -1;
    justify-self: start;
    margin-top: var(--spacing-md);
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

/*
  Impression et PDF : une feuille simple, en noir sur blanc (moins d'encre).
  On garde seulement le séjour : le titre, les activités ajoutées et les hôtels.
*/
@media print {
  .resultats__header,
  .resultats__footer,
  .results-head__edit,
  .view-bar,
  .resultats__all,
  .export-bar,
  .activity-row__more,
  .activity-row__toggle {
    display: none;
  }

  .resultats__title-screen {
    display: none;
  }

  .resultats__title-print {
    display: inline;
  }

  /* Seulement les activités ajoutées… */
  .activity-row:not(:has(.activity-row__checkbox:checked)) {
    display: none;
  }

  /* … mais si aucune n'est ajoutée, on imprime toute la liste plutôt qu'une page vide. */
  .activity-list:not(:has(.activity-row__checkbox:checked)) .activity-row {
    display: grid;
  }

  .activity-row {
    grid-template-columns: minmax(0, 1fr) 200px 150px;
  }

  /* Une activité ou un hôtel n'est jamais coupé entre deux pages. */
  .activity-row,
  .hotel-row {
    break-inside: avoid;
  }

  .section--muted {
    background: none;
  }

  /* Sur papier, on ne peut pas cliquer : on écrit l'adresse du site de l'hôtel,
     et on cache le lien s'il n'a pas encore de vraie adresse (données fictives). */
  .hotel-row__link[href^="http"]::after {
    content: " (" attr(href) ")";
  }

  .hotel-row__link:not([href^="http"]) {
    display: none;
  }
}
</style>
