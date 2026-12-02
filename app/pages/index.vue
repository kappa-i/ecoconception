<!-- Accueil — maquette Figma « Accueil — complète ». -->
<script setup>
import { activities, cantons, envies, events, keyFigures } from '~/data/home'

// --- Explorer la Suisse : la carte et la liste des cantons ---
// Le canton survolé sur la carte (null quand la souris en sort).
const hoveredCanton = ref(null)
// Le canton choisi dans la liste ('' = aucun). Il reste allumé sur la carte.
const selectedCanton = ref('')

// On montre le canton survolé ; sinon, celui choisi dans la liste.
const cantonInfo = computed(() => {
  if (hoveredCanton.value !== null) {
    return cantons[hoveredCanton.value]
  }
  if (selectedCanton.value !== '') {
    return cantons[selectedCanton.value]
  }
  return null
})

// Les 26 cantons par ordre alphabétique, pour la liste déroulante.
// localeCompare('fr') : trie correctement les accents (« Bâle » avant « Berne »).
const sortedCantons = computed(() => {
  const list = []
  for (const code in cantons) {
    list.push({ code: code, name: cantons[code].name })
  }
  list.sort((first, second) => first.name.localeCompare(second.name, 'fr'))
  return list
})

// « Organiser mon séjour ici » : ouvre le questionnaire avec le canton déjà choisi,
// exactement comme un clic sur la carte.
function openQuestionnaireForCanton () {
  navigateTo({ path: '/', query: { questionnaire: null, canton: selectedCanton.value } })
}

// Le questionnaire s'ouvre quand l'URL contient ?questionnaire
// (bouton du hero, liens « Par envie »…). Le bouton Retour du navigateur le referme.
const route = useRoute()

const isQuestionnaireOpen = computed(() => {
  return route.query.questionnaire !== undefined
})

// --- Agenda : filtre par canton ---
// Une liste déroulante native (<select>) : accessible au clavier sans rien coder.
// '' = tous les cantons.
const eventCanton = ref('')

// Les cantons proposés dans le filtre : seulement ceux qui ont une manifestation,
// pour ne jamais tomber sur une liste vide.
const eventCantonCodes = computed(() => {
  const codes = []
  for (const event of events) {
    if (!codes.includes(event.canton)) {
      codes.push(event.canton)
    }
  }
  return codes
})

const filteredEvents = computed(() => {
  if (eventCanton.value === '') {
    return events
  }

  const result = []
  for (const event of events) {
    if (event.canton === eventCanton.value) {
      result.push(event)
    }
  }
  return result
})

function closeQuestionnaire () {
  // On enlève les paramètres du questionnaire de l'URL, sans recharger la page.
  navigateTo({ path: '/', query: {} }, { replace: true })
}
</script>

<template>
  <div>
    <HomeHero />

    <!-- ClientOnly : le pop-up n'existe que dans le navigateur (il a besoin de JavaScript). -->
    <ClientOnly>
      <QuestionnaireModal v-if="isQuestionnaireOpen" @close="closeQuestionnaire" />
    </ClientOnly>

    <main>
      <!-- Par envie : fond blanc -->
      <section class="section section--envie" aria-labelledby="envie-title">
        <div class="section__inner">
          <!-- Trois points « ... » et non le caractère « … » : dans la police Venus+ Carrare,
               « … » est dessiné comme un seul point. -->
          <SectionHeading id="envie-title" kicker="Par envie" title="Vous avez envie de...">
            <p class="envie-help t-body-small">
              Choisissez une envie, on vous pose<br>les autres questions ensuite.
            </p>
          </SectionHeading>
          <ul class="envie-grid">
            <li v-for="envie in envies" :key="envie.slug">
              <EnvieLink v-bind="envie" />
            </li>
          </ul>
        </div>
      </section>

      <!-- Idées : fond muted -->
      <section class="section section--muted" aria-labelledby="idees-title">
        <div class="section__inner">
          <SectionHeading id="idees-title" kicker="Idées près de chez vous" title="Ce week-end, près de chez vous">
            <template #title>Ce week-end,<br>près de chez vous</template>
            <TextLink to="/activites">Toutes les activités</TextLink>
          </SectionHeading>
          <div class="cards">
            <ActivityCard v-for="activity in activities" :key="activity.slug" v-bind="activity" />
          </div>
        </div>
      </section>

      <!-- Explorer : fond blanc -->
      <section class="section section--explorer" aria-labelledby="explorer-title">
        <div class="section__inner">
          <!-- Pas de lien « Toutes les régions » : la carte donne déjà accès à chaque canton. -->
          <SectionHeading id="explorer-title" kicker="Par région" title="Explorer la Suisse" />
          <div class="map-row">
            <div class="map-row__side">
              <p class="map-row__help">
                Survolez un canton pour voir son nom, cliquez pour y organiser votre séjour.
                Ou choisissez-le dans la liste.
              </p>

              <!--
                Liste des cantons : surtout utile sur téléphone, où les petits cantons
                (Zoug, Bâle-Ville, Appenzell…) sont trop petits pour le doigt.
                C'est un vrai formulaire : sans JavaScript, il ouvre quand même
                le questionnaire (/?questionnaire=&canton=VD).
              -->
              <form class="canton-pick" action="/" method="get" @submit.prevent="openQuestionnaireForCanton">
                <input type="hidden" name="questionnaire" value="">
                <label for="canton-select" class="canton-pick__label t-caption">Choisir un canton</label>
                <div class="canton-pick__field">
                  <select id="canton-select" v-model="selectedCanton" name="canton" class="canton-pick__select" required>
                    <option value="" disabled>Les 26 cantons</option>
                    <option v-for="item in sortedCantons" :key="item.code" :value="item.code">
                      {{ item.name }}
                    </option>
                  </select>
                  <!-- Petite flèche : montre que c'est une liste déroulante. -->
                  <svg class="canton-pick__arrow" width="12" height="8" viewBox="0 0 12 8" aria-hidden="true">
                    <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" stroke-width="1.5" />
                  </svg>
                </div>
                <button type="submit" class="button button--secondary t-label-button" :disabled="selectedCanton === ''">
                  Organiser mon séjour ici
                </button>
              </form>
              <div class="canton-info" aria-live="polite">
                <template v-if="cantonInfo">
                  <!-- Nom en style H3 : plus petit que le titre de section (H2), on voit la hiérarchie.
                       Puis la phrase, puis le nombre d'activités, comme une note en bas du bloc. -->
                  <p class="t-h3">{{ cantonInfo.name }}</p>
                  <p class="canton-info__description">{{ cantonInfo.description }}</p>
                  <p class="canton-info__count t-body-small">{{ cantonInfo.count }} activités</p>
                </template>
              </div>
            </div>
            <CantonMap
              class="map-row__map"
              :cantons="cantons"
              :selected="selectedCanton"
              @highlight="hoveredCanton = $event"
            />
          </div>
        </div>
      </section>

      <!-- Agenda : fond inverse -->
      <section class="section section--inverse" aria-labelledby="agenda-title">
        <div class="section__inner">
          <SectionHeading id="agenda-title" kicker="Agenda" title="Prochaines manifestations">
            <!--
              Filtre par canton : un <select> natif habillé en bouton secondaire.
              Le vrai <label> est caché visuellement mais lu par les lecteurs d'écran.
            -->
            <div class="canton-filter button button--secondary t-label-button">
              <svg class="canton-filter__icon" width="18" height="12" viewBox="0 0 18 12" aria-hidden="true">
                <path d="M7 12H11V10H7V12ZM0 0V2H18V0H0ZM3 7H15V5H3V7Z" fill="currentColor" />
              </svg>
              <label for="event-canton" class="visually-hidden">Filtrer les manifestations par canton</label>
              <select id="event-canton" v-model="eventCanton" class="canton-filter__select">
                <option value="">Tous les cantons</option>
                <option v-for="code in eventCantonCodes" :key="code" :value="code">
                  {{ cantons[code].name }}
                </option>
              </select>
            </div>
          </SectionHeading>
          <!-- aria-live : le lecteur d'écran annonce la nouvelle liste après un filtre. -->
          <ul class="events" aria-live="polite">
            <InfoRow v-for="event in filteredEvents" :key="event.date" as="li">
              <template #label>
                <time :datetime="event.date">{{ event.label }}</time>
              </template>
              <!-- Deux colonnes : la manifestation, puis le lieu (ville · canton). -->
              <span class="event">
                <span class="event__title">{{ event.title }}</span>
                <span class="event__place">{{ event.city }} · {{ cantons[event.canton].name }}</span>
              </span>
            </InfoRow>
          </ul>
        </div>
      </section>

      <!-- Voyager léger : fond blanc. Six chiffres en grand, du texte seul : aucune image. -->
      <section class="section section--figures" aria-labelledby="figures-title">
        <div class="section__inner">
          <SectionHeading id="figures-title" kicker="Notre approche" title="Voyager léger">
            <p class="figures-help t-body-small">
              Des chiffres pour choisir le train.<br>Sources : CFF, OFS, ARE, HTTP Archive.
            </p>
          </SectionHeading>
          <!-- KeyFigure : un chiffre en grand, sa légende dessous, un filet au-dessus. -->
          <ul class="figures">
            <li v-for="figure in keyFigures" :key="figure.value" class="key-figure">
              <p class="t-h2">{{ figure.value }}</p>
              <p class="key-figure__text t-body-small">{{ figure.text }}</p>
            </li>
          </ul>
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
</template>

<style scoped>
.section__inner > :first-child {
  margin-bottom: 40px;
}

/* Par envie */
.envie-help {
  color: var(--color-text-meta);
  text-align: right;
}

.envie-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 40px var(--spacing-lg);
}

.section--envie .section__inner > :first-child {
  margin-bottom: var(--spacing-2xl);
}

/* Idées */
.cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--spacing-lg);
}

/*
  Survol d'une carte : les autres passent en gris et s'estompent, pour mettre en avant
  celle qu'on regarde. Uniquement en CSS (:has), sans JavaScript.
  (hover: hover) : seulement avec une souris, pour qu'un tap sur mobile ne laisse pas
  les cartes grisées. Au clavier, même effet quand une carte a le focus.
*/
.cards .card {
  transition: filter 0.2s, opacity 0.2s;
}

@media (hover: hover) {
  .cards:has(.card:hover) .card:not(:hover) {
    filter: grayscale(1);
    opacity: 0.5;
  }
}

.cards:has(.card:focus-within) .card:not(:focus-within) {
  filter: grayscale(1);
  opacity: 0.5;
}

/* Si la personne a demandé moins d'animations, le changement est immédiat. */
@media (prefers-reduced-motion: reduce) {
  .cards .card {
    transition: none;
  }
}

/* Explorer : l'aide (« Survolez un canton… ») explique le titre, elle reste donc
   près de lui (16 px). Le bloc du canton est une autre information : plus bas. */
.section--explorer .section__inner > :first-child {
  margin-bottom: var(--spacing-md);
}

.map-row {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-2xl);
}

.map-row__side {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3xl);
  flex: 0 0 336px;
}

.map-row__help {
  color: var(--color-text-meta);
}

/* Liste des cantons : champ souligné, comme « D'où partez-vous ? » dans le hero. */
.canton-pick {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-md);
}

.canton-pick__label {
  margin-bottom: calc(-1 * var(--spacing-md) + var(--spacing-2xs));
  color: var(--color-text-meta);
}

.canton-pick__field {
  position: relative;
  width: 100%;
}

.canton-pick__select {
  appearance: none;
  width: 100%;
  padding: var(--spacing-2xs) var(--spacing-lg) var(--spacing-2xs) 0;
  border: 0;
  border-bottom: 1px solid var(--color-text-primary);
  border-radius: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

.canton-pick__select:focus-visible {
  outline: 2px solid var(--color-red-swiss);
  outline-offset: 3px;
}

/* pointer-events: none : un clic sur la flèche ouvre quand même la liste. */
.canton-pick__arrow {
  position: absolute;
  top: 50%;
  right: 0;
  transform: translateY(-50%);
  pointer-events: none;
}

.canton-info {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.canton-info__count {
  color: var(--color-text-meta);
}

/* Petit texte de présentation du canton : une phrase, en texte courant. */
.canton-info__description {
  max-width: 32ch;
}

.map-row__map {
  flex: 1;
  min-width: 0;
  max-width: 720px;
}

/* Voyager léger : même grille que « Par envie » (3 colonnes, puis 2, puis 1). */
.section--figures .section__inner > :first-child {
  margin-bottom: var(--spacing-2xl);
}

.figures-help {
  color: var(--color-text-meta);
  text-align: right;
}

.figures {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 40px var(--spacing-lg);
}

/* KeyFigure */
.key-figure {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2xs);
  padding-top: var(--spacing-md);
  border-top: 1px solid var(--color-border-rule);
}

.key-figure__text {
  color: var(--color-text-meta);
}

@media (max-width: 900px) {
  .envie-grid,
  .figures,
  .cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .map-row {
    flex-direction: column;
  }

  .map-row__side {
    flex-basis: auto;
  }

  .map-row__map {
    width: 100%;
  }
}

@media (max-width: 600px) {
  .envie-grid,
  .figures,
  .cards {
    grid-template-columns: minmax(0, 1fr);
  }

  .envie-help,
  .figures-help {
    text-align: left;
  }
}

/*
  Agenda : filtre par canton, en forme de bouton secondaire (classes .button de main.css).
  Le <select> couvre toute la pilule (c'est lui qui porte la marge intérieure) :
  un clic n'importe où sur le bouton, icône comprise, ouvre la liste.
*/
.canton-filter {
  position: relative;
  padding: 0;
}

/* L'icône est posée par-dessus, à gauche ; pointer-events: none laisse passer le clic au <select>. */
.canton-filter__icon {
  position: absolute;
  top: 50%;
  left: 20px;
  transform: translateY(-50%);
  pointer-events: none;
}

/* Le <select> perd son apparence système et prend celle du bouton.
   Marge à gauche : 20 px de bord + 18 px d'icône + 16 px d'espace = 54 px. */
.canton-filter__select {
  appearance: none;
  padding: var(--button-padding);
  padding-left: 54px;
  border: 0;
  border-radius: var(--button-radius);
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

/* Les options s'affichent dans la liste du système : texte noir sur fond blanc. */
.canton-filter__select option {
  color: var(--color-text-primary);
}

/* Le focus clavier est sur le <select> : on le montre sur toute la pilule. */
.canton-filter__select:focus {
  outline: none;
}

.canton-filter:has(select:focus-visible) {
  outline: 2px solid var(--color-red-swiss);
  outline-offset: 3px;
}

/* Agenda : deux colonnes, la manifestation puis le lieu */
.event {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 280px;
  gap: var(--spacing-lg);
}

.event__place {
  color: var(--ctx-meta);
}

@media (max-width: 600px) {
  .event {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-2xs);
  }
}
</style>
