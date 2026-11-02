/*
 * UI labels the paper library pages add (never page copy: that stays in the
 * data and the views). Spanish uses usted, like the rest of the site.
 */
export const LIBRARY_LABELS = {
  en: {
    breadcrumb: 'Breadcrumb',
    articles: 'Articles',
    topics: 'Topics in the library',
    featured: 'Featured articles',
    categories: 'Library categories',
    newTab: '(opens in a new tab)',
    onThisPage: 'In this article',
    backTo: 'Back to',
    frames: {
      questions:
        'Illustration from the MyHealth Haven film: a woman wonders where to start, surrounded by question marks, a clinic, records and a calendar.',
      together: 'Illustration from the MyHealth Haven film: a Health Navigator beside a winding path of numbered steps, with the first one already checked.',
      planning:
        'Illustration from the MyHealth Haven film: a woman takes in everything a trip for care involves: records, appointments, facilities, travel, recovery, follow-up and the return home.',
    },
  },
  es: {
    breadcrumb: 'Ruta de navegación',
    articles: 'Artículos',
    topics: 'Temas de la biblioteca',
    featured: 'Artículos destacados',
    categories: 'Categorías de la biblioteca',
    newTab: '(se abre en una pestaña nueva)',
    onThisPage: 'En este artículo',
    backTo: 'Volver a',
    frames: {
      questions:
        'Ilustración de la película de MyHealth Haven: una mujer se pregunta por dónde empezar, rodeada de signos de interrogación, una clínica, expedientes y un calendario.',
      together: 'Ilustración de la película de MyHealth Haven: una Health Navigator junto a un camino sinuoso de pasos numerados, con el primero ya marcado.',
      planning:
        'Ilustración de la película de MyHealth Haven: una mujer contempla todo lo que implica viajar para recibir atención: expedientes, citas, centros médicos, viaje, recuperación, seguimiento y regreso a casa.',
    },
  },
};

export const libraryLabels = (language) => LIBRARY_LABELS[language === 'es' ? 'es' : 'en'];

/* the film frame for each category hub's hero */
export const CATEGORY_FRAMES = {
  'getting-started': { src: '/pages/together.webp', altKey: 'together' },
  'costs-and-planning': { src: '/pages/library-planning.webp', altKey: 'planning' },
};
