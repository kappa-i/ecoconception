// Contenu de la page résultats (« Organiser mon séjour »).
// ⚠️ Données fictives reprises de la maquette Figma : à remplacer par les vraies données,
// filtrées selon les réponses du questionnaire.
// Une activité sans `image` n'a pas de vignette au survol.

export const resultActivities = [
  {
    slug: 'glacier-morteratsch',
    title: 'Glacier de Morteratsch',
    place: 'Grisons · Engadine',
    facts: ['2 h · 7 km', 'Gratuit'],
    image: '/images/morteratsch.jpg'
  },
  {
    slug: 'sentier-eiger',
    title: 'Sentier de l’Eiger',
    place: 'Berne · Oberland bernois',
    facts: ['2 h 30 · 6 km', 'Dès 64 CHF'],
    image: '/images/eiger-sentier.jpg'
  },
  {
    slug: 'balade-weggis',
    title: 'Balade autour de Weggis',
    place: 'Lucerne · Lac des Quatre-Cantons',
    facts: ['1 h 30 · 5 km', 'Gratuit'],
    image: '/images/weggis.jpg'
  },
  {
    slug: 'diavolezza',
    title: 'Diavolezza, vue sur le Bernina',
    place: 'Grisons · Engadine',
    facts: ['1 h · panorama', 'Dès 39 CHF']
  },
  {
    slug: 'kleine-scheidegg-wengen',
    title: 'Kleine Scheidegg – Wengen',
    place: 'Berne · Oberland bernois',
    facts: ['3 h · 9 km', 'Gratuit']
  },
  {
    slug: 'rigi',
    title: 'Rigi, la reine des montagnes',
    place: 'Lucerne · Suisse centrale',
    facts: ['Journée', 'Dès 72 CHF']
  },
  {
    slug: 'musee-segantini',
    title: 'Musée Segantini, St. Moritz',
    place: 'Grisons · Engadine',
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
