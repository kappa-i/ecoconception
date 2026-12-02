<!--
  Questionnaire/CantonMap : les 26 cantons en SVG inline
  (~42 Ko, ~16 Ko compressé : un seul <path> par canton, nommé par son code).
  Chaque canton est enveloppé dans un lien SVG :
  survol ou focus clavier → le canton passe en noir et son code est émis,
  clic / Entrée → ouvre le questionnaire avec ce canton déjà choisi comme destination
  (/?questionnaire&canton=VD).
  Prop `selected` : le canton choisi dans la liste de l'accueil reste rempli en noir.
-->
<script setup>
import rawSvg from '~/assets/cantons.svg?raw'

const props = defineProps({
  cantons: { type: Object, required: true },
  label: { type: String, default: 'Carte des cantons suisses' },
  // Code du canton choisi dans la liste ('' = aucun)
  selected: { type: String, default: '' }
})

const emit = defineEmits(['highlight'])

const svg = rawSvg
  .replace('<svg ', `<svg role="group" aria-label="${props.label}" `)
  .replace(/<path id="([A-Z]{2})" (d="[^"]+")\/>/g, (_, code, d) => {
    const name = props.cantons[code]?.name ?? code
    return `<a href="/?questionnaire&amp;canton=${code}" class="canton" data-code="${code}" aria-label="${name}"><path ${d}/></a>`
  })

/*
  Canton choisi dans la liste : on lui ajoute la classe .canton--selected.
  Le SVG est inséré tel quel (v-html) : on ne le redessine pas à chaque choix,
  on change seulement la classe de deux liens (l'ancien et le nouveau).
*/
const mapElement = ref(null)

function showSelected () {
  const oldLink = mapElement.value.querySelector('.canton--selected')
  if (oldLink !== null) {
    oldLink.classList.remove('canton--selected')
  }

  if (props.selected !== '') {
    const newLink = mapElement.value.querySelector(`[data-code="${props.selected}"]`)
    newLink.classList.add('canton--selected')
  }
}

onMounted(showSelected)
watch(() => props.selected, showSelected)

function cantonLink (event) {
  return event.target.closest?.('a.canton') ?? null
}

function onOver (event) {
  const link = cantonLink(event)
  if (link) emit('highlight', link.dataset.code)
}

function onLeave () {
  emit('highlight', null)
}

function onClick (event) {
  const link = cantonLink(event)
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return
  event.preventDefault()
  navigateTo(link.getAttribute('href'))
}
</script>

<template>
  <!-- eslint-disable-next-line vue/no-v-html -->
  <div
    ref="mapElement"
    class="map"
    @mouseover="onOver"
    @focusin="onOver"
    @mouseleave="onLeave"
    @focusout="onLeave"
    @click="onClick"
    v-html="svg"
  />
</template>

<style scoped>
.map :deep(svg) {
  width: 100%;
  height: auto;
}

.map :deep(.canton path) {
  fill: var(--color-border-rule);
  stroke: var(--color-bg-surface);
  stroke-width: 2.4;
  stroke-linejoin: round;
  transition: fill 0.15s;
}

.map :deep(.canton:hover path),
.map :deep(.canton:focus-visible path),
.map :deep(.canton--selected path) {
  fill: var(--color-text-primary);
}

/* Pas de cadre du navigateur autour du canton (clic ou clavier) :
   au clavier, le canton qui a le focus est déjà rempli en noir. */
.map :deep(.canton:focus),
.map :deep(.canton path:focus) {
  outline: none;
}
</style>
