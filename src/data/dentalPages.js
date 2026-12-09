/*
 * The dental pages: the /dental hub and one page per procedure, all from one
 * template (src/components/dental/DentalProcedurePage.jsx).
 *
 * How MyHealth Haven works, and what these pages may say: there is no fixed
 * clinic or roster. A Health Navigator learns what each patient needs, then
 * looks for a dentist in Cancún who fits the case and meets the standard in
 * the site's FAQ (credentials and experience, the facility, infection control,
 * ongoing review, no pay-to-play). So the pages describe that process and what
 * a written quote should spell out. They make no claims about dental treatment
 * itself (trips, healing times, temporary teeth, materials, brands): those
 * depend on the case and the dentist, and go in the patient's written quote.
 *
 * No prices anywhere: no figures, ranges or "from $", and no offers or
 * priceRange in the schema.
 *
 * Every visible string is { en, es }. The pages follow the site's language
 * switch; the page metadata (titles, descriptions) stays in English.
 *
 * DENTAL_PAGES_LIVE stays false until the team has read the pages. While it is
 * false the pages are noindex and stay out of the sitemap.
 */
export const DENTAL_PAGES_LIVE = false;

export const DENTAL_HUB_PATH = '/dental';
export const VETTING_PATH = '/library/getting-started/how-we-vet-hospitals';

const L = (en, es) => ({ en, es });

/* the official licence search, as linked from gob.mx/cedulaprofesional */
export const SEP_REGISTER = {
  href: 'https://cedulaprofesional.sep.gob.mx',
  label: L('Search the SEP register', 'Buscar en el registro de la SEP'),
};

export const CDC_SOURCE = {
  label: L(
    'CDC Yellow Book 2026, “Medical Tourism”',
    'CDC, Yellow Book 2026, “Medical Tourism” (en inglés)'
  ),
  href: 'https://www.cdc.gov/yellow-book/hcp/health-care-abroad/medical-tourism.html',
  dated: L('page dated April 23, 2025', 'página fechada el 23 de abril de 2025'),
};

/* the shared words of the dental pages */
export const DENTAL_UI = {
  stickyLabel: L('Get my dental quote', 'Pedir mi cotización'),
  quoteSubtitle: L(
    'A detailed quote will be emailed to you.',
    'Le enviaremos una cotización detallada por correo.'
  ),
  whatNext: L(
    'What happens next: a bilingual Health Navigator emails you to learn about your case, then looks for the right dentist.',
    'Qué sigue: un Health Navigator bilingüe le escribe por correo para conocer su caso y luego busca al dentista adecuado.'
  ),
  finalLead: L(
    'Free, by email, from a bilingual Health Navigator.',
    'Gratis, por correo, de un Health Navigator bilingüe.'
  ),
  moreDental: L('More dental care in Cancún', 'Más atención dental en Cancún'),
  allDental: L('All dental care in Cancún', 'Toda la atención dental en Cancún'),
  inCancun: L('in Cancún', 'en Cancún'),
  faqTitle: L('Common questions', 'Preguntas frecuentes'),
  vettingLink: L('Our vetting standards', 'Nuestros estándares de selección'),
};

/* the signature piece: the patient's case, step by step, as luggage tags */
export const DENTAL_PROCESS = {
  title: L('Your case,', 'Su caso,'),
  emphasis: L('step by step', 'paso a paso'),
  lead: L(
    'From your first message to your follow-up at home.',
    'Desde su primer mensaje hasta el seguimiento en casa.'
  ),
  stops: [
    {
      icon: 'talk',
      label: L('Step 1', 'Paso 1'),
      title: L('Tell us what you need', 'Cuéntenos qué necesita'),
      body: L(
        'A bilingual Health Navigator learns about your teeth, your health and what you want from treatment.',
        'Un Health Navigator bilingüe se informa sobre su caso: sus dientes, su salud y lo que espera del tratamiento.'
      ),
    },
    {
      icon: 'search',
      label: L('Step 2', 'Paso 2'),
      title: L('We look for the right dentist', 'Buscamos al dentista adecuado'),
      body: L(
        'We search in Cancún for dentists who fit your case and meet our standard.',
        'Buscamos en Cancún dentistas que se ajusten a su caso y cumplan nuestro estándar.'
      ),
    },
    {
      icon: 'quote',
      label: L('Step 3', 'Paso 3'),
      title: L('Your options, in writing', 'Sus opciones, por escrito'),
      body: L(
        'You get your options and a written quote, and you choose.',
        'Recibe sus opciones y una cotización por escrito, y usted elige.'
      ),
    },
    {
      icon: 'plane',
      label: L('Step 4', 'Paso 4'),
      title: L('Treatment in Cancún', 'Tratamiento en Cancún'),
      body: L(
        'We help plan the trip and coordinate on the ground while you’re there.',
        'Le ayudamos a planear el viaje y coordinamos en Cancún durante su estancia.'
      ),
    },
    {
      icon: 'home',
      label: L('Step 5', 'Paso 5'),
      title: L('Back home', 'De vuelta en casa'),
      body: L(
        'We coordinate the follow-ups your Cancún dentist asks for, and help get your records to your dentist at home.',
        'Coordinamos las citas de seguimiento que pida su dentista en Cancún y le ayudamos a que su dentista en EE. UU. reciba su expediente.'
      ),
    },
  ],
};

/* what a written quote should spell out: the shared lines */
const LINE = {
  consultation: {
    name: L('Consultation and exam', 'Consulta y valoración'),
    detail: L(
      'The visit where the dentist checks your teeth and confirms the plan.',
      'La cita en la que el dentista revisa sus dientes y confirma el plan.'
    ),
  },
  trips: {
    name: L('Trips and days in Cancún', 'Viajes y días en Cancún'),
    detail: L(
      'How many trips your case needs, and how many days each one takes.',
      'Cuántos viajes necesita su caso y cuántos días dura cada uno.'
    ),
  },
  sedation: {
    name: L('Sedation', 'Sedación'),
    detail: L(
      'Whether it’s offered for your treatment, and which kind.',
      'Si se ofrece para su tratamiento y de qué tipo.'
    ),
  },
  medicines: {
    name: L('Medicines', 'Medicamentos'),
    detail: L(
      'Any prescriptions, and whether they’re included.',
      'Las recetas que necesite y si están incluidas.'
    ),
  },
  transport: {
    name: L('Local transport', 'Transporte local'),
    detail: L(
      'Rides between the airport, your hotel and the clinic.',
      'Traslados entre el aeropuerto, su hotel y la clínica.'
    ),
  },
  hotel: {
    name: L('Hotel', 'Hotel'),
    detail: L('Where you stay, and for how many nights.', 'Dónde se hospeda y cuántas noches.'),
  },
  warranty: {
    name: L('Warranty', 'Garantía'),
    detail: L(
      'Whether there is a warranty, what it covers, for how long, and what happens if something fails.',
      'Si hay garantía, qué cubre, por cuánto tiempo y qué pasa si algo falla.'
    ),
  },
  notIncluded: {
    name: L('What isn’t included', 'Lo que no está incluido'),
    detail: L(
      'Anything you would pay for separately, such as flights or extra work found at the exam.',
      'Lo que pagaría por separado, como los vuelos o un tratamiento adicional que se detecte en la valoración.'
    ),
  },
};

/* how we look for your dentist: the standard from the site's FAQ */
export const DENTAL_STANDARD = {
  title: L('How we look for', 'Cómo buscamos'),
  emphasis: L('your dentist', 'a su dentista'),
  lead: L(
    'We don’t send everyone to the same place. For each patient, we look for a dentist who fits the case and meets our standard.',
    'No enviamos a todos al mismo lugar. Para cada paciente buscamos un dentista que se ajuste a su caso y cumpla nuestro estándar.'
  ),
  criteria: [
    {
      title: L('Verified credentials and experience', 'Credenciales y experiencia verificadas'),
      body: L(
        'A valid cédula profesional, and experience with the treatment you need.',
        'Cédula profesional vigente y experiencia en el tratamiento que usted necesita.'
      ),
    },
    {
      title: L('The facility', 'Las instalaciones'),
      body: L(
        'Competence, quality and outcomes history.',
        'Capacidad, calidad e historial de resultados.'
      ),
    },
    {
      title: L('Infection control and safety', 'Control de infecciones y seguridad'),
      body: L('Sterilization and safety standards.', 'Normas de esterilización y seguridad.'),
    },
    {
      title: L('Ongoing review', 'Revisión continua'),
      body: L(
        'Providers are re-checked regularly, not just once.',
        'Los proveedores se revisan de nuevo con regularidad, no solo una vez.'
      ),
    },
    {
      title: L('No pay-to-play', 'Sin comisiones'),
      body: L(
        'We don’t take advertising fees or pay-to-play deals from clinics, so the choice is about your case.',
        'No aceptamos pagos por publicidad ni comisiones de las clínicas, así que la elección depende de su caso.'
      ),
    },
  ],
  checkTitle: L('Check the license yourself', 'Verifique la cédula usted mismo'),
  check: L(
    'Before you book, you get your dentist’s name and cédula profesional, the federal license number every licensed dentist in Mexico has. You can look it up in the SEP’s public register.',
    'Antes de reservar, recibe el nombre de su dentista y su cédula profesional, el registro federal que la SEP da a todo dentista titulado en México. Puede consultarla en el registro público de la SEP.'
  ),
};

/* after you fly home: the site's own words on follow-up and records */
export const DENTAL_AFTERCARE = {
  title: L('After you', 'Después de'),
  emphasis: L('fly home', 'volver a casa'),
  lead: L(
    'Who you call, and what happens with your records.',
    'A quién llamar y qué pasa con su expediente.'
  ),
  items: [
    {
      title: L('One contact', 'Un solo contacto'),
      body: L(
        'Your Health Navigator stays your single point of contact, before, during and after care.',
        'Su Health Navigator sigue siendo su único punto de contacto, antes, durante y después de la atención.'
      ),
    },
    {
      title: L('Follow-ups', 'Seguimiento'),
      body: L(
        'We coordinate any follow-up visits the dentist in Cancún asks for.',
        'Coordinamos las citas de seguimiento que pida el dentista en Cancún.'
      ),
    },
    {
      title: L('Your records', 'Su expediente'),
      body: L(
        'We help make sure your dentist at home gets your records, so they can see what was done.',
        'Le ayudamos a que su dentista en EE. UU. reciba su expediente y pueda ver qué se hizo.'
      ),
    },
    {
      title: L('The warranty', 'La garantía'),
      body: L(
        'Any warranty comes from the dentist who treats you. Ask for its terms in your written quote, before you book.',
        'Cualquier garantía la da el dentista que le atiende. Pida sus términos en su cotización por escrito, antes de reservar.'
      ),
    },
  ],
};

/* is it safe: the CDC's risks and advice, and how the process lowers the risk */
export const DENTAL_SAFETY = {
  title: L('Is it safe?', '¿Es seguro?'),
  emphasis: L('The honest version', 'La versión honesta'),
  lead: L(
    'Dental work abroad carries real risks. Here is what can go wrong, according to the CDC, and how we lower the odds.',
    'Un tratamiento dental en el extranjero tiene riesgos reales. Esto es lo que puede salir mal, según los CDC, y cómo reducimos las probabilidades.'
  ),
  risksTitle: L('What can go wrong', 'Lo que puede salir mal'),
  oursTitle: L('How we lower the risk', 'Cómo reducimos el riesgo'),
  risks: [
    {
      title: L('Infection', 'Infecciones'),
      body: L(
        'The CDC says infection is the most common complication for medical tourists.',
        'Los CDC señalan que las infecciones son la complicación más común entre quienes viajan para recibir atención médica.'
      ),
    },
    {
      title: L('Different rules', 'Reglas distintas'),
      body: L(
        'The CDC notes that standards for clinics and for certifying professionals, and oversight of medicines and devices, may not match those in the U.S.',
        'Los CDC advierten que los estándares de las clínicas, la certificación de los profesionales y el control de medicamentos y dispositivos pueden no ser iguales a los de EE. UU.'
      ),
    },
    {
      title: L('Problems after you’re home', 'Problemas al volver a casa'),
      body: L(
        'If something goes wrong once you’re back in Dallas, you need a plan, and the CDC warns some clinics charge extra for follow-up care.',
        'Si algo sale mal cuando ya está de vuelta en Dallas, necesita un plan, y los CDC advierten que algunas clínicas cobran aparte el seguimiento.'
      ),
    },
  ],
  ours: [
    {
      title: L('We look for the dentist for your case', 'Buscamos al dentista para su caso'),
      body: L(
        'Credentials, experience and the facility, checked against our standard.',
        'Credenciales, experiencia e instalaciones, revisadas con nuestro estándar.'
      ),
      vetting: true,
    },
    {
      title: L('Your quote comes in writing', 'Su cotización llega por escrito'),
      body: L(
        'So you can see what’s included before you book anything.',
        'Para que vea qué incluye antes de reservar nada.'
      ),
    },
    {
      title: L('One bilingual contact', 'Un contacto bilingüe'),
      body: L(
        'Your Health Navigator, before, during and after the trip.',
        'Su Health Navigator, antes, durante y después del viaje.'
      ),
    },
    {
      title: L('Records for your dentist at home', 'Expediente para su dentista en EE. UU.'),
      body: L(
        'So the dentist who sees you next can see what was done.',
        'Para que el dentista que le atienda después pueda ver qué se hizo.'
      ),
    },
  ],
  adviceTitle: L('Before you go, the CDC advises you to:', 'Antes de viajar, los CDC recomiendan:'),
  advice: [
    L(
      'Talk with your own doctor in the U.S. well before you go.',
      'Hablar con su médico de cabecera en EE. UU. con bastante anticipación.'
    ),
    L(
      'See a travel medicine specialist 4–6 weeks before you travel.',
      'Consultar a un especialista en medicina del viajero de 4 a 6 semanas antes de viajar.'
    ),
    L(
      'Confirm what the quote includes and whether follow-up costs extra.',
      'Confirmar qué incluye la cotización y si el seguimiento cuesta aparte.'
    ),
    L('Ask for copies of your records in English.', 'Pedir copias de su expediente en inglés.'),
    L(
      'If something feels wrong after you’re home, get care right away.',
      'Si nota algún problema al volver a casa, buscar atención de inmediato.'
    ),
  ],
  source: L('Source:', 'Fuente:'),
};

/* the FAQ: honest answers about the process, no claims about treatment */
const faqsFor = ({ kind, plural, one }) => [
  {
    question: L(
      `Is it worth going to Mexico for ${plural.en}?`,
      `¿Vale la pena ir a México por ${plural.es}?`
    ),
    answer: L(
      'It can be, if the whole plan works for you: the travel, the time off and the care at home. Talk with your dentist at home, get a written quote from us, and compare them line by line.',
      'Puede valer la pena si el plan completo le funciona: el viaje, los días fuera del trabajo y el cuidado en casa. Hable con su dentista en EE. UU., pídanos una cotización por escrito y compare ambas opciones punto por punto.'
    ),
  },
  {
    question: L(
      'Is Cancún a good place for dental work?',
      '¿Cancún es un buen lugar para un tratamiento dental?'
    ),
    answer: L(
      'Cancún has nonstop flights from DFW, so the flight is short. We work only in Cancún.',
      'Hay vuelos directos de DFW a Cancún, así que el vuelo es corto. Trabajamos solo en Cancún.'
    ),
  },
  {
    question: L(
      'How many trips do I need, and how long does it take?',
      '¿Cuántos viajes necesito y cuánto tiempo toma?'
    ),
    answer: L(
      'It depends on your case and on the dentist’s plan. You get the number of trips and the days in Cancún in writing before you book.',
      'Depende de su caso y del plan del dentista. Recibe por escrito el número de viajes y los días en Cancún antes de reservar.'
    ),
  },
  {
    question:
      kind === 'implant'
        ? L(
            'How long do implants and full-arch bridges last?',
            '¿Cuánto duran los implantes y los puentes de arcada completa?'
          )
        : L(`How long do ${plural.en} last?`, `¿Cuánto duran las ${plural.es}?`),
    answer: L(
      'Ask the dentist who treats you about your case; your Health Navigator can ask for the answer in writing.',
      'Pregúntele al dentista que le atienda sobre su caso; su Health Navigator puede pedir la respuesta por escrito.'
    ),
  },
  {
    question: L(
      `What happens if ${one.en} fails after I get home?`,
      `¿Qué pasa si ${one.es} falla después de volver a casa?`
    ),
    answer: L(
      'Call your Health Navigator first. What happens next depends on the dentist and on any warranty, so ask for its terms before you book.',
      'Primero llame a su Health Navigator. Lo que sigue depende del dentista y de la garantía que haya, así que pida sus términos antes de reservar.'
    ),
  },
  {
    question: L('Is there a warranty, and who honors it?', '¿Hay garantía y quién la respalda?'),
    answer: L(
      'Any warranty comes from the dentist or clinic that treats you. Ask for its terms in your written quote, so you know what it covers and for how long before you book.',
      'Cualquier garantía la da el dentista o la clínica que le atiende. Pida sus términos en su cotización por escrito, para saber qué cubre y por cuánto tiempo antes de reservar.'
    ),
  },
  kind === 'implant'
    ? {
        question: L('Which implant brands are used?', '¿Qué marcas de implantes se usan?'),
        answer: L(
          'It depends on the dentist we find for your case. The brand and system go in your quote. Keep them with your records.',
          'Depende del dentista que encontremos para su caso. La marca y el sistema van en su cotización. Guárdelos con su expediente.'
        ),
      }
    : {
        question: L('Which materials are used?', '¿Qué materiales se usan?'),
        answer: L(
          'It depends on the dentist we find for your case. The material and the lab go in your quote. Keep them with your records.',
          'Depende del dentista que encontremos para su caso. El material y el laboratorio van en su cotización. Guárdelos con su expediente.'
        ),
      },
  {
    question: L(
      'Can my dentist in Dallas do the follow-up?',
      '¿Mi dentista en Dallas puede darme el seguimiento?'
    ),
    answer: L(
      'Ask your dentist before you go whether they’ll see you after treatment abroad. We help get your records to them, so they can see what was done.',
      'Pregúntele a su dentista antes de viajar si le atenderá después de un tratamiento en el extranjero. Le ayudamos a que su dentista reciba su expediente, para que pueda ver qué se hizo.'
    ),
  },
  {
    question: L(
      `Does U.S. dental insurance pay for ${plural.en} done in Mexico?`,
      `¿El seguro dental de EE. UU. cubre ${plural.es} en México?`
    ),
    answer: L(
      'Some plans pay part of out-of-network care abroad; many don’t. Ask your insurer in writing before you book.',
      'Algunos planes pagan parte de la atención fuera de la red en el extranjero; muchos no. Pregúntele a su aseguradora por escrito antes de reservar.'
    ),
  },
  {
    question: L(
      'How do I check that the dentist is qualified?',
      '¿Cómo verifico que el dentista está calificado?'
    ),
    answer: L(
      'Before you book, you get the dentist’s name and cédula profesional, the federal license number every licensed dentist in Mexico has. You can look it up in the SEP’s public register. A specialist should also have a cédula for the specialty.',
      'Antes de reservar, recibe el nombre del dentista y su cédula profesional, el registro federal que la SEP da a todo dentista titulado en México. Puede consultarla en el registro público de la SEP. Un especialista debe tener además una cédula de especialidad.'
    ),
    links: [
      { href: SEP_REGISTER.href, label: SEP_REGISTER.label, external: true },
      { href: VETTING_PATH, label: DENTAL_UI.vettingLink },
    ],
  },
];

const procedurePage = (page) => ({ faqs: faqsFor(page.faqNames), ...page });

export const DENTAL_PROCEDURE_PAGES = [
  procedurePage({
    slug: 'dental-implants-cancun',
    path: '/dental-implants-cancun',
    procedure: 'dental-implants',
    shortName: L('Dental implants', 'Implantes dentales'),
    schemaName: 'Dental implants',
    metaTitle: 'Dental Implants in Cancún: What’s Included, Warranty & Aftercare | MyHealth Haven',
    metaDescription:
      'Dental implants in Cancún for Dallas–Fort Worth patients: what your quote should spell out, how we look for the right dentist for your case, the warranty and aftercare at home.',
    h1: {
      title: L(
        'Dental Implants in Cancún: What’s Included and',
        'Implantes dentales en Cancún: qué incluye y'
      ),
      emphasis: L('What Happens After You Fly Home', 'qué pasa después de volver a casa'),
    },
    intro: L(
      'What your implant quote should spell out, how we look for the right dentist for your case, and who looks after you once you’re back home in Dallas–Fort Worth.',
      'Lo que debe detallar su cotización de implantes, cómo buscamos al dentista adecuado para su caso y quién le acompaña cuando vuelva a casa en Dallas–Fort Worth.'
    ),
    cta: L('Get my implant quote', 'Quiero mi cotización de implantes'),
    quoteTitle: L('Your implant quote', 'Su cotización de implantes'),
    final: {
      title: L('Ready for your', 'Pida su'),
      emphasis: L('implant quote?', 'cotización de implantes'),
    },
    card: L(
      'A post in the jawbone that holds a replacement tooth.',
      'Un poste en el hueso maxilar que sostiene un diente de reemplazo.'
    ),
    faqNames: {
      kind: 'implant',
      plural: L('dental implants', 'implantes dentales'),
      one: L('an implant', 'un implante'),
    },
    quoteLines: [
      LINE.consultation,
      {
        name: L('X-rays or 3D scan', 'Radiografías o tomografía 3D'),
        detail: L(
          'The images the dentist uses to plan where each implant goes.',
          'Las imágenes que usa el dentista para planear dónde va cada implante.'
        ),
      },
      {
        name: L('Implant brand and system', 'Marca y sistema del implante'),
        detail: L(
          'The post placed in the jawbone. Keep it with your records.',
          'El poste que se coloca en el hueso. Guárdela con su expediente.'
        ),
      },
      {
        name: L('Abutment', 'Pilar (abutment)'),
        detail: L(
          'The connector between the implant and the crown.',
          'La pieza que une el implante con la corona.'
        ),
      },
      {
        name: L('Crown material', 'Material de la corona'),
        detail: L(
          'The tooth you see, and what it’s made of.',
          'El diente que se ve y de qué está hecho.'
        ),
      },
      {
        name: L('Temporary teeth', 'Dientes provisionales'),
        detail: L('Whether you get them, and when.', 'Si los recibe y cuándo.'),
      },
      LINE.trips,
      LINE.sedation,
      LINE.medicines,
      LINE.transport,
      LINE.hotel,
      LINE.warranty,
      LINE.notIncluded,
    ],
  }),
  procedurePage({
    slug: 'all-on-4-cancun',
    path: '/all-on-4-cancun',
    procedure: 'all-on-4',
    shortName: L('All-on-4', 'All-on-4'),
    schemaName: 'All-on-4 full-arch dental implants',
    metaTitle: 'All-on-4 in Cancún: What’s Included, Warranty & Aftercare | MyHealth Haven',
    metaDescription:
      'All-on-4 in Cancún for Dallas–Fort Worth patients: what your quote should spell out, how we look for the right dentist for your case, the warranty and aftercare at home.',
    h1: {
      title: L('All-on-4 in Cancún: What’s Included and', 'All-on-4 en Cancún: qué incluye y'),
      emphasis: L('What Happens After You Fly Home', 'qué pasa después de volver a casa'),
    },
    intro: L(
      'A fixed full arch of teeth on implants. What your quote should spell out, how we look for the right dentist for your case, and who looks after you once you’re back home.',
      'Una arcada completa de dientes fijos sobre implantes. Lo que debe detallar su cotización, cómo buscamos al dentista adecuado para su caso y quién le acompaña cuando vuelva a casa.'
    ),
    cta: L('Get my All-on-4 quote', 'Quiero mi cotización de All-on-4'),
    quoteTitle: L('Your All-on-4 quote', 'Su cotización de All-on-4'),
    final: {
      title: L('Ready for your', 'Pida su'),
      emphasis: L('All-on-4 quote?', 'cotización de All-on-4'),
    },
    card: L(
      'A fixed full arch of teeth held on implants.',
      'Una arcada completa de dientes fijos sobre implantes.'
    ),
    faqNames: {
      kind: 'implant',
      plural: L('All-on-4', 'All-on-4'),
      one: L('an implant', 'un implante'),
    },
    quoteLines: [
      LINE.consultation,
      {
        name: L('X-rays or 3D scan', 'Radiografías o tomografía 3D'),
        detail: L(
          'The images the dentist uses to plan where the implants go.',
          'Las imágenes que usa el dentista para planear dónde van los implantes.'
        ),
      },
      {
        name: L('Extractions', 'Extracciones'),
        detail: L(
          'Removing any teeth left in the arch, if your case needs it.',
          'Retirar los dientes que queden en la arcada, si su caso lo necesita.'
        ),
      },
      {
        name: L('Implant brand and system', 'Marca y sistema de los implantes'),
        detail: L(
          'The posts that hold the arch, and how many your case needs.',
          'Los postes que sostienen la arcada y cuántos necesita su caso.'
        ),
      },
      {
        name: L('Temporary bridge', 'Puente provisional'),
        detail: L('Whether you get one, and when.', 'Si lo recibe y cuándo.'),
      },
      {
        name: L('Final bridge material', 'Material del puente definitivo'),
        detail: L(
          'Your permanent arch of teeth, and what it’s made of.',
          'Su arcada definitiva y de qué está hecha.'
        ),
      },
      LINE.trips,
      LINE.sedation,
      LINE.medicines,
      LINE.transport,
      LINE.hotel,
      LINE.warranty,
      LINE.notIncluded,
    ],
  }),
  procedurePage({
    slug: 'dental-crowns-cancun',
    path: '/dental-crowns-cancun',
    procedure: 'dental-crowns',
    shortName: L('Crowns', 'Coronas'),
    schemaName: 'Dental crowns',
    metaTitle: 'Dental Crowns in Cancún: What’s Included, Warranty & Aftercare | MyHealth Haven',
    metaDescription:
      'Dental crowns in Cancún for Dallas–Fort Worth patients: what your quote should spell out, how we look for the right dentist for your case, the warranty and aftercare at home.',
    h1: {
      title: L(
        'Dental Crowns in Cancún: What’s Included and',
        'Coronas dentales en Cancún: qué incluye y'
      ),
      emphasis: L('What Happens After You Fly Home', 'qué pasa después de volver a casa'),
    },
    intro: L(
      'A cap that covers a damaged tooth. What your quote should spell out, how we look for the right dentist for your case, and who looks after you once you’re back home.',
      'Una funda que cubre un diente dañado. Lo que debe detallar su cotización, cómo buscamos al dentista adecuado para su caso y quién le acompaña cuando vuelva a casa.'
    ),
    cta: L('Get my crown quote', 'Quiero mi cotización de coronas'),
    quoteTitle: L('Your crown quote', 'Su cotización de coronas'),
    final: {
      title: L('Ready for your', 'Pida su'),
      emphasis: L('crown quote?', 'cotización de coronas'),
    },
    card: L('A cap that covers a damaged tooth.', 'Una funda que cubre un diente dañado.'),
    faqNames: {
      kind: 'restoration',
      plural: L('dental crowns', 'coronas dentales'),
      one: L('a crown', 'una corona'),
    },
    quoteLines: [
      LINE.consultation,
      {
        name: L('X-rays or scan', 'Radiografías o escaneo'),
        detail: L('Images of the tooth and its root.', 'Imágenes del diente y su raíz.'),
      },
      {
        name: L('Crown material and lab', 'Material de la corona y laboratorio'),
        detail: L(
          'What the crown is made of, and who makes it.',
          'De qué está hecha la corona y quién la fabrica.'
        ),
      },
      {
        name: L('Temporary crown', 'Corona provisional'),
        detail: L(
          'Whether you get one while the final crown is made.',
          'Si recibe una mientras se fabrica la definitiva.'
        ),
      },
      LINE.trips,
      LINE.sedation,
      LINE.medicines,
      LINE.transport,
      LINE.hotel,
      LINE.warranty,
      LINE.notIncluded,
    ],
  }),
  procedurePage({
    slug: 'veneers-cancun',
    path: '/veneers-cancun',
    procedure: 'dental-veneers',
    shortName: L('Veneers', 'Carillas'),
    schemaName: 'Dental veneers',
    metaTitle: 'Veneers in Cancún: What’s Included, Warranty & Aftercare | MyHealth Haven',
    metaDescription:
      'Veneers in Cancún for Dallas–Fort Worth patients: what your quote should spell out, how we look for the right dentist for your case, the warranty and aftercare at home.',
    h1: {
      title: L('Veneers in Cancún: What’s Included and', 'Carillas en Cancún: qué incluye y'),
      emphasis: L('What Happens After You Fly Home', 'qué pasa después de volver a casa'),
    },
    intro: L(
      'Thin shells bonded to the front of your teeth. What your quote should spell out, how we look for the right dentist for your case, and who looks after you once you’re back home.',
      'Láminas delgadas que se adhieren al frente de los dientes. Lo que debe detallar su cotización, cómo buscamos al dentista adecuado para su caso y quién le acompaña cuando vuelva a casa.'
    ),
    cta: L('Get my veneer quote', 'Quiero mi cotización de carillas'),
    quoteTitle: L('Your veneer quote', 'Su cotización de carillas'),
    final: {
      title: L('Ready for your', 'Pida su'),
      emphasis: L('veneer quote?', 'cotización de carillas'),
    },
    card: L(
      'Thin shells bonded to the front of your teeth.',
      'Láminas delgadas que se adhieren al frente de los dientes.'
    ),
    faqNames: {
      kind: 'restoration',
      plural: L('veneers', 'carillas'),
      one: L('a veneer', 'una carilla'),
    },
    quoteLines: [
      LINE.consultation,
      {
        name: L('Smile design', 'Diseño de sonrisa'),
        detail: L(
          'How the shape and shade are planned, and whether you see a preview first.',
          'Cómo se planean la forma y el tono, y si ve una vista previa antes.'
        ),
      },
      {
        name: L('Veneer material and lab', 'Material de las carillas y laboratorio'),
        detail: L(
          'What the veneers are made of, who makes them, and how many teeth they cover.',
          'De qué están hechas las carillas, quién las fabrica y en cuántos dientes se colocan.'
        ),
      },
      {
        name: L('Temporary veneers', 'Carillas provisionales'),
        detail: L(
          'Whether you get them while the final veneers are made.',
          'Si las recibe mientras se fabrican las definitivas.'
        ),
      },
      LINE.trips,
      LINE.medicines,
      LINE.transport,
      LINE.hotel,
      LINE.warranty,
      LINE.notIncluded,
    ],
  }),
];

export const getDentalPage = (slug) => DENTAL_PROCEDURE_PAGES.find((page) => page.slug === slug);

/* what a written quote should spell out: the section's own words */
export const DENTAL_QUOTE_LINES = {
  title: L('What your quote', 'Lo que su cotización'),
  emphasis: L('spells out', 'debe detallar'),
  lead: L(
    'Before you book, your written quote should answer each line below for your case. If one is missing, ask your Health Navigator.',
    'Antes de reservar, su cotización por escrito debe responder cada punto de esta lista para su caso. Si falta alguno, pregúntele a su Health Navigator.'
  ),
};

export const DENTAL_HUB = {
  path: DENTAL_HUB_PATH,
  metaTitle: 'Dental Care in Cancún: Implants, All-on-4, Crowns & Veneers | MyHealth Haven',
  metaDescription:
    'Dental implants, All-on-4, crowns and veneers in Cancún for Dallas–Fort Worth patients. A bilingual Health Navigator looks for a dentist who fits your case and stays with you through aftercare at home.',
  h1: { title: L('Dental care', 'Atención dental'), emphasis: L('in Cancún', 'en Cancún') },
  intro: L(
    'Implants, All-on-4, crowns and veneers. A bilingual Health Navigator learns what you need, looks for a dentist who fits your case, and stays in touch once you’re home.',
    'Implantes, All-on-4, coronas y carillas. Un Health Navigator bilingüe averigua qué necesita, busca un dentista que se ajuste a su caso y sigue en contacto cuando ya esté en casa.'
  ),
  cta: L('Get my dental quote', 'Quiero mi cotización dental'),
  quoteTitle: L('Your dental quote', 'Su cotización dental'),
  final: {
    title: L('Ready for your', 'Pida su'),
    emphasis: L('dental quote?', 'cotización dental'),
  },
  treatments: {
    title: L('Choose your', 'Elija su'),
    emphasis: L('treatment', 'tratamiento'),
    lead: L(
      'Each page covers what your quote should spell out, how we look for your dentist, and aftercare at home.',
      'Cada página explica lo que debe detallar su cotización, cómo buscamos a su dentista y el cuidado al volver a casa.'
    ),
  },
  compare: {
    title: L('What every dental quote', 'Lo que toda cotización dental'),
    emphasis: L('should answer', 'debe responder'),
    lead: L(
      'Compare quotes on these five points, not on price alone. The implants page shows each one in full.',
      'Compare las cotizaciones por estos cinco puntos, no solo por el precio. La página de implantes explica cada uno.'
    ),
  },
  checklist: [
    {
      title: L('What’s included, and what isn’t', 'Qué incluye y qué no'),
      body: L(
        'From the exam to the hotel, line by line.',
        'Desde la valoración hasta el hotel, punto por punto.'
      ),
      anchor: 'included',
    },
    {
      title: L('Trips and days in Cancún', 'Viajes y días en Cancún'),
      body: L('How many, and how long each one takes.', 'Cuántos y cuánto dura cada uno.'),
      anchor: 'included',
    },
    {
      title: L('Brands and materials', 'Marcas y materiales'),
      body: L(
        'In writing, to keep with your records.',
        'Por escrito, para guardarlos con su expediente.'
      ),
      anchor: 'included',
    },
    {
      title: L('The warranty', 'La garantía'),
      body: L(
        'What it covers, for how long, and who honors it.',
        'Qué cubre, por cuánto tiempo y quién la respalda.'
      ),
      anchor: 'aftercare',
    },
    {
      title: L('Your dentist’s name and license', 'Nombre y cédula profesional de su dentista'),
      body: L(
        'A cédula profesional you can check yourself.',
        'Una cédula profesional que puede verificar usted mismo.'
      ),
      anchor: 'dentist',
    },
  ],
};
