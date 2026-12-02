# 📓 Journal d'implémentation

> Ce qui a été codé, et pourquoi. Voir aussi [le concept](CONCEPT.md) · [le design](DESIGN.md).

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
| `app/components/ActivityListRow.vue` | **Nouveau composant** : la ligne d'activité (titre, lieu, durée / prix, *Voir*). Elle était écrite dans `resultats.vue`. Elle sert maintenant à deux endroits (résultats et *À combiner avec*), donc elle devient un composant. |
| `app/pages/resultats.vue` | Utilise `ActivityListRow` : 110 lignes de HTML et de CSS en moins. La note au-dessus de la liste devient « Liste sans image ». |
| `app/data/resultats.js` | Les photos des activités sont retirées : plus de vignette au survol. |
| `public/cantons-locator.svg` | La carte de situation : la carte des cantons, avec ses couleurs écrites dans le fichier. |
| `nuxt.config.js` | `/activites/glacier-morteratsch` est maintenant généré. Les activités sans fiche sont listées une par une dans `nitro.prerender.ignore`. |

**Composants réutilisés sans les modifier :** `SiteHeader`, `InfoRow` (infos pratiques et infos utiles), `TextLink` (horaire CFF), `SiteFooter`, et les fonds `section`, `section--inverse`, `section--muted` de `main.css`.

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
| HTML | 25,5 Ko (5,5 Ko compressé) | idem |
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
- **Plus aucune vignette au survol** sur les lignes d'activité (page résultats et *À combiner avec*) : `ActivityListRow` n'affiche que du texte. La page résultats ne contient plus aucune image, et son HTML passe de 18,8 à **17,0 Ko** (3,7 Ko compressé). Avant, le survol pouvait charger jusqu'à 3 vignettes (moins de 16 Ko).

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
- **Vignettes au survol** : supprimées (décision du 02.12). L'entrée du 01.12 les décrit encore : elle raconte l'état de la page à cette date.
- **Carte de situation** : la carte des cantons existe maintenant en deux fichiers (`app/assets/cantons.svg` pour l'accueil et le questionnaire, `public/cantons-locator.svg` pour la fiche). Si le tracé change, il faut modifier les deux.
- **Filets des *Infos utiles*** : presque invisibles sur le fond gris.
- Vérifié en capture d'écran à 1280 px et à 390 px (navigateur Edge). La règle `path:target` reste à contrôler dans Firefox et Safari : si elle ne marche pas, la carte s'affiche sans canton noirci.
- `npm run generate` passe sans erreur (34 routes).

### À faire ensuite

- [ ] Fiches des six autres activités (et les retirer de `nitro.prerender.ignore`)
- [ ] Nouvelle photo du hero
- [ ] Vraies durées de trajet selon le lieu de départ
- [ ] Mesurer la page avec EcoIndex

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
