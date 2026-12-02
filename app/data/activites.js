// Contenu des pages activité, rangé par slug (le nom dans l'adresse) :
// /activites/glacier-morteratsch → activityDetails['glacier-morteratsch'].
// ⚠️ Données fictives reprises de la maquette Figma (« Parcours — 10 »).
// Seul le glacier a une fiche pour l'instant : les autres activités mènent à une 404.

export const activityDetails = {
  'glacier-morteratsch': {
    title: 'Glacier de Morteratsch',

    // Fil d'Ariane : canton puis région. `canton` = code du canton noirci sur la carte.
    canton: 'GR',
    region: 'Engadine',

    // Photo du hero : fichier source dans public/images/, converti en WebP par Nuxt Image.
    // Le trait blanc sur le relief fait partie de l'image.
    image: { src: '/images/hero-glacier.jpg', width: 1198, height: 620 },

    // Les faits clés, en bas à droite du hero.
    keyFacts: ['2 h · 7 km · facile', 'Juin à octobre', 'Gratuit'],

    intro: 'Une balade facile au pied du Piz Bernina, le long du glacier qui recule chaque année — des panneaux montrent où il se trouvait en 1900.',

    practical: [
      { label: 'Accès', value: 'Train jusqu’à Morteratsch, puis à pied' },
      { label: 'Durée', value: '2 h aller-retour' },
      { label: 'Distance', value: '7 km · 150 m de dénivelé' },
      { label: 'Niveau', value: 'Facile, accessible aux familles' },
      { label: 'Saison', value: 'Juin à octobre' },
      { label: 'Prix', value: 'Gratuit · train en sus' },
      { label: 'Réservation', value: 'Non nécessaire' }
    ],

    // Mois ouverts : 1 = janvier, 12 = décembre.
    season: {
      label: 'Ouvert de juin à octobre',
      openMonths: [6, 7, 8, 9, 10]
    },

    // Accès en train. Le lieu de départ n'est pas écrit ici : la page affiche celui donné
    // dans le questionnaire (ou `defaultFrom` si le questionnaire n'a pas été rempli).
    // ⚠️ La durée, le trajet et le CO₂ sont ceux de la maquette (depuis Lausanne) :
    // ils ne sont pas recalculés pour un autre lieu de départ.
    train: {
      defaultFrom: 'Lausanne',
      station: 'Morteratsch', // gare d'arrivée, pour le lien vers l'horaire CFF
      duration: '3 h 05',
      via: 'Coire → Morteratsch', // la suite du trajet, après le lieu de départ
      changes: '2 changements · 2,1 kg CO₂e',
      comparison: 'contre 47 kg en voiture'
    },

    // Votre journée type : heure, étape, précision.
    // withDeparture: true → la page ajoute le lieu de départ après le titre (« Départ : Lausanne »).
    day: [
      { time: '07:20', title: 'Départ :', withDeparture: true, detail: 'Train jusqu’à Coire, puis Bernina Express' },
      { time: '10:25', title: 'Arrivée à Morteratsch', detail: 'Halte au pied du glacier' },
      { time: '10:30', title: 'Balade jusqu’au front du glacier', detail: '2 h aller-retour · panneaux 1900 → aujourd’hui' },
      { time: '12:45', title: 'Pique-nique ou restaurant de la gare', detail: 'Restaurant Morteratsch, 2 min à pied' },
      { time: '14:58', title: 'Train du retour', detail: 'Dernier train utile : 17:58' },
      { time: '18:20', title: 'Retour :', withDeparture: true, detail: '2 changements · 2,1 kg CO₂e' }
    ],

    // Infos utiles. Avec `url`, la valeur devient un lien (un lien plutôt qu'un widget météo).
    useful: [
      { label: 'Équipement', value: 'Bonnes chaussures, coupe-vent, eau. Pas d’équipement technique nécessaire.' },
      { label: 'Accessibilité', value: 'Chemin large et peu pentu, praticable avec une poussette tout-terrain. Gare accessible.' },
      { label: 'Météo', value: 'Prévisions sur MétéoSuisse', url: 'https://www.meteosuisse.admin.ch' },
      { label: 'Avec des enfants', value: 'Oui, dès 6 ans environ' }
    ],

    // À combiner avec : des activités proches.
    // `icon` : le pictogramme du type d'activité (voir app/components/ActivityIcon.vue).
    nearby: [
      {
        slug: 'diavolezza',
        icon: 'telepherique',
        title: 'Diavolezza, vue sur le Bernina',
        place: 'Grisons · Engadine',
        facts: ['1 h · panorama', 'Dès 39 CHF']
      },
      {
        slug: 'musee-segantini',
        icon: 'musee',
        title: 'Musée Segantini, St. Moritz',
        place: 'Grisons · Engadine',
        facts: ['1 h 30 · culture', '15 CHF']
      },
      {
        slug: 'bains-de-bormio',
        icon: 'bains',
        title: 'Bains de Bormio (Italie)',
        place: 'Bernina Express · 1 h 40',
        facts: ['Demi-journée', 'Dès 48 EUR']
      }
    ]
  }
}
