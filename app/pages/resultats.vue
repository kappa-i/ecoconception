<!--
  Résultats (« Revoir mes résultats » dans le menu) — maquette Figma « Parcours — 09c » (liste
  avec cases à cocher) et « 09d » (fenêtre « Votre parcours est prêt »).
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

/*
  Mode sélection : les cases ne sont pas affichées au départ, pour garder la liste
  simple à lire. « Choisir quoi enregistrer » les fait apparaître ; « Annuler » les cache.
*/
const isSelecting = ref(false)

onMounted(() => {
  const savedSlugs = localStorage.getItem('sejourActivities')

  if (savedSlugs !== null) {
    selectedSlugs.value = JSON.parse(savedSlugs)
  }

  // Si une sélection a déjà été faite (visite précédente), on la montre directement.
  if (selectedSlugs.value.length > 0) {
    isSelecting.value = true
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

// « 3 activités sélectionnées » (en rouge dans la maquette), ou une aide si rien n'est coché.
const selectionText = computed(() => {
  const count = selectedActivities.value.length

  if (count === 0) {
    return 'Cochez les activités à garder'
  }
  if (count === 1) {
    return '1 activité sélectionnée'
  }
  return `${count} activités sélectionnées`
})

function startSelecting () {
  isSelecting.value = true
}

// « Annuler » : on décoche tout et on cache les cases.
function cancelSelection () {
  selectedSlugs.value = []
  isSelecting.value = false
}

/*
  Fenêtre « Votre parcours est prêt » : un <dialog> natif du navigateur.
  showModal() suffit : le navigateur gère le fond grisé, la touche Échap,
  et garde le focus clavier dans la fenêtre. Pas de librairie de modale.
*/
const saveDialog = ref(null)

function openSaveDialog () {
  saveDialog.value.showModal()
}

// Le PDF est fait par le navigateur, avec sa fenêtre d'impression (« Enregistrer en PDF »).
// Pas de librairie PDF à charger : la mise en page imprimée est faite en CSS (@media print, plus bas).
// On ferme d'abord la fenêtre, sinon elle serait imprimée par-dessus la liste.
function downloadPdf () {
  saveDialog.value.close()
  window.print()
}

/*
  « Recevez-le par e-mail » : on ouvre le logiciel de mail de la personne (lien mailto:),
  avec son adresse, l'objet et le texte déjà remplis. C'est elle qui envoie le message :
  le site n'a pas de serveur d'envoi et ne garde pas l'adresse.
*/
const email = ref('')

function buildMailBody () {
  const siteAddress = window.location.origin
  const lines = []
  lines.push('Mon séjour en Suisse')
  lines.push('')
  lines.push('Activités :')

  for (const activity of selectedActivities.value) {
    const facts = activity.facts.join(' · ')
    lines.push(`- ${activity.title} (${activity.place}) : ${facts}`)
    lines.push(`  ${siteAddress}/activites/${activity.slug}`)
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
  return lines.join('\r\n')
}

function sendByEmail () {
  const address = encodeURIComponent(email.value)
  const subject = encodeURIComponent('Mon séjour en Suisse')
  const body = encodeURIComponent(buildMailBody())

  window.location.href = `mailto:${address}?subject=${subject}&body=${body}`
  saveDialog.value.close()
}
</script>

<template>
  <div class="resultats">
    <SiteHeader :inverse="false" :show-cta="false" class="resultats__header" />

    <main>
      <section class="section" aria-labelledby="resultats-title">
        <div class="section__inner">
          <!-- En-tête : nombre d'activités, puis les deux actions empilées à droite -->
          <div class="results-head">
            <!-- À l'impression, le titre devient « Mon séjour en Suisse » (voir @media print). -->
            <h1 id="resultats-title" class="t-h2">
              <!-- nowrap : « week-end » ne se coupe jamais au tiret sur petit écran. -->
              <span class="resultats__title-screen">12 activités<br>pour votre <span class="nowrap">week-end</span></span>
              <span class="resultats__title-print">Mon séjour en Suisse</span>
            </h1>
            <div class="results-head__actions">
              <!-- 1er clic : fait apparaître les cases. Ensuite : ouvre la fenêtre d'enregistrement
                   (désactivé tant que rien n'est coché : il n'y a rien à enregistrer). -->
              <button
                v-if="!isSelecting"
                type="button"
                class="button button--primary t-label-button"
                @click="startSelecting"
              >
                Choisir quoi enregistrer
              </button>
              <button
                v-else
                type="button"
                class="button button--primary t-label-button"
                :disabled="selectedActivities.length === 0"
                @click="openSaveDialog"
              >
                Enregistrer ({{ selectedActivities.length }})
              </button>
              <NuxtLink :to="{ path: '/', query: { questionnaire: null } }" class="button button--secondary t-label-button">
                Modifier mes critères
              </NuxtLink>
            </div>
          </div>

          <!-- aria-live : le texte est lu à l'ouverture du mode sélection, puis à chaque case cochée.
               La zone existe toujours (vide hors sélection) pour que l'annonce marche. -->
          <p
            class="results-count t-label-tag"
            :class="{ 'results-count--active': selectedActivities.length > 0 }"
            aria-live="polite"
          >
            <template v-if="isSelecting">{{ selectionText }}</template>
          </p>

          <h2 class="visually-hidden">Liste des activités</h2>

          <!-- En-têtes des colonnes. aria-hidden : ce n'est pas un vrai tableau,
               chaque ligne se lit déjà seule (titre, canton, détails). -->
          <div class="activity-head t-caption" aria-hidden="true">
            <span class="activity-head__canton">Canton</span>
            <span>Détails</span>
          </div>

          <!-- ActivityListRow : une ligne par activité -->
          <ul class="activity-list" :class="{ 'activity-list--selecting': isSelecting }">
            <li v-for="activity in resultActivities" :key="activity.slug" class="activity-row">
              <!--
                Case ronde à gauche, hors du filet : une vraie case à cocher HTML
                (clavier : Tab puis Espace ; lue « Garder … dans mon parcours, case cochée »).
              -->
              <label v-if="isSelecting" class="activity-row__select">
                <input
                  v-model="selectedSlugs"
                  type="checkbox"
                  :value="activity.slug"
                  class="activity-row__checkbox"
                >
                <span class="visually-hidden">Garder {{ activity.title }} dans mon parcours</span>
              </label>
              <div class="activity-row__main">
                <ActivityIcon :name="activity.icon" class="activity-row__icon" />
                <h3 class="activity-row__title t-h3">
                  <NuxtLink :to="`/activites/${activity.slug}`" class="activity-row__link">{{ activity.title }}</NuxtLink>
                </h3>
              </div>
              <p class="activity-row__place t-label-tag">{{ activity.canton }}</p>
              <p class="activity-row__facts t-caption">
                <span v-for="fact in activity.facts" :key="fact">{{ fact }}</span>
              </p>
              <!-- « Voir » est décoratif : le vrai lien est le titre, qui couvre toute la ligne. -->
              <span class="activity-row__more t-label-button" aria-hidden="true">Voir</span>
            </li>
          </ul>

          <!-- Pied de liste : « Voir tout » à gauche, « Annuler » (tout décocher) à droite -->
          <div class="results-foot">
            <!-- Bouton secondaire, comme les liens de fin de section de l'accueil. -->
            <TextLink to="/activites">Voir tout</TextLink>
            <button
              v-if="isSelecting"
              type="button"
              class="button button--secondary t-label-button"
              @click="cancelSelection"
            >
              Annuler<span class="visually-hidden"> la sélection</span>
            </button>
          </div>
        </div>
      </section>

      <!--
        Fenêtre « Votre parcours est prêt » (maquette 09d), ouverte par « Enregistrer ».
        <form method="dialog"> : le bouton « Fermer » ferme la fenêtre sans JavaScript.
      -->
      <dialog ref="saveDialog" class="save-dialog" aria-labelledby="save-dialog-title">
        <div class="save-dialog__top t-caption">
          <p class="save-dialog__kicker">Mon parcours · {{ selectionText }}</p>
          <form method="dialog">
            <button type="submit" class="save-dialog__close t-label-tag">
              Fermer <span aria-hidden="true">×</span>
            </button>
          </form>
        </div>

        <h2 id="save-dialog-title" class="t-h3">Votre parcours est prêt</h2>
        <p class="save-dialog__text t-body-small">
          Les activités choisies, leurs infos et le lien vers chaque page, dans un PDF léger et sans image.
          Pas besoin de créer de compte.
        </p>

        <button type="button" class="save-dialog__pdf button button--primary t-label-button" @click="downloadPdf">
          Télécharger le PDF
        </button>
        <p class="save-dialog__hint t-caption">
          Dans la fenêtre d’impression, choisissez « Enregistrer en PDF ».
        </p>

        <p class="save-dialog__or t-caption">ou recevez-le par e-mail</p>

        <form class="save-dialog__mail" @submit.prevent="sendByEmail">
          <div class="save-dialog__field">
            <label for="save-email" class="save-dialog__label t-caption">Votre e-mail</label>
            <input
              id="save-email"
              v-model="email"
              type="email"
              autocomplete="email"
              required
              placeholder="prenom@exemple.ch"
              class="save-dialog__input"
            >
          </div>
          <button type="submit" class="button button--secondary t-label-button">Envoyer</button>
        </form>
        <p class="save-dialog__hint t-caption">
          Le message s’ouvre dans votre logiciel de mail. Votre adresse n’est ni envoyée au site, ni conservée.
        </p>
      </dialog>

      <!-- Où dormir : seulement si on a demandé un hébergement -->
      <section v-if="showHotels" class="section section--muted" aria-labelledby="hotels-title">
        <div class="section__inner">
          <h2 id="hotels-title" class="hotels-title t-h3">Quelques hôtels dans la région</h2>

          <!-- HotelRow : une ligne par hôtel, sans photo ni widget de réservation -->
          <ul>
            <li v-for="hotel in resultHotels" :key="hotel.name" class="hotel-row">
              <div class="hotel-row__main">
                <h3 class="hotel-row__title t-h3">{{ hotel.name }}</h3>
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

/* --- En-tête de la page --- */
.results-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--spacing-lg);
}

/* Les deux boutons empilés, de la même largeur (maquette 09c). */
.results-head__actions {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  width: min(100%, 292px);
}

.nowrap {
  white-space: nowrap;
}

/* Titre imprimé : caché à l'écran. */
.resultats__title-print {
  display: none;
}

/* « 3 activités sélectionnées » : à droite, gris tant que rien n'est coché, puis rouge. */
.results-count {
  margin-top: var(--spacing-xl);
  color: var(--color-text-meta);
  text-align: right;
}

.results-count--active {
  color: var(--color-red-swiss);
}

/*
  --- Liste ---
  La liste est décalée vers la droite (padding-left) : la colonne des cases rondes
  est dans cette marge, hors des filets (comme dans la maquette).
  Colonnes : titre | canton | détails | « Voir ».
*/
/* En mode sélection, la liste se décale pour laisser la place aux cases. */
.activity-list--selecting {
  padding-left: 56px;
}

/* margin et pas padding : le filet des en-têtes commence lui aussi après les cases. */
.activity-head:has(+ .activity-list--selecting) {
  margin-left: 56px;
}

.activity-head,
.activity-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px 150px 48px;
  gap: var(--spacing-lg);
}

/* En-têtes « Canton » et « Détails » : petit texte gris, filet foncé dessous. */
.activity-head {
  margin-top: var(--spacing-2xl);
  padding-bottom: var(--spacing-md);
  border-bottom: 1px solid var(--color-text-meta);
  color: var(--color-text-meta);
}

.activity-head__canton {
  grid-column: 2;
}

/* --- ActivityListRow --- */
.activity-row {
  position: relative;
  align-items: center;
  padding-block: var(--spacing-lg);
  border-top: 1px solid var(--color-border-rule);
}

/* La première ligne n'a pas de filet : celui des en-têtes est juste au-dessus. */
.activity-row:first-child {
  border-top: 0;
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

/* En mode sélection, un clic coche la ligne au lieu d'ouvrir la page :
   « Voir » ne se souligne donc plus, pour ne pas laisser croire le contraire. */
.activity-list--selecting .activity-row:hover .activity-row__more {
  text-decoration: none;
}

/* Survol, clavier ou activité cochée : l'icône passe en rouge (comme dans la maquette).
   Cochée, elle reste rouge : on repère d'un coup d'œil les activités gardées.
   Son trait suit la couleur du texte (currentColor) : changer `color` suffit. */
.activity-row__icon {
  transition: color 0.15s;
}

.activity-row:hover .activity-row__icon,
.activity-row:focus-within .activity-row__icon,
.activity-row:has(.activity-row__checkbox:checked) .activity-row__icon {
  color: var(--color-red-swiss);
}

/*
  Case ronde : la vraie case à cocher, redessinée en CSS (appearance: none).
  En mode sélection, son <label> couvre toute la ligne (de la marge de gauche jusqu'au bout)
  et passe au-dessus du lien (z-index) : un clic n'importe où sur la ligne coche ou décoche
  l'activité, au lieu d'ouvrir sa page. Tout en CSS : un clic sur un <label> coche sa case.
*/
.activity-row__select {
  position: absolute;
  inset: 0 0 0 -56px;
  z-index: 1;
  display: flex;
  align-items: center;
  padding-left: var(--spacing-2xs);
  cursor: pointer;
}

.activity-row__checkbox {
  appearance: none;
  display: grid;
  place-content: center;
  width: 24px;
  height: 24px;
  margin: 0;
  border: 1.5px solid var(--color-text-primary);
  border-radius: 50%;
  background: var(--color-bg-surface);
  cursor: pointer;
}

/* Cochée : rond noir avec une coche blanche (dessinée avec deux bordures tournées). */
.activity-row__checkbox:checked {
  background: var(--color-text-primary);
}

.activity-row__checkbox:checked::before {
  content: "";
  width: 6px;
  height: 11px;
  margin-top: -2px;
  border-right: 2px solid var(--color-text-inverse);
  border-bottom: 2px solid var(--color-text-inverse);
  transform: rotate(45deg);
}

.activity-row__checkbox:focus-visible {
  outline: 2px solid var(--color-red-swiss);
  outline-offset: 3px;
}

/* --- Pied de liste --- */
.results-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-md);
  margin-top: var(--spacing-lg);
}

/*
  --- Fenêtre « Votre parcours est prêt » (<dialog>) ---
  Le navigateur la centre et pose le fond grisé (::backdrop) tout seul.
*/
.save-dialog {
  width: min(100% - 2 * var(--spacing-md), 480px);
  padding: var(--spacing-xl);
  border: 0;
  background: var(--color-bg-surface);
  color: var(--color-text-primary);
}

.save-dialog::backdrop {
  background: color-mix(in srgb, var(--color-bg-inverse) 60%, transparent);
}

.save-dialog__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
  color: var(--color-text-meta);
}

.save-dialog__close {
  padding: var(--spacing-2xs);
  border: 0;
  background: none;
  color: var(--color-text-primary);
  font: inherit;
  cursor: pointer;
}

.save-dialog__close:hover {
  text-decoration: underline;
}

.save-dialog__text {
  margin-top: var(--spacing-md);
  margin-bottom: var(--spacing-lg);
  color: var(--color-text-meta);
}

.save-dialog__pdf {
  width: 100%;
}

.save-dialog__hint {
  margin-top: var(--spacing-2xs);
  color: var(--color-text-meta);
}

/* « ou recevez-le par e-mail » entre deux filets. */
.save-dialog__or {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  margin-block: var(--spacing-lg);
  color: var(--color-text-meta);
}

.save-dialog__or::before,
.save-dialog__or::after {
  content: "";
  flex: 1;
  border-top: 1px solid var(--color-border-rule);
}

.save-dialog__mail {
  display: flex;
  align-items: flex-end;
  gap: var(--spacing-md);
}

.save-dialog__field {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--spacing-2xs);
  min-width: 0;
}

.save-dialog__label {
  color: var(--color-text-meta);
}

/* Champ souligné, sans cadre, comme le champ « D'où partez-vous ? » de l'accueil. */
.save-dialog__input {
  padding-block: var(--spacing-2xs);
  border: 0;
  border-bottom: 1px solid var(--color-text-primary);
  background: none;
  color: inherit;
  font: inherit;
}

.save-dialog__input:focus-visible {
  outline: 2px solid var(--color-red-swiss);
  outline-offset: 3px;
}

/* --- Où dormir / HotelRow --- */
.hotels-title {
  margin-bottom: var(--spacing-lg);
}

/* Même taille de ligne que les activités : titre H3, même marge, même filet. */
.hotel-row {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px 130px;
  align-items: center;
  gap: var(--spacing-lg);
  padding-block: var(--spacing-lg);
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

/* Toujours souligné : c'est un lien vers un autre site, on doit le voir sans survol
   (sur téléphone, il n'y a pas de survol). */
.hotel-row__link {
  text-align: right;
  text-decoration: underline;
}

/* Étend la zone cliquable du lien à toute la ligne, comme pour les activités. */
.hotel-row__link::after {
  content: "";
  position: absolute;
  inset: 0;
}

/* Survol ou clavier, comme les activités : les deux filets de la ligne passent en noir. */
.hotel-row:hover,
.hotel-row:focus-within,
.hotel-row:hover + .hotel-row,
.hotel-row:focus-within + .hotel-row {
  border-top-color: var(--color-text-primary);
}


/* Tablette et mobile : le titre prend toute la largeur, les infos passent dessous. */
@media (max-width: 800px) {
  .results-head__actions {
    width: 100%;
  }

  .results-count {
    margin-top: var(--spacing-lg);
    margin-bottom: var(--spacing-md);
    text-align: left;
  }

  .activity-list--selecting {
    padding-left: 40px;
  }

  /* Pas d'en-têtes de colonnes : les infos passent sous le titre. */
  .activity-head {
    display: none;
  }

  /*
    Ligne d'activité : l'icône à gauche, puis tout le texte dans une seule colonne
    (titre, canton, détails), aligné sous le titre. On lit de haut en bas.
  */
  .activity-row {
    grid-template-columns: 32px minmax(0, 1fr);
    align-items: start;
    gap: var(--spacing-2xs) var(--spacing-md);
    /* 24 px au-dessus et en dessous : les lignes respirent, on les distingue bien. */
    padding-block: var(--spacing-lg);
  }

  .activity-row:first-child {
    border-top: 1px solid var(--color-border-rule);
  }

  .activity-row__select {
    left: -40px;
  }

  /* display: contents : l'icône et le titre deviennent deux cases de la grille. */
  .activity-row__main {
    display: contents;
  }

  .activity-row__icon {
    grid-row: 1 / span 3;
  }

  /* Un peu d'air entre le titre et ses infos (canton, détails). */
  .activity-row__title {
    margin-bottom: var(--spacing-2xs);
    font-size: 26px;
  }

  .activity-row__place,
  .activity-row__facts {
    grid-column: 2;
  }

  /* Détails sur une ligne : « 2 h · 7 km · Gratuit ». */
  .activity-row__facts span {
    display: inline;
  }

  .activity-row__facts span + span::before {
    content: " · ";
  }

  .activity-row__more {
    display: none;
  }

  /* Hôtels : comme les activités, tout dans une colonne et autant d'air (24 px). */
  .hotel-row {
    grid-template-columns: minmax(0, 1fr);
    align-items: start;
    gap: var(--spacing-2xs);
    padding-block: var(--spacing-lg);
  }

  .hotel-row__title {
    margin-bottom: var(--spacing-2xs);
    font-size: 26px;
  }

  /* Détails sur une ligne : « Dès 140 CHF / nuit · Label Swisstainable ». */
  .hotel-row__facts span {
    display: inline;
  }

  .hotel-row__facts span + span::before {
    content: " · ";
  }

  .hotel-row__link {
    margin-top: var(--spacing-2xs);
    text-align: left;
  }
}

/*
  Impression et PDF : une feuille simple, en noir sur blanc (moins d'encre).
  On garde seulement le séjour : le titre, les activités cochées et les hôtels.
*/
@media print {
  .resultats__header,
  .resultats__footer,
  .results-head__actions,
  .results-count,
  .results-foot,
  .activity-row__select,
  .activity-row__more,
  .save-dialog {
    display: none;
  }

  .resultats__title-screen {
    display: none;
  }

  .resultats__title-print {
    display: inline;
  }

  .activity-list--selecting {
    padding-left: 0;
  }

  .activity-head:has(+ .activity-list--selecting) {
    margin-left: 0;
  }

  /* Seulement les activités cochées… */
  .activity-row:not(:has(.activity-row__checkbox:checked)) {
    display: none;
  }

  /* … mais si aucune n'est cochée, on imprime toute la liste plutôt qu'une page vide. */
  .activity-list:not(:has(.activity-row__checkbox:checked)) .activity-row {
    display: grid;
  }

  .activity-head,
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
    position: static;
  }

  .hotel-row__link:not([href^="http"]) {
    display: none;
  }
}
</style>
