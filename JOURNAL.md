# 📓 Journal d'implémentation

> Ce qui a été codé, et pourquoi. Voir aussi [le concept](CONCEPT.md) · [le design](DESIGN.md).

## 02.12.2026 — Nouvelles images (maquettes Figma v2)

Branche `images-figma`. Les photos des maquettes v2 remplacent les anciennes photos en duotone : hero de l'accueil, cartes *Ce week-end*, hero de la fiche activité, et une photo par étape du questionnaire.

### Où va chaque image

| Fichier exporté de Figma | Devient | Utilisé pour |
|---|---|---|
| `MontageTrait.jpg` | `hero-accueil.jpg` | Hero de l'accueil |
| `PetiteMontageTrait.jpg` | `hero-glacier.jpg` | Hero de la fiche *Glacier de Morteratsch* |
| `bateauSuisse.jpg` | `carte-weggis.jpg` | Carte *Balade autour de Weggis* |
| `montagneVert.jpg` | `carte-morteratsch.jpg` | Carte *Glacier de Morteratsch* |
| `avalanche.jpg` | `carte-eiger.jpg` | Carte *Sentier de l'Eiger* |
| `fourchette.jpg` | `questionnaire-depart.webp` | Questionnaire, étape 1 |
| `indication.jpg` | `questionnaire-destination.webp` | Étape 2 |
| `porteCabine.jpg` | `questionnaire-duree.webp` | Étape 3 |
| `hotel.jpg` | `questionnaire-hebergement.webp` | Étape 4 |
| `argent.jpg` | `questionnaire-budget.webp` | Étape 5 |
| `lacBateauSuisse.jpg` | `questionnaire-avec-qui.webp` | Étape 6 |
| Photo du village sous la neige | `questionnaire-envies.webp` | Étape 7 |

Les fichiers sont renommés d'après leur usage, en minuscules avec des tirets, comme le reste du projet.

### Ce qui a été fait

- **Heros** : l'export Figma avait des marges blanches à gauche et à droite. Elles sont coupées (1292 → 1198 px de large pour l'accueil). Le **trait blanc sur le relief fait partie de la photo** : pas de SVG ni de calque en plus.
- **Questionnaire** : chaque étape a maintenant sa photo, donnée par un champ `poster` dans `app/data/questionnaire.js`. La photo remplit toute la colonne de gauche (`object-fit: cover`). La photo de l'étape 7 (735 × 972 px) est recadrée au même format que les autres, 380 × 720 px.
- **Carte *Sentier de l'Eiger*** : la bande du bas de la photo (18 px), où se trouvait un filigrane, est coupée. La photo fait 352 × 246 px.
- **Nouvelle section « Voyager léger »** en bas de l'accueil (maquette *01 Accueil*) : six chiffres clés en grand, avec leur légende. Le contenu est dans `keyFigures` (`app/data/home.js`), le bloc `.key-figure` dans `index.vue` (composant Figma `KeyFigure`). Même grille que *Par envie* : 3 colonnes, puis 2, puis 1.
- **Anciennes photos supprimées** : `hero-eiger.jpg`, `weggis.jpg`, `morteratsch.jpg`, `eiger-sentier.jpg` et `affiche-alpinism.webp` ne sont plus utilisées.
- **Fichiers `…:Zone.Identifier` supprimés** : des marqueurs créés par Windows au téléchargement, inutiles au site.

### Fichiers

| Fichier | Changement |
|---|---|
| `app/components/HomeHero.vue` | Nouvelle photo, tailles demandées limitées à 1024 px |
| `app/components/ActivityCard.vue` | `densities="x1"` (voir plus bas), crédit photo facultatif sur le coin de la photo |
| `app/data/home.js` | Photos des trois cartes, et les six chiffres de « Voyager léger » (`keyFigures`) |
| `app/pages/index.vue` | Section « Voyager léger » |
| `app/data/activites.js` · `app/pages/activites/[slug].vue` | Photo du hero de la fiche |
| `app/data/questionnaire.js` | Champ `poster` sur chaque étape |
| `app/components/QuestionnaireModal.vue` | Affiche la photo de l'étape en cours |
| `app/assets/css/main.css` | Variable `--color-poster-sky` retirée (c'était le fond de l'ancienne affiche) |
| `public/images/` | 12 nouvelles images, 5 anciennes retirées |

### 🌱 Choix d'écoconception chiffrés

| Image | Avant | Après |
|---|---|---|
| Hero de l'accueil, ordinateur | 116,0 Ko | **24,7 Ko** (−79 %) |
| Hero de l'accueil, téléphone | 20,3 Ko | **14,0 Ko** |
| Hero de la fiche, ordinateur | 65,1 Ko | 67,5 Ko |
| Hero de la fiche, téléphone | 33,9 Ko | 34,7 Ko |
| Les 3 cartes de l'accueil | 29,5 Ko | ⚠️ **65,2 Ko** (+36 Ko) |
| Photos du questionnaire, ordinateur | 34,0 Ko (1 affiche) | ⚠️ **248,5 Ko** (7 photos) |
| Photos du questionnaire, téléphone | 0 Ko | 0 Ko |

Poids des fichiers générés, en WebP.

- **Le hero de l'accueil est 4 à 5 fois plus léger.** La nouvelle photo a un grand ciel uni, qui se compresse très bien. La plus grande taille servie passe aussi de 1536 à 1024 px, parce que le fichier source ne fait que 1198 px : demander plus grand reviendrait à agrandir l'image pour rien.
- **Les cartes sont plus lourdes** (+36 Ko pour les trois). Les anciennes photos étaient en duotone, donc presque sans couleurs ; les nouvelles sont en couleurs et très détaillées (glace, rochers). Elles restent en `loading="lazy"` : elles ne sont téléchargées qu'en descendant dans la page.
- **Bilan pour l'accueil** : −91 Ko au chargement, et −55 Ko si on descend jusqu'aux cartes.
- **« Voyager léger » ne coûte presque rien** : du texte seul, sans image ni JavaScript. Le HTML de l'accueil passe de 82,6 à 85,1 Ko, soit **+0,6 Ko** une fois compressé. Aucune requête en plus.
- ⚠️ **Le questionnaire coûte plus cher : c'est le vrai recul de cette mise à jour.** Avant, une seule affiche de 34 Ko servait aux 7 étapes. Maintenant, un questionnaire complet sur ordinateur télécharge 7 photos, soit **248,5 Ko et 6 requêtes de plus** qu'avant. **Décision (02.12) : on garde une photo par étape**, comme dans la maquette, le surpoids étant jugé acceptable. Ce qui limite le coût :
  - une photo n'est téléchargée que quand son étape s'affiche (pas les 7 à l'ouverture) ;
  - si on revient en arrière, elle est déjà en cache ;
  - sur téléphone, la colonne photo est masquée et `loading="lazy"` empêche tout téléchargement : **0 Ko**, comme avant ;
  - les photos sont en WebP à leur taille d'affichage (380 × 720 px) : 25 à 54 Ko chacune, contre 213 à 425 Ko pour les JPEG exportés.
- **Affiches converties une fois pour toutes** avec `sharp` (déjà présent dans le projet, il vient avec Nuxt Image) : le pop-up n'existe que dans le navigateur, donc Nuxt Image ne peut pas les convertir pendant `nuxt generate`.
- **`densities="x1"` sur les cartes** : les photos sources font 352 px de large, exactement la taille d'une carte. Une version « double » pour les écrans haute densité serait la même image : on évite de générer 9 fichiers en double.
- **Dépôt plus léger** : les 11 premiers exports Figma pesaient 3,35 Mo. Après recadrage et conversion, les images du projet pèsent environ 0,8 Mo.

### ♿ Accessibilité

- Toutes ces photos sont décoratives : `alt=""`, et la colonne photo du questionnaire est cachée aux lecteurs d'écran (`aria-hidden`).
- Le crédit photo de la carte est du vrai texte (lisible par un lecteur d'écran, net à toutes les tailles), en blanc sur fond noir plein : contraste AA quelle que soit la photo.
- Le texte du hero reste lisible sur la nouvelle photo grâce au voile sombre en CSS, qui n'a pas changé.
- Aucun changement dans la structure HTML, les titres ou le clavier.

### ⚠️ Écarts avec la maquette et points ouverts

- ⚠️ **Crédits photo du pied de page : à faire.** Ils citent encore les auteurs des anciennes photos (Markus Spiske, Pimlico27), qui ne sont plus sur le site. Les sources et les licences des nouvelles photos doivent être indiquées, mais on ne les a pas encore.
- **Crédit de la carte *Sentier de l'Eiger*** : la photo portait un filigrane (« © www.randos-passion… »), coupé au recadrage. Le crédit est maintenant écrit en texte sur le coin de la photo (« © randos-passion »), grâce à un champ `credit` facultatif dans `ActivityCard`. ⚠️ Le filigrane était tronqué au bord de l'image : le nom exact du site est à confirmer. La photo reste protégée par le droit d'auteur : un crédit ne vaut pas une autorisation.
- **Chiffres de « Voyager léger »** : repris tels quels de la maquette, pas encore vérifiés auprès des sources citées (CFF, OFS, ARE, HTTP Archive).
- **CO₂ en voiture : 47 kg partout.** La maquette donnait 47 kg dans « Voyager léger » et 41 kg sur la fiche du glacier. La fiche est alignée sur 47 kg. **Ces deux valeurs (2,1 kg en train, 47 kg en voiture) sont fictives** : elles viennent de la maquette, et on n'a pas trouvé de valeur officielle pour ce trajet. Décision du 02.12 : on les garde comme données d'exemple, comme le reste du contenu.
- **Légende du chiffre 2,6 Mo corrigée.** La maquette disait « Ici : des icônes », ce qui n'est plus vrai depuis que le site a des photos. Nouvelle phrase : « Cet accueil : environ 0,2 Mo à l'ouverture ». Le chiffre est calculé sur le site généré (gzip) : HTML 25,4 Ko + CSS 1,3 Ko + JavaScript 109,8 Ko + polices 43,6 Ko + photo du hero 24,7 Ko = **205 Ko** sur ordinateur (194 Ko sur téléphone, 270 Ko en descendant jusqu'aux trois cartes). C'est environ 13 fois moins que la page moyenne citée. ⚠️ À recalculer si l'accueil change, et à confirmer par une mesure dans le navigateur.
- **Le signe « ₂ » de CO₂** n'est pas dans nos fichiers de police (réduits aux caractères français) : il est affiché avec la police du système. Ça se voit peu, mais le dessin du chiffre est un peu différent.
- **« À combiner avec »** sur la fiche : la maquette a des en-têtes *Canton* et *Détails* et n'affiche que le canton ; le code affiche encore « Grisons · Engadine ».
- **Netteté** : les heros font 1198 px de large et les cartes 352 px. Sur un très grand écran ou un écran haute densité, ils sont un peu moins nets. C'est un choix de poids.
- Vérifié en capture d'écran à 1280 px (accueil, fiche, étapes 1, 2, 4 et 7 du questionnaire, « Voyager léger ») et à 390 px (« Voyager léger »). `npm run generate` passe sans erreur.

## 02.12.2026 — Page activité

Branche `9-page-activité`. Codée à partir de l'écran *Parcours — 10* (page activité) de Figma. C'est la dernière étape du parcours : accueil → questionnaire → résultats → **activité**.

### Comment ça marche

- **Une seule page pour toutes les activités.** Le fichier s'appelle `app/pages/activites/[slug].vue`. Les crochets veulent dire « n'importe quel mot » : `/activites/glacier-morteratsch` et `/activites/rigi` ouvrent le même fichier. Le mot de l'adresse (le *slug*) se lit avec `route.params.slug`.
- **Le lien avec la page résultats** : chaque ligne des résultats mène à `/activites/` + le slug de l'activité. La page activité va chercher le contenu qui porte ce slug dans `app/data/activites.js`.
- **Activité inconnue** : si le slug n'existe pas dans les données, la page affiche une vraie erreur 404.
- **Seul le glacier de Morteratsch a une fiche** (celle de la maquette). Les six autres activités des résultats mènent encore à une 404.
- **Le lieu de départ vient du questionnaire.** La page relit la réponse *D'où partez-vous ?* dans `localStorage` (`questionnaireAnswers.depart`) et l'affiche à quatre endroits : *Accès en train depuis…*, le trajet, la note de la journée type, et les étapes *Départ* et *Retour*. Le lien *Voir l'horaire CFF* est rempli avec ce départ et la gare d'arrivée. Sans questionnaire, la page affiche le lieu par défaut des données (Lausanne).

### Fichiers

| Fichier | Rôle |
|---|---|
| `app/pages/activites/[slug].vue` | La page. Les blocs portent le nom des composants Figma (`.activity-hero` = `ActivityHero`, `.train-access` = `TrainAccess`, `.season-bar` = `SeasonBar`, `.timeline-row` = `TimelineRow`), pour pouvoir les sortir en composants s'ils servent ailleurs. |
| `app/data/activites.js` | Le contenu de la fiche, rangé par slug (données fictives de la maquette). |
| `app/components/ActivityListRow.vue` | **Nouveau composant** : la ligne d'activité de *À combiner avec* (icône, titre, lieu, durée / prix, *Voir*). Même présentation que les lignes de la page résultats, sans la case à cocher du panier. |
| `app/pages/resultats.vue` | Version de `main` gardée telle quelle (sélection, *Enregistrer*, icônes). Seul changement : l'option `show-cta` est retirée de l'appel à `SiteHeader`, puisqu'elle n'existe plus. |
| `public/cantons-locator.svg` | La carte de situation : la carte des cantons, avec ses couleurs écrites dans le fichier. |
| `nuxt.config.js` | `/activites/glacier-morteratsch` est maintenant généré. Les activités sans fiche sont listées une par une dans `nitro.prerender.ignore`. |

**Composants réutilisés sans les modifier :** `SiteHeader`, `InfoRow` (infos pratiques et infos utiles), `TextLink` (horaire CFF), `ActivityIcon` (icônes de *À combiner avec*), `SiteFooter`, et les fonds `section`, `section--inverse`, `section--muted` de `main.css`.

### Fusion avec `main`

La branche a été mise à jour avec `main` (PR #10, #11 et #12, faites en parallèle). Quatre fichiers étaient en conflit :

| Fichier | Ce qui a été gardé |
|---|---|
| `app/pages/resultats.vue` · `app/data/resultats.js` | La version de `main`. La page résultats a ses propres lignes, avec la case à cocher du panier : elle n'utilise donc pas `ActivityListRow`. |
| `app/components/ActivityListRow.vue` | Adapté à `main` : une icône (`ActivityIcon`) devant le titre, rouge au survol, comme sur la page résultats. |
| `app/components/EnvieLink.vue` | Le style de `main` (mot en H3, filet au-dessus) **et** notre correction d'accessibilité (`aria-current-value="false"`). |
| `JOURNAL.md` | Les entrées des deux branches, l'une après l'autre. |

Effet de `main` sur la fiche : *Voir l'horaire CFF* est maintenant un bouton à contour (`TextLink` a changé de style pour tout le site).

### Les sections

| Section | Fond | Contenu |
|---|---|---|
| Hero | Photo | En-tête, fil d'Ariane (Accueil / Grisons / Engadine), titre géant, trois faits clés |
| Présentation | Blanc | Intro, *Infos pratiques* (7 lignes), *Saison* (12 mois, mois ouverts en noir). À droite : accès en train et carte avec le canton en noir |
| Votre journée type | Noir | 6 étapes avec leur heure, du départ au retour |
| Infos utiles | Gris | Équipement, accessibilité, météo, enfants |
| À combiner avec | Blanc | 3 activités proches |

### 🌱 Choix d'écoconception

| Première visite | Ordinateur | Téléphone |
|---|---|---|
| HTML | 27,8 Ko (6,0 Ko compressé) | idem |
| CSS | 3,0 Ko (1,1 Ko compressé) | idem |
| JavaScript, 7 fichiers | 223,1 Ko (85,5 Ko compressé) | idem |
| Polices, jusqu'à 3 fichiers | 43,6 Ko | idem |
| Photo du hero | 65,1 Ko | 33,9 Ko |
| **Total au chargement** | **≈ 201 Ko, 14 requêtes** | **≈ 170 Ko, 14 requêtes** |
| Carte de situation (à la demande) | + 16,2 Ko | + 16,2 Ko |

Chiffres calculés à partir des fichiers générés (compression gzip), pas mesurés dans un navigateur.

- **Une seule photo** sur toute la page, celle du hero. Elle est préchargée (`preload`, `fetchpriority="high"`) car c'est la seule image visible à l'ouverture. Trois tailles en WebP : 640, 768 et 1024 px. Pas de version double pour les écrans haute densité (`densities="x1"`).
- **La carte de situation est un fichier à part, chargé à la demande.**
  - Première version : la carte était dessinée dans la page, comme dans le questionnaire. Elle se retrouvait à la fois dans le HTML et dans le JavaScript.
  - Version gardée : un fichier SVG affiché avec `<img loading="lazy">`. Le `#GR` à la fin de l'adresse (`cantons-locator.svg#GR`) noircit le canton, grâce à une règle CSS `path:target` écrite dans le fichier.
  - Résultat : HTML de 22,3 à **5,6 Ko** compressé, JavaScript de 101,6 à **85,3 Ko**. Le chargement passe de 234 à **201 Ko** (−14 %). La carte (16,2 Ko) n'est téléchargée qu'en s'en approchant, puis elle reste en cache pour toutes les autres fiches.
- **Des liens plutôt que des widgets** : *Voir l'horaire CFF* et *Prévisions sur MétéoSuisse* sont de simples liens. Aucun script tiers d'horaires ni de météo.
- **Saison et journée type en HTML et CSS** : la barre des 12 mois est une liste avec des bordures, sans image ni JavaScript.
- **Presque aucun JavaScript propre à la page** : une seule lecture de `localStorage` pour le lieu de départ. Aucune requête : le lieu est déjà dans le navigateur, et on n'appelle pas d'API d'horaires.
- **Aucune vignette photo dans *À combiner avec*** : une icône SVG écrite dans la page (environ 300 octets, aucune requête), comme sur la page résultats.

### ♿ Accessibilité

- Un seul `<h1>` (le nom de l'activité), puis 6 `<h2>` et les activités proches en `<h3>` (vérifié dans le HTML généré).
- Fil d'Ariane dans un `<nav aria-label="Fil d'Ariane">`, avec une liste ordonnée.
- La barre de saison est cachée aux lecteurs d'écran : elle répète la phrase « Ouvert de juin à octobre », qui est lue.
- La carte a un texte de remplacement : « Carte de la Suisse. Canton en noir : Grisons ».
- La journée type est une liste ordonnée, avec les heures dans des balises `<time>`.
- La photo du hero est décorative (`alt=""`) : le titre dit déjà de quoi il s'agit.
- Chaque page a son titre d'onglet et sa description (`useHead`).

### ⚠️ Écarts avec la maquette et points ouverts

- **Trait blanc sur la photo** : pas repris. La photo sera changée.
- **Photo du hero** : le fichier source ne fait que 900 px de large. Sur un grand écran il est agrandi et un peu flou. À remplacer par une photo d'au moins 1600 px.
- **Durées et horaires fictifs** : le nom du lieu de départ suit le questionnaire, mais la durée (3 h 05), le CO₂ et les heures de la journée type restent ceux de la maquette, calculés depuis Lausanne. Les calculer pour de vrai demanderait une API d'horaires. Le lien vers l'horaire CFF, lui, donne le vrai trajet.
- **Lieu de départ affiché après le chargement** : le HTML généré contient « Lausanne », remplacé une fois la page ouverte. On peut voir le texte changer un court instant.
- **Maquette** : elle écrit « Départ de Lausanne » et « Retour à Lausanne ». Le code affiche « Départ : Lausanne » et « Retour : Lausanne », pour éviter les fautes d'élision avec un autre lieu (« Départ de Aarau »).
- **Fil d'Ariane** : *Grisons* et *Engadine* ne sont pas des liens, les pages régions n'existent pas.
- **Six activités sans fiche** : leurs liens mènent à une 404. *Bains de Bormio* n'existe que dans *À combiner avec*.
- **Vignettes au survol** : supprimées et remplacées par des icônes (décision du 02.12). L'entrée du 01.12 les décrit encore : elle raconte l'état de la page à cette date.
- **Panier « Mon séjour »** : la fiche n'a pas encore de bouton pour ajouter l'activité au séjour. La page résultats enregistre le panier dans `localStorage` (clé `sejourActivities`), prête à être réutilisée ici.
- **Carte de situation** : la carte des cantons existe maintenant en deux fichiers (`app/assets/cantons.svg` pour l'accueil et le questionnaire, `public/cantons-locator.svg` pour la fiche). Si le tracé change, il faut modifier les deux.
- **Filets des *Infos utiles*** : presque invisibles sur le fond gris.
- Vérifié en capture d'écran à 1280 px et à 390 px (navigateur Edge). La règle `path:target` reste à contrôler dans Firefox et Safari : si elle ne marche pas, la carte s'affiche sans canton noirci.
- `npm run generate` passe sans erreur (34 routes).

### À faire ensuite

- [ ] Fiches des six autres activités (et les retirer de `nitro.prerender.ignore`)
- [ ] Nouvelle photo du hero
- [ ] Vraies durées de trajet selon le lieu de départ
- [ ] Bouton « Ajouter à mon séjour » sur la fiche (clé `sejourActivities`)
- [ ] Mesurer la page avec EcoIndex

## 02.12.2026 — Modifications générales du site

### Questionnaire : l'indication sous la carte ne ressemble plus à un bouton

- **Avant** : « + ajouter un canton », en gris, sous les cantons choisis. Avec le « + » et le verbe à l'infinitif, ça ressemblait à un bouton, alors que ce n'était que du texte. On cliquait dessus et rien ne se passait.
- **Après** : « Cliquez sur la carte pour en ajouter d'autres », en plus petit (style *Caption*). C'est une indication : elle dit ce qu'il faut faire, sans avoir l'air d'une action.
- Fichier : `app/components/QuestionnaireStepDestination.vue`.
- ♿ C'est plus clair pour tout le monde, surtout au clavier : on ne cherche plus à atteindre un « bouton » qui n'existe pas.
- ⚠️ Écart avec la maquette Figma : le texte est à mettre à jour dans Figma.

### Questionnaire : réponses sans virgule finale

- Les virgules à la fin des réponses sont retirées (« Une journée, » → « Une journée », « Nature, » → « Nature »…). Avec l'espace plus grand entre les réponses, elles se lisent comme des choix séparés et plus comme une phrase.
- Fichier : `app/data/questionnaire.js`.

### Questionnaire : réponses plus espacées, rouges au survol

Concerne toutes les étapes à réponses (3 à 7), qui utilisent les mêmes composants.

- **Plus d'espace entre les réponses** : de 6 px à **24 px** (`--spacing-lg`). On voit mieux où finit une réponse et où commence la suivante.
  - Sur mobile et sur les écrans d'ordinateur peu hauts (moins de 860 px, par exemple un portable), l'espace est de **16 px** (`--spacing-md`). Sinon, à l'étape « Envies » (6 réponses), les boutons Retour et Suivant sortaient de l'écran.
- **Survol en rouge doux** : la réponse **et son info de droite** passent en rouge en même temps. Ce rouge est moins saturé (`--color-red-swiss-soft`, `#b8564f`) que le rouge suisse de la réponse choisie : on distingue « je pointe » de « j'ai choisi ». On voit tout de suite quelle info va avec quelle réponse.
  - **Une réponse choisie reste rouge** (avec son info de droite), au lieu de passer en noir. Le rouge suit la réponse du survol jusqu'au clic : on voit le lien entre ce qu'on pointe et ce qu'on a choisi.
  - Le rouge s'affiche aussi quand on arrive sur la réponse **au clavier** (focus).
  - Seulement sur les écrans avec une souris (`@media (hover: hover)`) : sur mobile, un tap ne laisse pas une réponse rouge « bloquée ».
- ♿ Contrastes sur blanc, conformes WCAG AA même pour les petites infos de droite : rouge suisse `#d62b1f` **4,97:1**, rouge doux `#b8564f` **4,69:1**. Un rouge plus clair serait passé sous 4,5:1.
- 🌱 Aucun poids en plus : quelques lignes de CSS, pas de JavaScript.
- Fichiers : `app/components/QuestionnaireAnswer.vue`, `app/components/QuestionnaireChoices.vue`.
- ⚠️ Écart avec la maquette : dans Figma, le survol est en gris moyen et la réponse choisie en noir. À mettre à jour (états *Hover* et *Selected* du composant `Answer`).

### Questionnaire : « Surprenez-moi » tire un canton au hasard

- **Avant** : un lien gris souligné qui passait directement à l'étape suivante. On ne savait pas quelle destination avait été choisie.
- **Après** : un **bouton** (style *Secondary*, contour noir, rouge doux au survol) qui **tire un canton au hasard** et le sélectionne sur la carte, comme si on avait cliqué dessus :
  - le canton s'affiche en noir sur la carte, et son nom apparaît à gauche avec « Tiré au hasard » ;
  - le bouton devient « Un autre canton au hasard » : un nouveau clic tire un autre canton, jamais le même deux fois de suite ;
  - on reste sur l'étape, on continue avec « Suivant ». On peut aussi ajouter d'autres cantons à la main.
- Le canton tiré est envoyé à la page résultats comme un canton normal (`cantons=VS`). Avant, on envoyait `cantons=surprise`, que la page résultats ne savait pas utiliser.
- ♿ Le nom du canton tiré est dans la zone `aria-live` : le lecteur d'écran l'annonce à chaque tirage.
- 🌱 Un peu moins de code : l'événement `next` entre la carte et le questionnaire ne sert plus et a été retiré. Le tirage, c'est `Math.random()`, sans librairie.
- Fichiers : `app/components/QuestionnaireStepDestination.vue`, `app/components/QuestionnaireModal.vue`.
- ⚠️ Écart avec la maquette : dans Figma, c'est encore un lien (*Button / Style=Back*). À mettre à jour.

### Accueil : « Vous avez envie de… », plus de hiérarchie

- Les mots (Nature, Sport…) passent du style **H2** au style **H3** (32 px). Avant, ils avaient la même taille que le titre de la section, « Vous avez envie de… » (40 à 56 px), et on ne voyait plus lequel était le titre.
- Le filet est **au-dessus** du mot, comme dans la maquette. On l'avait d'abord déplacé sous le mot, puis remis en haut.
- **Survol / focus** : le mot **et le filet** passent en **rouge suisse**. Le filet passe aussi à 2 px, grâce à une ombre intérieure : la bordure ne change pas d'épaisseur, donc rien ne bouge en dessous.
- Espacements avec les variables du design system (`--spacing-md`, `--spacing-2xs`) au lieu des 6 px en dur.
- Fichier : `app/components/EnvieLink.vue`.
- ⚠️ Écart avec la maquette : dans Figma, les mots sont en H2 et le filet devient noir au survol (composant `EnvieLink`). À mettre à jour.

### Points de suspension dans la police des titres

- **Problème** : on lisait « Vous avez envie de. » et « Lausanne, Martigny, Zoug. » avec un seul point. Dans la police **Venus+ Carrare**, le caractère « … » (U+2026) est dessiné exactement comme un point « . » : même forme, même largeur (vérifié avec fonttools). C'est un défaut de la police, pas du code.
- **Correction** : trois points « ... » à la place du caractère « … » dans les textes affichés en Venus+ Carrare : le titre « Vous avez envie de... » et le texte d'exemple du champ de départ (accueil et questionnaire).
- Fichiers : `app/pages/index.vue`, `app/components/HomeHero.vue`, `app/components/QuestionnaireStepDepart.vue`.
- Les textes en Frutiger (texte courant) gardent le vrai « … », qui s'y affiche bien.

### Accueil : « Prochaines manifestations », deux colonnes et filtre par canton

- **Deux colonnes** : la manifestation d'un côté (« Marché de Noël »), le lieu de l'autre (« Montreux · Vaud », en gris). Avant, tout était sur une ligne (« Marché de Noël de Montreux · Vaud »). Sur mobile, le lieu passe sous le titre.
- **Données** (`app/data/home.js`) : chaque manifestation a maintenant `title`, `city` et `canton` (le code, ex. `VD`) séparés, au lieu d'un seul texte.
- **Filtre « Cantons »**, comme dans la maquette (commentaire Figma « Ajout d'un filtre par canton ») :
  - une **liste déroulante native** (`<select>`) habillée en bouton secondaire (pilule à contour), avec l'icône de filtre exportée de Figma (SVG en ligne, 1 tracé) ;
  - toute la pilule est cliquable, icône comprise : le `<select>` couvre le bouton entier, l'icône est posée par-dessus sans bloquer le clic ;
  - le filtre ne propose que les cantons qui ont une manifestation : on ne tombe jamais sur une liste vide ;
  - il remplace le lien « Tout l'agenda », comme dans la maquette (la page `/agenda` n'existe pas encore).
- 🌱 Le filtrage est fait dans le navigateur sur les données déjà présentes : **aucune requête**. Un `<select>` natif plutôt qu'un menu codé à la main : pas de JavaScript pour l'ouvrir, le fermer ou le parcourir au clavier.
- ♿ Le `<select>` a un vrai `<label>` (« Filtrer les manifestations par canton »), caché visuellement mais lu par les lecteurs d'écran. La liste est dans une zone `aria-live` : la nouvelle liste est annoncée après un filtre. Contour de focus rouge sur toute la pilule.
- Fichiers : `app/pages/index.vue`, `app/data/home.js`.
- ⚠️ Écart avec la maquette : le bouton affiche « Tous les cantons » (puis le canton choisi) au lieu de « Cantons », pour qu'on sache toujours ce qui est filtré.

### Menu : « Revoir mes résultats »

- Le lien du menu qui apparaît après le questionnaire s'appelait « Organiser mon séjour », comme le bouton qui **ouvre** le questionnaire. Deux actions différentes avaient le même nom. Il s'appelle maintenant **« Revoir mes résultats »** : il ramène aux résultats du questionnaire déjà rempli.
- Le titre de l'onglet de la page résultats devient « Mes résultats — Suisse Tourisme ».
- Le bouton « Organiser mon séjour » qui ouvre le questionnaire ne change pas.
- Fichiers : `app/components/SiteHeader.vue`, `app/pages/resultats.vue`.

### Accueil : « Ce week-end, près de chez vous », les autres cartes s'effacent au survol

- Quand on survole une carte d'activité, **les deux autres passent en gris et s'estompent** (`grayscale(1)` + opacité 50 %). La carte regardée garde ses couleurs : on voit tout de suite laquelle on va ouvrir.
- 🌱 Uniquement en CSS, avec le sélecteur `:has()` : aucun JavaScript, aucune image en plus (c'est la même photo, filtrée par le navigateur).
- Seulement avec une souris (`@media (hover: hover)`), pour qu'un tap sur mobile ne laisse pas les cartes grisées.
- ♿ Même effet au clavier quand une carte a le focus (`:focus-within`). Transition de 0,2 s, coupée si la personne a demandé moins d'animations (`prefers-reduced-motion`).
- Fichier : `app/pages/index.vue` (le style est sur la grille, pas dans `ActivityCard`, parce qu'il dépend des cartes voisines).
- Le titre n'est plus souligné au survol : la mise en avant par le gris suffit, le soulignement faisait double emploi (`app/components/ActivityCard.vue`).
- ⚠️ Pas dans la maquette Figma.

### Accueil : texte des cartes d'activité regroupé

- **Avant** : titre, puis un filet, puis deux colonnes (lieu à gauche, durée et prix à droite sur deux lignes). Le filet était presque invisible sur le fond gris, il séparait le titre de ses propres infos, et la colonne de droite ne s'alignait pas d'une carte à l'autre.
- **Après** : un seul bloc aligné à gauche, lignes rapprochées (4 px) — titre, lieu en gris, puis « 2 h · 7 km · Gratuit » en noir sur une ligne.
- Pourquoi : loi de proximité (Gestalt), le lieu et les infos appartiennent au titre ; tout aligné à gauche, les trois cartes s'alignent entre elles.
- Code plus simple : plus de filet ni de colonnes ; les infos sont réunies avec `join(' · ')` dans une variable `factsText`.
- Fichier : `app/components/ActivityCard.vue`.
- ⚠️ Écart avec la maquette Figma (composant `ActivityCard` : filet + deux colonnes). À mettre à jour.

### Accueil : une phrase de présentation pour chaque canton

- Dans « Explorer la Suisse », quand on survole un canton, on voit maintenant **une phrase qui le présente** entre son nom et son nombre d'activités. Par exemple pour les Grisons : « Le plus grand canton : 150 vallées, l'Engadine, les glaciers et le Parc national. »
- Les 26 textes sont dans `app/data/home.js` (champ `description` de chaque canton), à côté du nom et du nombre d'activités.
- La largeur du texte est limitée à environ 32 caractères par ligne (`max-width: 32ch`) pour rester lisible dans la colonne de gauche.
- Le nom du canton passe du style **H2** au style **H3** (32 px) : plus petit que le titre « Explorer la Suisse », on voit la hiérarchie. Ordre : nom, phrase, puis le nombre d'activités en bas du bloc, 16 px entre chaque (`--spacing-md`).
- L'aide « Survolez un canton… » explique le titre : elle passe **juste sous « Explorer la Suisse »** (16 px au lieu de 40 px). Le bloc du canton est une autre information : il descend, à 64 px de l'aide (`--spacing-3xl`).
- 🌱 Du texte seulement, déjà dans la page : aucune image, aucune requête.
- ♿ Le bloc est dans une zone `aria-live` : le nom, la phrase et le nombre d'activités sont lus quand on arrive sur un canton au clavier.
- Le bouton « Toutes les régions » est enlevé : la carte donne déjà accès à chaque canton, c'était un doublon. La page `/regions` reste dans `nitro.prerender.ignore`, car le menu « Régions » y mène toujours.
- Fichiers : `app/data/home.js`, `app/pages/index.vue`.
- ⚠️ Textes écrits pour la maquette : à faire relire. Pas dans Figma (composant `CantonInfo`).

### Boutons en forme de pilule

- Tous les boutons du site passent des **angles droits** à une **pilule** (bords en demi-cercle), avec un **contour de 2 px** au lieu de 1 px : « Commencer » (accueil), « Retour » et « Suivant » (questionnaire), « Surprenez-moi » (carte), « Modifier mes choix » (résultats).
- Trois variables dans `main.css`, utilisées par tous les boutons : `--button-radius` (999 px, pour que les bords soient toujours en demi-cercle, quelle que soit la hauteur du bouton), `--button-border` (2 px) et `--button-padding` (12 px en haut, 8 px en bas, 20 px sur les côtés, au lieu de 16 et 24 : les boutons étaient trop gros). Il y a 2 px de plus en haut qu'en bas parce que Frutiger laisse plus de place au-dessus des lettres qu'en dessous : avec une marge égale, le texte paraissait trop haut dans la pilule. Pour changer le style de tous les boutons, il suffit de modifier ces trois lignes.
- Les liens texte (« Toutes les activités », « Fermer »…) ne changent pas : ce sont des liens, pas des boutons.
- 🌱 Aucun poids en plus : du CSS, pas d'image.
- ♿ Le contour de focus au clavier suit l'arrondi du bouton.
- Fichiers : `app/assets/css/main.css`, `HomeHero.vue`, `QuestionnaireModal.vue`, `QuestionnaireStepDestination.vue`, `pages/resultats.vue`, `DESIGN.md`.
- ⚠️ À faire : mettre à jour le composant `Button` dans Figma. Les boutons de la branche `export-sejour` (panier) devront aussi passer en pilule.

### Liens « Toutes les activités / régions… » en pilule sans fond

- Les liens soulignés au bout des sections (« Toutes les activités », « Toutes les régions », « Tout l'agenda », « Voir tout ») prennent la **même forme que les boutons** (pilule, contour 2 px, même taille), mais **sans fond**.
- Le contour utilise `currentColor`, c'est-à-dire la couleur du texte. Il est noir sur fond clair et devient blanc tout seul dans la section Agenda (fond noir), sans règle CSS en plus. Au survol, le texte et le contour changent de couleur ensemble (rouge sur fond clair, gris clair sur fond noir).
- ♿ La zone cliquable fait maintenant au moins 44 px de haut grâce à la marge intérieure. L'ancienne astuce (un `::after` invisible qui agrandissait la zone) n'est plus nécessaire et a été retirée.
- Fichier : `app/components/TextLink.vue` (un seul composant pour les 4 liens).
- ⚠️ Les liens texte des listes (« Site de l'hôtel », « Voir ») ne changent pas : ce sont des liens dans une ligne, pas des boutons de section.

### Résultats : des icônes à la place des vignettes photo

Reprend la nouvelle version de la maquette (*v2 — 09 Résultats*, composant *Icônes activités*).

- Chaque activité a maintenant une **icône de son type**, à gauche du titre et toujours visible : marche, randonnée, glacier, téléphérique, train de montagne, musée (et aussi bains et bateau, pas encore utilisées). Les **vignettes photo au survol sont supprimées**.
- Nouveau composant `app/components/ActivityIcon.vue`, avec le même nom que le composant Figma. On lui donne le nom de l'icône : `<ActivityIcon name="glacier" />`.
  - Les tracés viennent de l'export SVG de Figma. Les 8 icônes y sont côte à côte, alors chaque icône a son propre `viewBox` (la « fenêtre » de 32 × 32 px qui la montre) au lieu de recalculer toutes les coordonnées.
  - `stroke="currentColor"` : le trait prend la couleur du texte.
- **Au survol** (ou au clavier), l'icône passe en **rouge suisse**, comme dans la maquette. Grâce à `currentColor`, une seule ligne de CSS suffit (`color`), sans deuxième version de l'icône.
- `app/data/resultats.js` : champ `icon` à la place de `image` pour chaque activité.
- Le petit texte au-dessus de la liste (« Aucune image au chargement, vignette au survol ») est supprimé. Écart avec la maquette, qui affiche « Icônes légères, aucune photo chargée ».

### 🌱 Choix d'écoconception

- Les icônes sont écrites **directement dans le HTML** (SVG en ligne) : **aucune requête** en plus.
- Poids des 7 icônes : **4,5 Ko** dans la page, **0,8 Ko une fois compressées**. Avant, chaque vignette WebP pesait 1,3 à 1,9 Ko, plus une requête à chaque survol (mais rien sur mobile).
- Les 3 vignettes de 120 × 80 px ne sont plus générées par `npm run generate`.
- SVG seulement pour des formes simples, comme le demande la règle du projet : ce sont des pictogrammes de quelques traits, pas des photos vectorisées.

### ♿ Accessibilité

- Les icônes sont décoratives (`aria-hidden="true"`) : le titre de l'activité dit déjà ce que c'est, le lecteur d'écran ne les lit pas.

### Écarts avec la maquette

- Les en-têtes de colonnes « Canton » et « Détails » de la maquette ne sont pas encore codés.

### Boutons : une hiérarchie à deux niveaux, un seul survol

Avant, chaque bouton avait son propre style et son propre survol : fond noir, texte rouge, rouge doux, fond rouge… selon l'endroit.

- **Deux niveaux**, définis **une seule fois** dans `main.css` (classes `.button`, `.button--primary`, `.button--secondary`) :
  - **Principal** (rempli) : l'action importante de l'écran. « Suivant » / « Voir les activités » en noir, « Commencer » en blanc (sur la photo, un bouton noir se verrait mal).
  - **Secondaire** (contour, sans fond) : « Retour », « Surprenez-moi », « Modifier mes choix », « Toutes les activités », « Toutes les régions », « Tout l'agenda », « Voir tout ».
- **Même survol pour tous** : fond rouge suisse, texte blanc (contraste 4,97:1).
- Le contour des boutons secondaires utilise `currentColor` : noir sur fond clair, blanc dans la section Agenda (fond noir), sans règle en plus.
- Le bouton « Suivant » désactivé (rien de choisi) reste grisé et ne réagit pas au survol.
- 🌱 Moins de CSS : 5 copies du style de bouton (accueil, questionnaire, carte, résultats, liens de section) remplacées par un seul bloc. `TextLink.vue` n'a plus de CSS du tout. La variable `--ctx-link-hover`, qui ne servait plus, est supprimée.
- Fichiers : `main.css`, `HomeHero.vue`, `QuestionnaireModal.vue`, `QuestionnaireStepDestination.vue`, `TextLink.vue`, `pages/resultats.vue`, `DESIGN.md`.
- ⚠️ À mettre à jour dans Figma (composant `Button`, états *Hover*).

## 02.12.2026 — Page résultats : sélection et « Enregistrer », comme la maquette 09c / 09d

La page résultats suit maintenant la maquette Figma (écrans 09c et 09d). Cela remplace les boutons « + Ajouter » et la barre « Mon séjour » collée en bas, décrits dans l'entrée suivante.

### Ce qui change

- **Les cases n'apparaissent pas tout de suite.** Au départ, la liste est simple à lire, comme avant. Le bouton « **Choisir quoi enregistrer** » ouvre le *mode sélection* : une case ronde apparaît à gauche de chaque activité, hors du filet (cochée : rond noir avec une coche blanche), et le bouton devient « Enregistrer (3) ». « Annuler » décoche tout et cache les cases.
- En mode sélection, **un clic n'importe où sur la ligne coche ou décoche l'activité**, au lieu d'ouvrir sa page. Le `<label>` de la case couvre toute la ligne, par-dessus le lien : c'est du HTML et du CSS, sans JavaScript. Hors mode sélection, la ligne redevient un lien vers l'activité.
- Une activité cochée garde son **icône en rouge** (comme au survol), pour repérer d'un coup d'œil celles qu'on a gardées. Sélecteur CSS `:has(:checked)`, sans JavaScript.
- Si une sélection a été faite lors d'une visite précédente (enregistrée dans `localStorage`), la page s'ouvre directement en mode sélection pour la montrer.
- **En-tête** : deux boutons empilés à droite, de la même largeur.
  - « **Choisir quoi enregistrer** », puis « **Enregistrer (3)** » en mode sélection : bouton principal, désactivé tant que rien n'est coché.
  - « **Modifier mes critères** » : bouton secondaire (avant « Modifier mes choix »).
- Dessous, « **3 activités sélectionnées** » en rouge. Quand rien n'est coché, c'est l'aide « Cochez les activités à garder », en gris.
- **En-têtes de colonnes** « Canton » et « Détails » au-dessus de la liste, avec un filet plus foncé. La colonne n'affiche plus que le canton (« Grisons » au lieu de « Grisons · Engadine ») : nouveau champ `canton` dans `app/data/resultats.js`. `place` reste utilisé dans le mail.
- **Pied de liste** : « Voir tout » à gauche, « **Annuler** » à droite, seulement en mode sélection. « Voir tout » reste un bouton secondaire (`TextLink`), comme les liens de fin de section de l'accueil, alors que dans la maquette c'est du texte seul : on garde la cohérence du site.
- **Fenêtre « Votre parcours est prêt »** (maquette 09d), ouverte par « Enregistrer » :
  - « Télécharger le PDF » ouvre la fenêtre d'impression, où l'on choisit « Enregistrer en PDF » ;
  - « ou recevez-le par e-mail » : un champ e-mail et « Envoyer ». Le logiciel de mail s'ouvre avec l'adresse, l'objet et le texte déjà remplis, y compris le lien vers la page de chaque activité.
- Supprimés : la barre « Afficher Liste / Carte / Programme » (pas dans la maquette, et « Carte » et « Programme » n'existaient pas), les boutons « + Ajouter » et la barre collée en bas.

### 🌱 Écoconception

- La fenêtre est un **`<dialog>` natif** du navigateur. `showModal()` gère seul le fond grisé, la touche Échap et le focus : aucune librairie de modale. Le bouton « Fermer » est un `<form method="dialog">`, qui marche sans code.
- **Pas de serveur d'envoi de mail** : le bouton « Envoyer » ouvre un lien `mailto:`. L'adresse n'est ni envoyée au site, ni conservée (c'est écrit sous le champ).
- **Pas de librairie PDF** : le PDF est fait par le navigateur, à partir de la mise en page d'impression en CSS. On n'imprime que les activités cochées.
- La case ronde est la vraie case à cocher HTML, redessinée en CSS (`appearance: none`). La coche est faite avec deux bordures tournées, sans image ni icône.
- Le CSS du panier est remplacé, pas ajouté. Les boutons utilisent les classes `.button` de `main.css`.

### ♿ Accessibilité

- Chaque case a un `<label>` lu par les lecteurs d'écran, par exemple « Garder Glacier de Morteratsch dans mon parcours, case cochée ». Elle marche au clavier (Tab puis Espace), avec un contour de focus rouge.
- La case est au-dessus du lien de la ligne : cocher n'ouvre pas la page de l'activité.
- « 3 activités sélectionnées » est dans une zone `aria-live`, lue à chaque changement.
- Dans la fenêtre :
  - le focus va sur « Fermer » ;
  - Échap ferme la fenêtre ;
  - le champ e-mail a un vrai `<label>`, `type="email"` et `autocomplete="email"`.
- « Annuler » est lu « Annuler la sélection ».
- Les en-têtes « Canton / Détails » sont cachés aux lecteurs d'écran (`aria-hidden`) : chaque ligne se lit déjà seule.

### Vérifié

- Desktop : pas de case au départ ; « Choisir quoi enregistrer » les fait apparaître ; avec 3 activités cochées, « Enregistrer (3) » et « 3 activités sélectionnées » en rouge, et la fenêtre s'ouvre ; « Annuler » cache les cases et vide la sélection.
- Mobile (390 px) : les cases restent à gauche, les en-têtes de colonnes sont cachés, et les boutons prennent toute la largeur.

### Écarts avec la maquette

- La maquette affiche « Télécharger le PDF (45 ko) ». Le poids n'est pas affiché, car c'est le navigateur qui crée le PDF : on ne le connaît pas à l'avance. Une petite phrase explique « Enregistrer en PDF ».
- La maquette n'affiche rien quand aucune activité n'est cochée. Ici, en mode sélection, l'aide « Cochez les activités à garder » s'affiche, pour qu'on comprenne à quoi servent les cases.
- Dans la maquette 09c, les cases sont visibles directement. Ici, il faut d'abord cliquer sur « Choisir quoi enregistrer » (choix de lisibilité). À reporter dans Figma.
- Fichiers : `app/pages/resultats.vue`, `app/data/resultats.js`.

### « Où dormir » : même présentation que les activités

- Les noms d'hôtel passent en style **H3**, comme les titres d'activité. Les lignes ont la même marge (24 px) et sont centrées verticalement.
- Le titre de la section devient « **Quelques hôtels dans la région** » (avant « Où dormir, près de ces activités ») : plus court, et il dit simplement ce que contient la liste. Il reste en style **H3** (32 px). En H2, il était aussi grand que le titre de la page (« 12 activités… ») et ressemblait à un titre principal. Le fond gris de la section suffit à la séparer de la liste.
- **Survol / clavier comme les activités** : les deux filets de la ligne passent en noir et « Site de l'hôtel » est souligné. Toute la ligne est cliquable. Pas d'icône.
- À l'impression, l'adresse du site s'écrit toujours après le lien.
- Le Rigi prend l'icône « montagne » (celle du glacier) au lieu du train.

## 02.12.2026 — « Mon séjour » : panier d'activités et export

Sur la page résultats, on peut maintenant **choisir** ses activités parmi les suggestions, puis **exporter** son séjour (impression, PDF ou mail). C'est comme un panier : on ajoute, on retire, et seul ce qui est choisi est exporté.

### Comment ça marche

- **Bouton « + Ajouter »** sur chaque activité. Une fois cliqué, il devient « ✓ Ajoutée » (fond noir).
- **Barre « Mon séjour »** en bas de la liste. Elle reste collée en bas de l'écran pendant qu'on fait défiler la liste et affiche le nombre d'activités choisies. Dès qu'il y en a une, deux boutons apparaissent :
  - **Imprimer ou PDF** : ouvre la fenêtre d'impression du navigateur, où l'on peut choisir « Enregistrer en PDF ».
  - **M'envoyer par mail** : ouvre le logiciel de mail avec l'objet et le texte déjà remplis (activités choisies, plus les hôtels si on a demandé un hébergement).
- **Mémorisation** : la liste est enregistrée dans le navigateur (`localStorage`, clé `sejourActivities`). Si on revient sur la page, les activités sont toujours cochées. La future page d'une activité pourra utiliser la même clé pour son propre bouton « Ajouter ».

### Fichiers

| Fichier | Rôle |
|---|---|
| `app/pages/resultats.vue` | Bouton « Ajouter » (`.activity-row__toggle`), barre `.export-bar`, texte du mail, styles d'impression |

### 🌱 Choix d'écoconception

- **Pas de librairie PDF** (par exemple jsPDF pèse environ 350 Ko) : c'est le navigateur qui fait le PDF, à partir de la page imprimée. **0 Ko** en plus.
- **Pas d'envoi de mail par le site** : il faudrait un serveur et un service d'envoi. Le lien `mailto:` utilise le logiciel de mail de la personne. On ne collecte **aucune adresse e-mail**.
- **Mise en page imprimée en CSS** (`@media print`) :
  - on n'imprime que le titre « Mon séjour en Suisse », les activités ajoutées et les hôtels ;
  - l'en-tête, le pied de page, les boutons et les vignettes sont cachés ;
  - noir sur blanc, sans le fond gris de la section des hôtels, pour économiser l'encre ;
  - une activité n'est jamais coupée entre deux pages.
- **Le tri à l'impression est fait en CSS, sans JavaScript** (`:has(:checked)`). Si rien n'est coché et qu'on imprime avec Ctrl+P, toute la liste est imprimée plutôt qu'une page vide.
- **Poids** : la page HTML passe de **18,8 à 25,1 Ko** (avant compression), à cause des 7 boutons et des styles. Le JavaScript et le CSS du site passent de **315,5 à 320,9 Ko** (+5,4 Ko avant compression). Aucune requête en plus.

### ♿ Accessibilité

- Chaque bouton « Ajouter » est une **vraie case à cocher HTML**, cachée visuellement, avec un `<label>`. Le lecteur d'écran lit « Ajouter Glacier de Morteratsch à mon séjour, case cochée / non cochée ». Les textes « + Ajouter » et « ✓ Ajoutée » sont seulement visuels.
- Elle marche au **clavier** (Tab puis Espace). Le contour de focus rouge est mis sur tout le bouton.
- Le bouton est **au-dessus du lien** de la ligne : cliquer sur « Ajouter » n'ouvre pas la page de l'activité.
- Le nombre d'activités (« 3 activités dans mon séjour ») est dans une zone `aria-live` : il est lu à chaque ajout.
- Testé en desktop (1440 px) et en mobile (le bouton passe sous les infos de l'activité).

### Écarts avec la maquette et reste à faire

- ⚠️ **Pas dans la maquette Figma** : le bouton « Ajouter » et la barre « Mon séjour » sont à dessiner dans Figma.
- Les liens des hôtels sont encore fictifs (`#`) : ils sont cachés à l'impression tant qu'ils n'ont pas de vraie adresse.
- Ajouter le bouton « Ajouter à mon séjour » sur la page d'une activité (branche `9-page-activité`), avec la même clé `sejourActivities`.
- Plus tard : la vue « Programme » pourrait ranger le séjour par jour.
- Sur mobile, la barre collée en bas prend de la place : à vérifier dans Figma.
- Mise à jour après la fusion avec `main` : les boutons du panier utilisent les classes `.button` de `main.css`. « Imprimer ou PDF » est un bouton principal (rempli), « M'envoyer par mail » et « + Ajouter » sont des boutons secondaires (contour), « ✓ Ajoutée » est rempli en noir. La vignette photo est remplacée par l'icône de l'activité, comme sur `main`.

## 02.12.2026 — État des lieux du code et corrections

Photo du projet après les fusions de la PR #7 (page résultats, le 01.12) et de la PR #8 (polices, le 02.12) : ce qui existe et ce que ça pèse. La relecture a fait ressortir six petits défauts, corrigés dans la foulée (voir « Corrections » plus bas).

### Les pages

| Adresse | Fichier | Contenu |
|---|---|---|
| `/` | `app/pages/index.vue` | Accueil : hero, *Par envie*, *Ce week-end*, *Explorer la Suisse*, *Agenda*, pied de page. |
| `/?questionnaire` | `app/components/QuestionnaireModal.vue` | Le questionnaire en 7 étapes. Ce n'est pas une page : c'est un pop-up ouvert sur l'accueil. |
| `/resultats` | `app/pages/resultats.vue` | Résultats : liste d'activités, et *Où dormir* si on a demandé un hébergement. |

`app/app.vue` ne contient que `<NuxtPage />` (la page en cours) et `<NuxtRouteAnnouncer />`, qui annonce le changement de page aux lecteurs d'écran.

### Le parcours d'un visiteur

1. **Accueil** : il tape son lieu de départ, clique sur une envie ou sur un canton.
2. **Questionnaire** : l'adresse reçoit `?questionnaire` et le pop-up s'ouvre. Les réponses restent dans le navigateur, sans requête entre les étapes.
3. **Fin du questionnaire** : les réponses sont enregistrées dans `localStorage`, puis on arrive sur `/resultats`.
4. **Résultats** : la page relit les réponses. L'onglet *Organiser mon séjour* apparaît dans le menu et permet d'y revenir.

### Les composants (17)

| Groupe | Composants |
|---|---|
| Structure du site | `SiteHeader`, `SiteFooter`, `BrandMark`, `LogoMark` |
| Accueil | `HomeHero`, `SectionHeading`, `EnvieLink`, `ActivityCard`, `CantonMap`, `InfoRow`, `TextLink` |
| Questionnaire | `QuestionnaireModal`, `QuestionnaireProgress`, `QuestionnaireStepDepart`, `QuestionnaireStepDestination`, `QuestionnaireChoices`, `QuestionnaireAnswer` |

Seuls les composants de structure et `TextLink` servent sur les deux pages. Les lignes de la page résultats (`ActivityListRow`, `HotelRow`) ne sont pas encore des composants : elles sont écrites dans `resultats.vue`.

### Les données et les fichiers statiques

| Fichier | Contenu |
|---|---|
| `app/data/home.js` | Envies, activités, agenda et noms des 26 cantons de l'accueil |
| `app/data/questionnaire.js` | Questions, aides et réponses des 7 étapes |
| `app/data/gares.js` | 19 gares avec leurs coordonnées |
| `app/data/resultats.js` | 7 activités et 3 hôtels |
| `app/assets/css/main.css` | Variables du design system et les trois `@font-face` (5,0 Ko) |
| `app/assets/cantons.svg` | Carte des cantons (41,8 Ko), utilisée par l'accueil et par le questionnaire |
| `public/images/` | 4 photos JPEG sources (395 Ko) et l'affiche du questionnaire en WebP (34 Ko) |
| `public/fonts/` | 3 polices `woff2` (43,6 Ko) |

Toutes les données sont **fictives** et écrites dans le code : il n'y a ni base de données ni API.

### 🌱 Ce que pèse le site

Mesuré sur le site généré (`npm run generate`, sans erreur) : **62 fichiers, 1,58 Mo** en tout. Un visiteur n'en télécharge qu'une petite partie.

| Première visite | Accueil (ordinateur) | Résultats |
|---|---|---|
| HTML | 78,1 Ko (23,8 Ko compressé) | 18,8 Ko (4,0 Ko compressé) |
| CSS | 3,0 Ko (1,1 Ko compressé) | 3,0 Ko (1,1 Ko compressé) |
| JavaScript, 5 fichiers | 277,7 Ko (106,1 Ko compressé) | 216,9 Ko (82,4 Ko compressé) |
| Polices, jusqu'à 3 fichiers | 43,6 Ko | 43,6 Ko |
| Images au chargement | 1 photo : 116,0 Ko | **0** |
| **Total transféré** | **≈ 291 Ko** | **≈ 131 Ko** |
| **Requêtes** | **≈ 12** | **≈ 11** |

- **Sur téléphone**, la photo du hero pèse entre 20,3 et 28,9 Ko au lieu de 116 Ko : l'accueil descend à environ **200 Ko**.
- Les 3 photos des cartes de l'accueil (8 à 11 Ko chacune) ne sont chargées qu'en descendant dans la page.
- **Le JavaScript est le poste le plus lourd** : 82 Ko compressés sur la page résultats, soit **63 %** du poids de la page, alors qu'elle ne s'en sert que pour relire deux valeurs dans `localStorage`. C'est le code de Vue et de Nuxt, chargé sur chaque page.
- Le HTML de l'accueil est lourd (78 Ko) parce qu'il contient la carte des cantons en SVG (42 Ko).
- Les photos JPEG d'origine sont copiées sur le serveur (395 Ko) mais aucune page ne les appelle : les visiteurs ne reçoivent que les versions WebP.

⚠️ Ces chiffres sont **calculés à partir des fichiers générés** (compression gzip), pas mesurés dans un navigateur. Ils ne remplacent pas la mesure EcoIndex, qui reste à faire.

### ♿ Accessibilité

- Un seul `<h1>` sur chaque page (vérifié dans le HTML généré).
- Langue de la page déclarée (`lang="fr"` dans `nuxt.config.js`).

### 🔧 Corrections

| Fichier | Problème | Correction |
|---|---|---|
| `app/components/SiteHeader.vue` | L'onglet *Activités* était marqué « page en cours » à la main (`active: true`). Un lecteur d'écran l'annonçait donc comme la page actuelle sur **toutes** les pages, même l'accueil. | Le marquage à la main est retiré. Nuxt ajoute tout seul `aria-current="page"` et la classe `router-link-exact-active` sur le lien de la vraie page. Les onglets sont estompés (65 %), sauf celui de la page en cours, qui est rouge. |
| `app/components/SiteHeader.vue` · `HomeHero.vue` · `resultats.vue` | Le bouton *Organiser mon séjour* de l'en-tête (option `showCta`) était désactivé sur les deux pages : il n'était affiché nulle part. | Option et lien supprimés. Rien ne change à l'écran. Le questionnaire s'ouvre toujours par le hero, les envies, la carte et *Modifier mes choix*. |
| `app/components/SiteHeader.vue` | Une espace manquait entre deux attributs (`:inverse="inverse"class=…`) et un commentaire était sur la mauvaise ligne. | Espace ajoutée, et un commentaire explique l'option `inverse`. |
| `app/components/QuestionnaireModal.vue` | Les deux lignes `localStorage.setItem(…)` se terminaient par une virgule. En JavaScript, la virgule enchaîne plusieurs instructions en une seule : le code marchait, mais il était trompeur à lire. | Une instruction par ligne, avec un commentaire qui explique pourquoi on enregistre les réponses. |
| `app/assets/hero-trace.svg` | Fichier de 60 Ko qui n'était plus utilisé par aucune page. | Supprimé. Il n'était pas envoyé aux visiteurs : c'est du rangement, sans effet sur l'éco-score. |
| `app/components/EnvieLink.vue` | Sur l'accueil, les six liens *Par envie* étaient annoncés comme « page en cours » aux lecteurs d'écran. Leur adresse (`/?questionnaire&envie=nature`) pointe vers l'accueil, et Nuxt ne regarde pas ce qui suit le `?` pour décider si un lien mène à la page en cours. | L'adresse ne change pas : `questionnaire` ouvre le pop-up et `envie` coche l'envie à l'avance. On ajoute `aria-current-value="false"` sur le `<NuxtLink>`, pour qu'il n'annonce plus ces liens comme la page en cours. |

- **Écoconception** : aucun effet mesurable sur le poids des pages (du code mort en moins).
- **Accessibilité** : vérifié dans le HTML généré. L'onglet *Activités* n'est plus annoncé comme page en cours, ni sur l'accueil ni sur les résultats. Sur l'accueil, seul le logo (qui mène bien à l'accueil) garde cette annonce : les liens *Par envie* ne l'ont plus.
- **Écart avec la maquette** : sur l'accueil, les trois onglets sont maintenant estompés. Avant, *Activités* était plus clair que les autres.
- `npm run generate` passe sans erreur (35 routes). Rendu à contrôler dans le navigateur, en ordinateur et en mobile.

### Reste à faire

- [x] Page activité (`/activites/…`), branche `9-page-activité` *(voir l'entrée « Page activité »)*
- [ ] Pages encore en 404 : activités, régions, recherche, agenda, pages du pied de page, autres langues (liste dans `nitro.prerender.ignore`)
- [ ] Relier les résultats aux réponses du questionnaire
- [ ] Mesurer les deux pages avec EcoIndex, avant et après les polices

## 02.12.2026 — Polices dans le projet

Avant, aucune police n'était chargée : on ne voyait Venus+ Carrare et Frutiger que si elles étaient installées sur l'ordinateur. Les visiteurs voyaient Segoe UI, Helvetica ou Arial.

### Fichiers

| Fichier | Rôle |
|---|---|
| `public/fonts/venus-carrare-regular.woff2` | Titres (licence libre SIL OFL) |
| `public/fonts/venus-carrare-LICENSE.txt` | La licence OFL, qui doit accompagner la police quand on la distribue |
| `public/fonts/frutiger-regular.woff2` | Texte courant |
| `public/fonts/frutiger-bold.woff2` | Texte en gras (étiquettes, légendes) |
| `app/assets/css/main.css` | Les trois `@font-face` |
| `DESIGN.md` | Note sur les polices mise à jour |

### 🌱 Choix d'écoconception

| Police | Fichier d'origine | Après conversion |
|---|---|---|
| Venus+ Carrare Regular | 24,2 Ko (.otf) | **13,0 Ko** |
| Frutiger Regular | 36,9 Ko (.ttf) | **15,6 Ko** |
| Frutiger Bold | 35,9 Ko (.ttf) | **15,0 Ko** |
| **Total** | 97,0 Ko | **43,6 Ko** (−55 %) |

- **Format `woff2`** : le format de police le plus compressé.
- **Subset** : seulement les caractères latins et la ponctuation française (accents, « », ’, –, …, €, espace fine). Les autres alphabets sont retirés.
- **Seulement 3 fichiers** : une graisse pour les titres, deux pour le texte. Les styles en 500 utilisent le Regular, ceux en 600 le Bold, au lieu de charger des graisses en plus.
- **`font-display: swap`** : le texte s'affiche tout de suite avec une police système, puis change de police quand le fichier est arrivé.
- **Coût** : jusqu'à **3 requêtes et 43,6 Ko** en plus par visite (une seule fois, ensuite le navigateur les garde en cache). Avant : 0 requête, 0 Ko.
- Conversion faite avec `pyftsubset` (fonttools), lancé ponctuellement avec `uvx` : ce n'est **pas** une dépendance du projet.

### ♿ Accessibilité

- Grâce à `swap`, le texte reste lisible pendant le chargement (pas de texte invisible).

### Reste à faire

- ⚠️ **Frutiger est sous licence payante.** OK pour un projet d'école, mais à remplacer par une police système si le site était publié.
- Mesurer l'EcoIndex avec les polices pour voir l'effet sur la note.

## 01.12.2026 — Page résultats (« Organiser mon séjour »)

Codée à partir de l'écran *Parcours — 09b* (résultats en vue liste) de Figma. Branche `6-correction-minimes`, fusionnée dans `main` le 01.12 (PR #7), avec les corrections pour tablette de l'entrée suivante.

### Comment ça marche

- **Arrivée sur la page** : à la fin du questionnaire, les réponses sont enregistrées dans le navigateur (`localStorage`), puis on arrive sur `/resultats`.
- **Deux valeurs enregistrées** : `questionnaireDone` (« oui », pour afficher l'onglet) et `questionnaireAnswers` (toutes les réponses). Les réponses sont aussi dans l'adresse, mais la page ne lit que `localStorage`.
- **Onglet « Organiser mon séjour »** : il n'apparaît dans le menu qu'une fois le questionnaire terminé, et ramène à cette page. Il est rouge quand on est sur la page.
- **« Modifier mes choix »** rouvre le questionnaire sur l'accueil.
- **Section « Où dormir »** : elle n'est ajoutée à la page que si on a répondu « Oui » à l'hébergement.
- **En-tête en noir** : `SiteHeader` a une nouvelle option `inverse` (blanc sur photo par défaut, noir sur fond clair).

### Fichiers

| Fichier | Rôle |
|---|---|
| `app/pages/resultats.vue` | La page. Tout y est écrit pour l'instant, en deux blocs qui portent le nom des composants Figma (`.activity-row` = `ActivityListRow`, `.hotel-row` = `HotelRow`) pour pouvoir les sortir en composants plus tard. |
| `app/data/resultats.js` | Les 7 activités et les 3 hôtels de la maquette (données fictives). |
| `app/components/SiteHeader.vue` | Onglet affiché après le questionnaire, option `inverse`, onglet de la page en cours en rouge. |
| `app/components/SiteHeader.vue` (mobile) | Le texte du menu déroulant est forcé en blanc : son fond est noir, et avec l'en-tête en noir il serait devenu illisible. |
| `app/components/QuestionnaireModal.vue` | Enregistre les réponses dans `localStorage` à la fin du questionnaire. |
| `nuxt.config.js` | `/resultats` retiré de `nitro.prerender.ignore` : la page existe, elle est maintenant générée. |
| `app/components/HomeHero.vue` | Retouche du champ *lieu de départ* : interligne de 1,1 à 1,4 et marge sous le texte de 10 à 5 px, pour que les lettres ne soient plus coupées. |

### 🌱 Choix d'écoconception

- **Aucune image au chargement de la page.** Les vignettes sont cachées et en `loading="lazy"` : le navigateur ne les télécharge que si on survole une ligne. Sur téléphone (pas de survol), elles ne sont jamais téléchargées.
- **Vignettes très légères** : 120 × 80 px en WebP, entre **1,3 et 1,9 Ko** chacune. Sur un écran à haute densité, le navigateur prend la version 240 × 160 px : **3,9 à 5,7 Ko**.
- **Seulement 3 vignettes** : 3 activités sur 7 ont une photo. Au pire, la page charge donc 3 images, soit moins de 16 Ko.
- **Poids de la première visite** : environ **131 Ko** en 11 requêtes, sans aucune image (détail dans l'entrée « État des lieux du code »).
- **Le survol est fait en CSS**, sans JavaScript.
- **Liste typographique** plutôt qu'une grille de photos : la page HTML pèse **19 Ko** (avant compression).
- **Hôtels** : liste de texte, sans photo ni widget de réservation, avec un lien vers le site de l'hôtel. Si on n'a pas demandé d'hébergement, ils ne sont pas dans la page du tout.
- **`localStorage` plutôt qu'un cookie** : les réponses restent dans le navigateur et ne sont pas envoyées au serveur à chaque requête.

### ♿ Accessibilité

- Un seul `<h1>`, puis les titres dans l'ordre (`<h2>` par section, `<h3>` par activité ou hôtel).
- Le lien de chaque activité est son **titre** (toute la ligne est cliquable). Le mot « Voir » est décoratif et caché aux lecteurs d'écran, pour éviter sept liens qui s'appellent tous « Voir ».
- Les liens « Site de l'hôtel » contiennent le nom de l'hôtel, lu par les lecteurs d'écran.
- La vignette apparaît aussi quand on arrive sur la ligne au clavier.

### ⚠️ Écarts avec la maquette et points ouverts

- **Données en dur** : le titre « 12 activités pour votre week-end » et la liste ne dépendent pas encore des réponses. Le titre annonce 12 activités alors que la liste en contient 7.
- **Sans questionnaire** : si on ouvre `/resultats` directement (lien partagé, autre navigateur), la page s'affiche quand même, sans la section *Où dormir*.
- **« Carte » et « Programme »** sont affichés mais ne sont pas des liens : ces vues n'existent pas.
- **Liens des hôtels** : `#` en attendant les vraies adresses.
- **En-tête** : la maquette le montre sur une seule ligne, avec « Organiser mon séjour » à côté de la langue. On a gardé la mise en page actuelle de `SiteHeader`.
- Les pages `/activites/…` n'existent pas encore.
- Vérifié à 1280 px et à 390 px. L'état au survol reste à contrôler dans le navigateur.

## 01.12.2026 — Questionnaire : affichage sur tablette

Branche `questionnaire-tablette`. Fusionné dans `main` le 01.12 avec la PR #7 (commit « modif minime »).

### Le problème

Entre 801 et 1080 px de large (tablette), le pop-up rétrécit avec l'écran, mais l'affiche gardait ses 380 px. Sur une tablette de 820 px, il ne restait qu'environ **310 px** pour la question et les réponses, soit moins que sur un téléphone. Les questions passaient sur deux ou trois lignes et les grandes réponses (56 px) n'avaient plus la place à côté de la colonne d'infos.

### Ce qui a été fait

Une règle CSS pour les écrans de 801 à 1080 px, dans deux fichiers :

| Fichier | Changement |
|---|---|
| `app/components/QuestionnaireModal.vue` | Affiche réduite de 380 à 260 px, marges du panneau de 48 à 32 px. Sur une tablette de 820 px, le texte passe d'environ 310 à **environ 460 px** de large. Le titre de la question utilise `text-wrap: balance` : s'il passe sur deux lignes, elles ont une longueur proche. |
| `app/components/QuestionnaireAnswer.vue` | Grandes réponses à 44 px (entre les 56 px de l'ordinateur et les 40 px du mobile), colonne d'infos de 170 à 140 px. |

### 🌱 Écoconception

- **Uniquement du CSS** : aucun JavaScript, aucune requête et aucune image en plus.
- L'affiche reste le même fichier WebP de 34 Ko, simplement affiché plus petit.

### ♿ Accessibilité

- Aucun changement dans le HTML : l'ordre des titres, le focus et le clavier fonctionnent comme avant.
- Les textes restent grands (44 px pour les réponses, 32 px pour la question).

### ⚠️ Points ouverts

- La maquette Figma n'a pas d'écran tablette : les tailles (260 px, 44 px) sont un choix de notre part, à valider en groupe.
- Rendu à vérifier dans le navigateur à 820 px et à 1024 px.

## 26.11.2026 — Questionnaire (pop-up en 7 étapes)

Branche `questionnaire`. Codé à partir de la rangée *Parcours — 02 à 08* de la page *Écrans* (Figma). Un commit par étape.

### Comment ça marche

- **Ouverture** : le pop-up s'ouvre quand l'adresse contient `?questionnaire`. Tous les points d'entrée y mènent :
  - le formulaire du hero : `/?questionnaire&depart=Lausanne&etape=2`, donc on arrive directement à l'étape 2 ;
  - les liens *Par envie* : `/?questionnaire&envie=nature`, l'envie est déjà cochée à l'étape 7 ;
  - le lien *Organiser mon séjour* de l'en-tête ;
  - un clic sur un canton de la carte *Explorer la Suisse* : `/?questionnaire&canton=VD`. La destination est alors déjà connue, donc **les deux premières questions sont inversées** : d'abord *Où aimeriez-vous aller ?* (le canton est déjà coché, on peut en ajouter), puis *D'où partez-vous ?*.
- **Fermeture** : *Fermer*, la touche Échap ou le bouton Retour du navigateur.
- **`<dialog>` natif** : le navigateur gère lui-même le focus, la touche Échap et le fond assombri. Aucune librairie de modale.
- **Les réponses restent dans le navigateur** pendant tout le questionnaire (un objet `answers` dans `QuestionnaireModal.vue`). **Aucune requête entre les étapes** : une seule à la fin, vers la page résultats, avec toutes les réponses dans l'adresse.

### Fichiers

| Fichier | Rôle |
|---|---|
| `app/components/QuestionnaireModal.vue` | Le pop-up : affiche, progression, question, *Retour* / *Suivant*. Garde toutes les réponses et choisit l'étape à afficher. |
| `app/components/QuestionnaireProgress.vue` | Les 7 segments et le compteur « 02 / 07 — Destination ». |
| `app/components/QuestionnaireStepDepart.vue` · `QuestionnaireStepDestination.vue` | Les réponses des étapes 1 et 2 (champ, carte), qui ont une forme à part. |
| `app/components/QuestionnaireChoices.vue` · `QuestionnaireAnswer.vue` | La liste de grandes réponses des étapes 3 à 7. |
| `app/data/questionnaire.js` | Les textes des 7 étapes : questions, aides, réponses. |
| `app/data/gares.js` | 19 grandes gares avec leurs coordonnées (pour « Utiliser ma position »). |

### Étapes

**1. Lieu de départ** (`QuestionnaireStepDepart.vue`)
- Champ *Ville ou gare*, pré-rempli si on vient du hero. Le focus est mis dedans à l'ouverture.
- *Utiliser ma position* : la position GPS est comparée aux 19 gares de `gares.js`, **directement dans le navigateur**. On n'appelle aucun service de géolocalisation externe (pas de requête, pas de données envoyées à un tiers).
- *Suivant* reste désactivé tant que le champ est vide. La touche Entrée passe à l'étape suivante.

**2. Destination** (`QuestionnaireStepDestination.vue`)
- Carte des 26 cantons : on clique sur un ou plusieurs cantons (survol en gris moyen, choisi en noir). Un deuxième clic enlève le canton.
- Sous la carte : les cantons choisis (« Grisons, Berne, Lucerne ») ou une aide.
- **Sur ordinateur**, le nom du canton survolé s'affiche dans une petite étiquette noire qui suit la souris. Elle est masquée sur les écrans tactiles (`@media (hover: none)`), où il n'y a pas de survol.
- *Peu importe, surprenez-moi* : vide la sélection et passe directement à l'étape suivante.
- La carte est dessinée avec Vue à partir du même fichier `cantons.svg` que l'accueil (lu ligne par ligne). Pas de nouveau fichier à télécharger.
- *Suivant* reste désactivé tant qu'aucun canton n'est choisi (ou *Peu importe*).

**3. Durée** (avec `QuestionnaireChoices.vue` et `QuestionnaireAnswer.vue`)
- *Une journée*, *1 à 3 nuits*, *4 nuits et +*, en grande liste typographique (composant Figma *Answer*) : gris par défaut, gris foncé au survol, noir quand choisi. Colonne d'infos à droite.
- Les étapes 3 à 7 ont toutes cette forme : un seul composant `QuestionnaireChoices` affiche la liste (un seul choix, ou plusieurs pour l'étape 7), au lieu de répéter le même code dans 5 fichiers.
- Les textes des 7 étapes (questions, aides, réponses) sont rangés dans `app/data/questionnaire.js`, séparés du code.

**4. Hébergement**
- *Oui* (proposez-moi des hôtels) ou *Non* (j'ai déjà où dormir).
- **Question sautée pour « Une journée »** : pas de nuit, donc pas d'hôtel. Le compteur passe alors de 7 à 6 étapes (`visibleSteps` dans `QuestionnaireModal.vue`).
- La réponse n'est envoyée aux résultats que si la question a été posée. Sans *Oui*, la page résultats n'affichera aucun hôtel.

**5. Budget**
- *Petit* (moins de 100 CHF), *Moyen* (100 à 300 CHF), *Confort* (plus de 300 CHF), par personne, transport compris.

**6. Avec qui**
- *Seul·e*, *En couple*, *Entre amis*, *En famille*, pour proposer des activités adaptées.

**7. Envies**
- *Nature*, *Sport*, *Culture*, *Gastronomie*, *Bien-être*, *Événements* : **plusieurs choix possibles** (cases à cocher), et l'étape est **facultative**.
- Si on vient d'un lien *Par envie* de l'accueil, l'envie est déjà cochée (mêmes valeurs que dans `home.js`).
- Le bouton devient **Voir les activités** et envoie toutes les réponses à la page résultats, en une seule fois, dans l'adresse :
  `/resultats?depart=Lausanne&cantons=GR,BE&duree=1-3-nuits&hebergement=oui&budget=moyen&avecQui=couple&envies=nature,culture`

### 🌱 Choix d'écoconception

| Choix | Effet |
|---|---|
| Pop-up sur la page d'accueil | Pas de nouvelle page à charger pour commencer le questionnaire. |
| Aucune requête entre les étapes | Tout se passe dans le navigateur, une seule requête à la fin. |
| Affiche en WebP | 69 Ko (JPEG) → **34 Ko**. Chargée seulement à l'ouverture du pop-up, puis gardée pour toutes les étapes. |
| Pas d'affiche sur mobile | Masquée, et grâce à `loading="lazy"` le navigateur ne la télécharge même pas. |
| Gare la plus proche calculée localement | Aucun appel à une API de géolocalisation. |
| Hébergement seulement si utile | Pour une journée, la question n'est pas posée. Avec *Non*, aucune offre d'hôtel ne sera chargée : ni API de réservation, ni widget tiers (parmi les scripts les plus lourds d'un site touristique). |
| Carte SVG réutilisée | La carte de la destination vient du même fichier que celle de l'accueil (≈16 Ko compressé), au lieu d'une carte 3D interactive. |

### ♿ Accessibilité

- `<dialog>` : le focus reste dans le pop-up, Échap le ferme.
- La question de chaque étape est un titre `<h2>` qui sert de nom au pop-up pour les lecteurs d'écran.
- Champ avec un vrai `<label>`. Les messages de « Utiliser ma position » sont annoncés (`aria-live`).
- Carte : chaque canton est une **case à cocher** pour les lecteurs d'écran (`role="checkbox"`, nom du canton, coché ou non). Au clavier : Tab pour passer d'un canton à l'autre, Espace ou Entrée pour cocher. Le canton qui a le focus est entouré en rouge, **au clavier seulement** : au clic, le navigateur n'affiche plus de cadre rectangulaire autour du canton (idem sur la carte de l'accueil).
- Réponses : ce sont de vrais boutons radio (ou cases à cocher), cachés visuellement. Flèches du clavier pour changer de réponse, et la réponse qui a le focus est entourée en rouge.
- À chaque changement d'étape, le **focus va sur la nouvelle question** : un lecteur d'écran l'annonce tout de suite.

### ⚠️ Écarts avec la maquette et points ouverts

- **Affiche en `<img>` et pas en `<NuxtImg>`** : le pop-up n'existe que dans le navigateur, donc Nuxt Image ne voyait pas l'image pendant `nuxt generate` (elle aurait été en 404). Le WebP a été converti une fois avec `sharp` et rangé dans `public/images/`.
- **Compteur des étapes 6 et 7** : la maquette affiche « Durée du séjour » (copier-coller). Le code affiche *Avec qui* et *Envies*.
- **« Voir les 12 activités »** dans la maquette : le code affiche *Voir les activités*, car il n'y a pas encore de vraies données pour compter les résultats.
- **Mobile** : le pop-up passe en plein écran, sans l'affiche, et les réponses passent de 56 à 40 px.
- **Sans JavaScript**, le pop-up ne peut pas s'ouvrir.
- `/resultats` n'existe pas encore (ajouté à `nitro.prerender.ignore`) : *Voir les activités* mène pour l'instant à une 404.

### À faire ensuite

- [x] Page résultats, qui n'affiche *Où dormir* que si `hebergement=oui` *(faite le 01.12 : elle lit les réponses dans `localStorage` et pas dans l'adresse, voir l'entrée « Page résultats »)*
- [ ] Tester le questionnaire avec un lecteur d'écran (NVDA ou VoiceOver)

## 26.11.2026 — Page d'accueil

Branche `accueil`. Codée à partir de la maquette Figma *Accueil — complète*.

### Structure

| Fichier | Rôle |
|---|---|
| `app/pages/index.vue` | La page : hero, *Par envie*, *Ce week-end*, *Explorer la Suisse*, *Agenda*, pied de page |
| `app/assets/css/main.css` | Fondations du design system en variables CSS : couleurs, espacements, styles de texte |
| `app/data/home.js` | Contenu de la page (envies, activités, agenda, noms des 26 cantons) |
| `app/components/` | Un composant par composant Figma, avec les mêmes noms |

**Composants :** `HomeHero`, `SiteHeader`, `BrandMark`, `LogoMark`, `SectionHeading`, `TextLink`, `EnvieLink`, `ActivityCard`, `CantonMap`, `InfoRow`, `SiteFooter`.

Les sections alternent les fonds (blanc, `bg/muted`, blanc, ink), comme dans DESIGN.md. Les couleurs qui changent sur fond sombre (texte méta, filets) passent par des variables contextuelles (`--ctx-meta`, `--ctx-rule`) redéfinies par `.section--inverse`.

### Ce qui est interactif

- **Hero, variante « question » (CTA=Inline)** : on tape son lieu de départ puis *Commencer*. C'est un formulaire HTML natif (GET), qui **marche sans JavaScript**. Il ouvre `/questionnaire?depart=…&etape=2`, donc le questionnaire commence directement à l'étape 2. La variante bouton reste disponible avec `<HomeHero cta="button" />`.
- **Par envie** : chaque mot mène à `/questionnaire?envie=nature`, etc. Au survol ou au focus, le mot passe en rouge et le filet en noir, sans décaler la mise en page.
- **Cartes d'activité** : toute la carte est cliquable, et le titre se souligne au survol.
- **Carte des cantons** : survol **ou focus clavier** → le canton passe en noir, son nom et son nombre d'activités s'affichent à gauche (annoncés aux lecteurs d'écran). Clic ou Entrée → `/regions/vd`, etc.
- **En-tête mobile** : la navigation passe dans un menu `<details>`, **sans JavaScript**.

### 🌱 Choix d'écoconception

| Choix | Effet |
|---|---|
| **Aucune webfont** | Les polices de la maquette sont en tête de pile (utilisées si installées), sinon police système. 0 Ko de police à charger. |
| **Nuxt Image** (`@nuxt/image`) | Photos converties en **WebP** et déclinées en plusieurs tailles au moment de `nuxt generate`. Le navigateur ne télécharge que la taille adaptée à l'écran. |
| Photo du hero | 175 Ko (JPEG) → **116 Ko** en 1536 px, 20 à 29 Ko sur mobile. Préchargée (`fetchpriority="high"`), car c'est la seule image visible à l'ouverture. |
| Photos des cartes | 66 à 85 Ko (JPEG) → **8 à 11 Ko** en 352 px. Chargées seulement en arrivant à l'écran (`loading="lazy"`). |
| **Carte des cantons allégée** | L'export Figma dessinait chaque canton deux fois (forme + contour masqué). Un seul tracé par canton, contour en CSS : 90 Ko → **42 Ko**, soit **≈16 Ko compressé**. |
| **Logo en SVG inline** | Environ 200 octets, aucune requête. |
| **Voile du hero en CSS** | Le dégradé qui rend le texte lisible est fait en CSS, pas dans l'image. |
| **Site statique** | `nuxt generate` produit du HTML prêt à servir. |

### ♿ Accessibilité

- La phrase d'accroche du hero est le **titre principal (H1)**. Son apparence ne change pas, mais la page a maintenant un vrai H1.
- Champ du hero avec un vrai `<label>`, et formulaire bloqué si le champ est vide.
- Liens texte : zone cliquable agrandie à 44 px sans changer la mise en page.
- Focus clavier visible partout (contour rouge).
- Les animations de survol sont coupées si le système demande moins d'animations.

### ⚠️ Écarts avec la maquette et points ouverts

- **Trait blanc du hero** (calque `Vector 3`) : retiré à la demande. Le fichier `app/assets/hero-trace.svg` est gardé mais pas utilisé *(supprimé le 02.12)*.
- **Carte des cantons** : aucun canton n'est sélectionné au chargement, comme le dit la description du composant CantonInfo. La maquette montre Vaud en exemple.
- **« Tout l'agenda »** est souligné comme les autres liens (l'instance Figma avait perdu son soulignement).
- **Rendu des titres** : la police système (Segoe UI sous Windows) remplace Inter, la police de secours des maquettes. Le rendu est donc un peu différent.
- **Données fictives** : nombres d'activités, agenda et nombres par canton sont des exemples.
- **Pages pas encore créées** : questionnaire, activités, régions, recherche, agenda, pages du pied de page et autres langues. Les liens mènent à une 404 pour l'instant. Ils sont exclus du pré-rendu dans `nuxt.config.js` : **à retirer de la liste au fur et à mesure**.
- **Carte en double** : pour rester interactive, la carte est à la fois dans le HTML et dans le JavaScript (≈16 Ko compressés de plus).
- **Nuxt Image** : le format WebP se règle sur chaque `<NuxtImg>` (`format="webp"`), pas dans la config. Les tailles d'écran doivent être écrites avec un préfixe (`600:50vw`) : la notation courte `sizes="100vw"` génère des images de 1×1 px.

### À faire ensuite

- [x] Questionnaire (pop-up, 7 étapes), qui lit `depart`, `etape` et `envie` dans l'URL *(voir l'entrée « Questionnaire »)*
- [ ] Pages résultats et activité *(résultats : faite le 01.12 · activité : à faire)*
- [ ] Vraies données (activités, cantons, agenda)
- [ ] Mesurer la page (EcoIndex, poids, requêtes) pour le compteur du pied de page
