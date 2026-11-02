/*
 * New strings for the paper Medical Travel page: alt text and UI labels only.
 * Every piece of page copy still comes from translations.js (medicalTravelPage).
 * The Cancún map's English alt is the old page's own alt, unchanged.
 */
export const LABELS = {
  en: {
    heroAlt:
      "Illustration from the MyHealth Haven film: the patient's route, from a first consultation online to care in Cancún and a flight back home.",
    walkAlt:
      'Illustration from the MyHealth Haven film: a Health Navigator watches her patients climb a winding path toward a rising sun with a heart.',
    cancunMapAlt: 'Map showing flight path from USA to Cancún, Mexico',
    mapTitle: 'MyHealth Haven Operations Map',
  },
  es: {
    heroAlt:
      'Ilustración de la película de MyHealth Haven: el recorrido de la paciente, de una primera consulta en línea a la atención en Cancún y el vuelo de regreso a casa.',
    walkAlt:
      'Ilustración de la película de MyHealth Haven: una Health Navigator mira a sus pacientes subir por un camino sinuoso hacia un sol naciente con un corazón.',
    cancunMapAlt: 'Mapa que muestra la ruta de vuelo de EE.UU. a Cancún, México',
    mapTitle: 'Mapa de operaciones de MyHealth Haven',
  },
};

export const labelsFor = (language) => LABELS[language === 'es' ? 'es' : 'en'];
