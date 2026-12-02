// Contenu de la page résultats (« Organiser mon séjour »).
// ⚠️ Données fictives reprises de la maquette Figma : à remplacer par les vraies données,
// filtrées selon les réponses du questionnaire.
// `icon` : le pictogramme du type d'activité (voir app/components/ActivityIcon.vue).
// `canton` : affiché dans la colonne « Canton » ; `place` (canton · région) sert au mail.

export const resultActivities = [
  {
    slug: 'glacier-morteratsch',
    icon: 'glacier',
    title: 'Glacier de Morteratsch',
    place: 'Grisons · Engadine',
    canton: 'Grisons',
    facts: ['2 h · 7 km', 'Gratuit']
  },
  {
    slug: 'sentier-eiger',
    icon: 'randonnee',
    title: 'Sentier de l’Eiger',
    place: 'Berne · Oberland bernois',
    canton: 'Berne',
    facts: ['2 h 30 · 6 km', 'Dès 64 CHF']
  },
  {
    slug: 'balade-weggis',
    icon: 'marche',
    title: 'Balade autour de Weggis',
    place: 'Lucerne · Lac des Quatre-Cantons',
    canton: 'Lucerne',
    facts: ['1 h 30 · 5 km', 'Gratuit']
  },
  {
    slug: 'diavolezza',
    icon: 'telepherique',
    title: 'Diavolezza, vue sur le Bernina',
    place: 'Grisons · Engadine',
    canton: 'Grisons',
    facts: ['1 h · panorama', 'Dès 39 CHF']
  },
  {
    slug: 'kleine-scheidegg-wengen',
    icon: 'randonnee',
    title: 'Kleine Scheidegg – Wengen',
    place: 'Berne · Oberland bernois',
    canton: 'Berne',
    facts: ['3 h · 9 km', 'Gratuit']
  },
  {
    slug: 'rigi',
    icon: 'glacier', // icône « montagne » (la même que le glacier)
    title: 'Rigi, la reine des montagnes',
    place: 'Lucerne · Suisse centrale',
    canton: 'Lucerne',
    facts: ['Journée', 'Dès 72 CHF']
  },
  {
    slug: 'musee-segantini',
    icon: 'musee',
    title: 'Musée Segantini, St. Moritz',
    place: 'Grisons · Engadine',
    canton: 'Grisons',
    facts: ['1 h 30 · culture', '15 CHF']
  }
]

// `url` : le site de l'hôtel lui-même (pas une plateforme de réservation).
// ⚠️ Adresses à compléter : « # » en attendant.
export const resultHotels = [
  {
    name: 'Hôtel du Lac',
    place: 'Weggis · au bord du lac',
    facts: ['Dès 140 CHF / nuit', 'Label Swisstainable'],
    url: '#'
  },
  {
    name: 'Gasthaus Bernina',
    place: 'Pontresina · au centre du village',
    facts: ['Dès 120 CHF / nuit', 'Petit-déjeuner local'],
    url: '#'
  },
  {
    name: 'Berghaus Scheidegg',
    place: 'Kleine Scheidegg · au pied de l’Eiger',
    facts: ['Dès 95 CHF / nuit', 'Dortoir ou chambre'],
    url: '#'
  }
]
