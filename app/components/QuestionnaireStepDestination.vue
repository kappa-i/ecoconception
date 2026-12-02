<!--
  Étape 2 — Destination : un ou plusieurs cantons sur la carte, ou « Peu importe ».
  Chaque canton est une case à cocher (role="checkbox") : clic, ou Tab puis Espace / Entrée.
  Survol = gris moyen, sélectionné = noir (états du composant Questionnaire/CantonMap).
-->
<script setup>
import rawSvg from '~/assets/cantons.svg?raw'
import { cantons } from '~/data/home'

// v-model:cantons → liste des codes choisis, ex. ['GR', 'BE']
const selectedCantons = defineModel('cantons', { type: Array, default: () => [] })
// v-model:surprise → true si le canton choisi a été tiré au hasard (« Surprenez-moi »)
const surprise = defineModel('surprise', { type: Boolean, default: false })

// Le fichier SVG contient une ligne par canton : <path id="VD" d="…"/>.
// On récupère le code et le tracé de chaque canton pour dessiner la carte avec Vue.
const cantonShapes = []
const pathPattern = /<path id="([A-Z]{2})" d="([^"]+)"\/>/g
for (const match of rawSvg.matchAll(pathPattern)) {
  cantonShapes.push({ code: match[1], path: match[2] })
}

function cantonName (code) {
  return cantons[code].name
}

function isSelected (code) {
  return selectedCantons.value.includes(code)
}

// Clic sur un canton : on l'ajoute s'il n'est pas choisi, on l'enlève sinon.
function toggleCanton (code) {
  const newSelection = [...selectedCantons.value]
  const position = newSelection.indexOf(code)

  if (position === -1) {
    newSelection.push(code)
  } else {
    newSelection.splice(position, 1)
  }

  selectedCantons.value = newSelection
  surprise.value = false
}

// Les 26 cantons par ordre alphabétique, pour la liste sous la carte.
// localeCompare('fr') : trie correctement les accents (« Bâle » avant « Berne »).
const sortedShapes = [...cantonShapes]
sortedShapes.sort((first, second) => cantonName(first.code).localeCompare(cantonName(second.code), 'fr'))

// Une case de la liste cochée ou décochée : ce n'est plus un tirage au hasard.
function onListChange () {
  surprise.value = false
}

// Texte sous la carte : « Grisons, Berne, Lucerne »
const selectionText = computed(() => {
  const names = []
  for (const code of selectedCantons.value) {
    names.push(cantonName(code))
  }
  return names.join(', ')
})

/*
  « Surprenez-moi » : on tire un canton au hasard et on le sélectionne sur la carte,
  pour que la personne voie lequel a été choisi. On reste sur l'étape : elle peut
  retirer un autre canton, en ajouter d'autres à la main, ou continuer avec « Suivant ».
*/
function chooseRandomCanton () {
  // Les cantons possibles : tous, sauf celui déjà affiché
  // (sinon un 2e clic pourrait retomber sur le même et ne rien changer).
  const possibleCodes = []
  for (const shape of cantonShapes) {
    if (!isSelected(shape.code)) {
      possibleCodes.push(shape.code)
    }
  }

  const randomIndex = Math.floor(Math.random() * possibleCodes.length)
  const randomCode = possibleCodes[randomIndex]

  selectedCantons.value = [randomCode]
  surprise.value = true
}

// --- Étiquette avec le nom du canton survolé (ordinateur seulement, voir le CSS) ---
const mapWrapper = ref(null)
const hoveredCanton = ref(null)
const tooltipX = ref(0)
const tooltipY = ref(0)

function showTooltip (code) {
  hoveredCanton.value = code
}

function hideTooltip () {
  hoveredCanton.value = null
}

// L'étiquette suit la souris : position calculée par rapport au coin de la carte.
function moveTooltip (event) {
  const mapBox = mapWrapper.value.getBoundingClientRect()
  tooltipX.value = event.clientX - mapBox.left
  tooltipY.value = event.clientY - mapBox.top
}
</script>

<template>
  <div class="destination">
    <div ref="mapWrapper" class="destination__map">
      <svg
        class="destination__svg"
        width="720"
        height="509"
        viewBox="0 0 720 509"
        role="group"
        aria-label="Carte des cantons : choisissez un ou plusieurs cantons"
        @mousemove="moveTooltip"
      >
        <path
          v-for="canton in cantonShapes"
          :key="canton.code"
          class="canton"
          :class="{ 'canton--selected': isSelected(canton.code) }"
          :d="canton.path"
          role="checkbox"
          tabindex="0"
          :aria-label="cantonName(canton.code)"
          :aria-checked="isSelected(canton.code) ? 'true' : 'false'"
          @click="toggleCanton(canton.code)"
          @keydown.enter.prevent="toggleCanton(canton.code)"
          @keydown.space.prevent="toggleCanton(canton.code)"
          @mouseenter="showTooltip(canton.code)"
          @mouseleave="hideTooltip"
        />
      </svg>

      <!-- aria-hidden : les lecteurs d'écran ont déjà le nom de chaque canton (aria-label). -->
      <span
        v-if="hoveredCanton"
        class="tooltip t-caption"
        :style="{ left: tooltipX + 'px', top: tooltipY + 'px' }"
        aria-hidden="true"
      >
        {{ cantonName(hoveredCanton) }}
      </span>
    </div>

    <!--
      Liste des cantons, repliée par défaut (<details> natif : s'ouvre sans JavaScript).
      Surtout utile sur téléphone, où les petits cantons sont trop petits pour le doigt.
      Les cases sont liées à la carte (même liste selectedCantons) : cocher Zoug ici
      l'allume sur la carte, et inversement.
    -->
    <details class="canton-list">
      <summary class="canton-list__summary t-label-button">Voir la liste des cantons</summary>
      <fieldset class="canton-list__options">
        <legend class="visually-hidden">Cantons</legend>
        <label v-for="shape in sortedShapes" :key="shape.code" class="canton-list__option t-body-small">
          <input
            v-model="selectedCantons"
            type="checkbox"
            :value="shape.code"
            class="canton-list__checkbox"
            @change="onListChange"
          >
          {{ cantonName(shape.code) }}
        </label>
      </fieldset>
    </details>

    <div class="destination__selection">
      <p class="destination__chosen t-label-tag" aria-live="polite">
        <template v-if="surprise">
          {{ selectionText }}<br>
          <span class="destination__hint t-caption">Tiré au hasard</span>
        </template>
        <template v-else-if="selectedCantons.length > 0">
          {{ selectionText }}<br>
          <!-- Simple indication, pas une action : pas de « + » ni de verbe à l'infinitif,
               pour ne pas ressembler à un bouton. -->
          <span class="destination__hint t-caption">Cliquez sur la carte pour en ajouter d’autres</span>
        </template>
        <template v-else>
          Cliquez sur un ou plusieurs cantons
        </template>
      </p>
      <!-- Le nom du canton tiré est annoncé par la zone aria-live juste au-dessus. -->
      <button type="button" class="button button--secondary t-label-button" @click="chooseRandomCanton">
        <template v-if="surprise">Un autre canton au hasard</template>
        <template v-else>Peu importe, surprenez-moi</template>
      </button>
    </div>
  </div>
</template>

<style scoped>
.destination {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.destination__map {
  position: relative;
  width: 100%;
  max-width: 460px;
}

.destination__svg {
  width: 100%;
  height: auto;
}

/* Étiquette noire au-dessus de la souris. pointer-events: none : elle ne gêne pas le clic. */
.tooltip {
  position: absolute;
  padding: 4px 8px;
  background: var(--color-bg-inverse);
  color: var(--color-text-inverse);
  white-space: nowrap;
  pointer-events: none;
  transform: translate(-50%, calc(-100% - 12px));
}

/* Sur un écran tactile (pas de survol), pas d'étiquette. */
@media (hover: none) {
  .tooltip {
    display: none;
  }
}

.canton {
  fill: var(--color-border-rule);
  stroke: var(--color-bg-surface);
  stroke-width: 2.4;
  stroke-linejoin: round;
  cursor: pointer;
  transition: fill 0.15s;
}

.canton:hover {
  fill: var(--color-text-muted);
}

.canton--selected,
.canton--selected:hover {
  fill: var(--color-text-primary);
}

/* Pas de cadre du navigateur quand on clique sur un canton. */
.canton:focus {
  outline: none;
}

/* Au clavier seulement : contour rouge qui suit la forme du canton. */
.canton:focus-visible {
  stroke: var(--color-red-swiss);
}

.destination__selection {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-md);
}

.destination__hint {
  color: var(--color-text-meta);
}

/* --- Liste des cantons --- */
.canton-list__summary {
  cursor: pointer;
}

.canton-list__summary:focus-visible {
  outline: 2px solid var(--color-red-swiss);
  outline-offset: 3px;
}

/* Deux colonnes : les 26 noms tiennent sans trop allonger la fenêtre. */
.canton-list__options {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-2xs) var(--spacing-md);
  margin: var(--spacing-md) 0 0;
  padding: 0;
  border: 0;
}

/* Ligne haute de 44 px au moins : une cible facile à toucher au doigt (WCAG). */
.canton-list__option {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  min-height: 44px;
  cursor: pointer;
}

/* Case native, à la couleur du site. */
.canton-list__checkbox {
  width: 20px;
  height: 20px;
  margin: 0;
  accent-color: var(--color-text-primary);
}

.canton-list__checkbox:focus-visible {
  outline: 2px solid var(--color-red-swiss);
  outline-offset: 3px;
}
</style>
