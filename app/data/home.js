// Contenu de la page d'accueil.
// ⚠️ Données fictives reprises des maquettes : à remplacer par les vraies données.
// Photos : fichiers sources dans public/images/, convertis en WebP par Nuxt Image.
// Les photos des cartes font 352 × 264 px : exactement la taille d'une carte sur ordinateur.
// Une activité sans `image` affiche un bloc noir.

export const envies = [
  { slug: 'nature', word: 'Nature', count: 142 },
  { slug: 'sport', word: 'Sport', count: 87 },
  { slug: 'culture', word: 'Culture', count: 63 },
  { slug: 'gastronomie', word: 'Gastronomie', count: 41 },
  { slug: 'bien-etre', word: 'Bien-être', count: 28 },
  { slug: 'evenements', word: 'Événements', count: 19 }
]

export const activities = [
  {
    slug: 'balade-weggis',
    title: 'Balade autour de Weggis',
    place: 'Lucerne · Lac des Quatre-Cantons',
    facts: ['1 h 30 · 5 km', 'Gratuit'],
    image: { src: '/images/carte-weggis.jpg', width: 352, height: 264 }
  },
  {
    slug: 'glacier-morteratsch',
    title: 'Glacier de Morteratsch',
    place: 'Grisons · Engadine',
    facts: ['2 h · 7 km', 'Gratuit'],
    image: { src: '/images/carte-morteratsch.jpg', width: 352, height: 264 }
  },
  {
    slug: 'sentier-eiger',
    title: 'Sentier de l’Eiger',
    place: 'Berne · Oberland bernois',
    facts: ['2 h 30 · 6 km', 'Dès 64 CHF'],
    // 246 px de haut et pas 264 : la bande du bas de la photo (avec le filigrane) a été coupée.
    // `credit` : affiché sur le coin de la photo, à la place du filigrane.
    image: { src: '/images/carte-eiger.jpg', width: 352, height: 246, credit: '© randos-passion' }
  }
]

// Section « Voyager léger » : six chiffres clés, sans image.
// ⚠️ Chiffres repris de la maquette Figma : à vérifier avec les sources (CFF, OFS, ARE, HTTP Archive).
// Le CO₂ du trajet Lausanne → Morteratsch (2,1 kg en train, 47 kg en voiture) est fictif.
export const keyFigures = [
  { value: '100 %', text: 'd’électricité renouvelable pour les trains CFF depuis 2025' },
  { value: '2,1 kg CO₂e', text: 'Lausanne → Morteratsch en train, contre 47 kg en voiture' },
  { value: '41 %', text: 'du CO₂ émis en Suisse vient des transports (OFS)' },
  { value: '1 sur 4', text: 'déplacement touristique se fait déjà en transports publics (ARE)' },
  // « 0,2 Mo » : poids de cet accueil à l'ouverture (HTML, CSS, JavaScript, polices et photo
  // du hero), calculé sur le site généré : 205 Ko sur ordinateur, 194 Ko sur téléphone.
  // ⚠️ À recalculer si la page change (voir JOURNAL.md, entrée « Nouvelles images »).
  { value: '2,6 Mo', text: 'le poids d’une page web moyenne, dont 40 % d’images. Cet accueil : environ 0,2 Mo à l’ouverture' },
  { value: '0 compte', text: 'votre parcours part en PDF ou par e-mail, sans inscription' }
]

// Manifestations : la ville et le canton sont séparés du titre, pour les afficher
// dans leur propre colonne et pouvoir filtrer par canton (code = celui de `cantons` plus bas).
export const events = [
  { date: '2026-11-22', label: '22 – 23 nov.', title: 'Marché de Noël', city: 'Montreux', canton: 'VD' },
  { date: '2026-11-29', label: '29 nov.', title: 'Fête de l’Escalade (cortège)', city: 'Genève', canton: 'GE' },
  { date: '2026-12-06', label: '6 déc.', title: 'Saint-Nicolas', city: 'Fribourg', canton: 'FR' },
  { date: '2026-12-13', label: '13 – 14 déc.', title: 'Marché de Noël', city: 'Bâle', canton: 'BS' }
]

// Codes = noms des calques de la carte SVG (Questionnaire/CantonMap).
export const cantons = {
  AG: {
    name: 'Argovie',
    count: 18,
    description: 'Châteaux, vieilles villes et bains thermaux de Baden, le long de l’Aar.'
  },
  AI: {
    name: 'Appenzell Rhodes-Intérieures',
    count: 6,
    description: 'Le plus petit canton : collines vertes, traditions vivantes et le massif de l’Alpstein.'
  },
  AR: {
    name: 'Appenzell Rhodes-Extérieures',
    count: 7,
    description: 'Collines, maisons en bois et villages typiques au pied du Säntis.'
  },
  BE: {
    name: 'Berne',
    count: 41,
    description: 'La capitale fédérale et l’Oberland : Eiger, Mönch, Jungfrau et lacs de Thoune et Brienz.'
  },
  BL: {
    name: 'Bâle-Campagne',
    count: 9,
    description: 'Vergers de cerisiers, collines du Jura et sentiers tranquilles près de Bâle.'
  },
  BS: {
    name: 'Bâle-Ville',
    count: 14,
    description: 'Ville d’art au bord du Rhin, avec près de 40 musées et une vieille ville animée.'
  },
  FR: {
    name: 'Fribourg',
    count: 17,
    description: 'Villes médiévales, Gruyères et son château, fromages et Préalpes.'
  },
  GE: {
    name: 'Genève',
    count: 19,
    description: 'Ville internationale au bout du Léman, entre parcs, jet d’eau et vignobles.'
  },
  GL: {
    name: 'Glaris',
    count: 8,
    description: 'Montagnes abruptes et lacs de montagne, comme le Klöntalersee.'
  },
  GR: {
    name: 'Grisons',
    count: 38,
    description: 'Le plus grand canton : 150 vallées, l’Engadine, les glaciers et le Parc national.'
  },
  JU: {
    name: 'Jura',
    count: 11,
    description: 'Forêts, pâturages et chevaux des Franches-Montagnes, loin de la foule.'
  },
  LU: {
    name: 'Lucerne',
    count: 22,
    description: 'La ville du pont de la Chapelle, au bord du lac des Quatre-Cantons, face au Pilate et au Rigi.'
  },
  NE: {
    name: 'Neuchâtel',
    count: 13,
    description: 'Lac, vignobles et horlogerie, jusqu’au cirque du Creux-du-Van.'
  },
  NW: {
    name: 'Nidwald',
    count: 7,
    description: 'Entre lac et montagne : le Stanserhorn et ses vues sur la Suisse centrale.'
  },
  OW: {
    name: 'Obwald',
    count: 8,
    description: 'Lacs calmes et Titlis, au cœur de la Suisse.'
  },
  SG: {
    name: 'Saint-Gall',
    count: 16,
    description: 'La bibliothèque de l’abbaye, classée à l’UNESCO, et les sommets de l’Alpstein.'
  },
  SH: {
    name: 'Schaffhouse',
    count: 9,
    description: 'La vieille ville aux façades peintes et les chutes du Rhin, les plus grandes d’Europe.'
  },
  SO: {
    name: 'Soleure',
    count: 10,
    description: 'Ville baroque au bord de l’Aar et crêtes du Jura comme le Weissenstein.'
  },
  SZ: {
    name: 'Schwytz',
    count: 12,
    description: 'Berceau de la Suisse : lacs, Mythen et le monastère d’Einsiedeln.'
  },
  TG: {
    name: 'Thurgovie',
    count: 10,
    description: 'Vergers de pommiers et pistes cyclables au bord du lac de Constance.'
  },
  TI: {
    name: 'Tessin',
    count: 27,
    description: 'La Suisse italienne : lacs de Lugano et Majeur, palmiers et vallées sauvages.'
  },
  UR: {
    name: 'Uri',
    count: 9,
    description: 'Le col du Gothard, le lac d’Uri et la légende de Guillaume Tell.'
  },
  VD: {
    name: 'Vaud',
    count: 24,
    description: 'Le Léman, les vignes en terrasses de Lavaux et les Alpes vaudoises.'
  },
  VS: {
    name: 'Valais',
    count: 35,
    description: 'Le Cervin, les plus hauts sommets du pays et des vignes au soleil.'
  },
  ZG: {
    name: 'Zoug',
    count: 6,
    description: 'Petit canton au bord de son lac, connu pour ses couchers de soleil.'
  },
  ZH: {
    name: 'Zurich',
    count: 29,
    description: 'Ville au bord du lac, entre musées, vieille ville et collines de l’Uetliberg.'
  }
}
