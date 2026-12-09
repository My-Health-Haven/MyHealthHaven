/*
 * The dental pages: the /dental hub and one page per procedure, all from one
 * template (src/components/dental/DentalProcedurePage.jsx).
 *
 * No prices anywhere: no figures, ranges or "from $", and no offers or
 * priceRange in the schema. Facts that only the team can give (clinic,
 * dentists, credentials, warranty, what's included, timelines, materials,
 * patient stories) are written as [TO CONFIRM: ...]; the pages show each one
 * as a highlighted tag so nothing unconfirmed can pass as fact.
 *
 * DENTAL_PAGES_LIVE stays false until the team confirms the content. While it
 * is false the pages are noindex and stay out of the sitemap. Flip it in the
 * same change that replaces the last [TO CONFIRM].
 */
export const DENTAL_PAGES_LIVE = false;

export const DENTAL_HUB_PATH = '/dental';
export const VETTING_PATH = '/library/getting-started/how-we-vet-hospitals';

export const REVIEWER = {
  name: '[TO CONFIRM: reviewer name and credentials]',
  date: '[TO CONFIRM: review date]',
};

export const CDC_SOURCE = {
  label: 'CDC Yellow Book 2026, “Medical Tourism”',
  href: 'https://www.cdc.gov/yellow-book/hcp/health-care-abroad/medical-tourism.html',
  dated: 'page dated April 23, 2025',
};

/* the items every dental quote should mark as included or not */
const SHARED_ITEMS = {
  consultation: {
    name: 'Consultation',
    detail: 'An exam with the treating dentist before any work starts.',
  },
  scan: {
    name: '3D scan',
    detail: 'A CBCT scan that shows the bone where each implant will go.',
  },
  sedation: {
    name: 'Sedation',
    detail: 'Medicine that keeps you calm or asleep during treatment. [TO CONFIRM: types offered]',
  },
  medicines: {
    name: 'Medicines',
    detail: 'Prescriptions you take after treatment.',
  },
  transport: {
    name: 'Local transport',
    detail: 'Rides between the airport, your hotel and the clinic.',
  },
  hotel: { name: 'Hotel', detail: 'Where you stay during each trip.' },
};

/*
 * included: true (included), false (not included) or null (not confirmed yet,
 * shown as [TO CONFIRM]). Every item starts as null until the clinic confirms.
 */
const item = (base, included = null) => ({ ...base, included });

const safetyFor = (kind) => ({
  risks: [
    {
      title: 'Infection',
      body: 'The CDC names infections as the most common complication of care abroad.',
    },
    {
      title: 'Work that doesn’t hold',
      body:
        kind === 'implant'
          ? 'An implant can fail to fuse with the bone, or the gum around it can become infected, wherever the work is done. [TO CONFIRM: reviewing dentist to approve this line]'
          : 'A crown or veneer can chip, come loose or fit badly, wherever the work is done. [TO CONFIRM: reviewing dentist to approve this line]',
    },
    {
      title: 'Different rules',
      body: 'The CDC notes that licensing oversight, clinic standards and checks on medicines and devices abroad may not match U.S. rules.',
    },
    {
      title: 'Problems after you’re home',
      body: 'If something goes wrong once you’re back in Dallas, you need a plan, and the CDC warns follow-up care can cost extra.',
    },
  ],
  ours: [
    {
      title: 'We check the clinic first',
      body: 'Licences, experience and the facility, before we recommend anyone.',
      link: { href: VETTING_PATH, label: 'Our vetting standards' },
    },
    {
      title: 'Your quote comes in writing',
      body: 'So you can see what’s included before you book anything.',
    },
    {
      title: 'One bilingual contact',
      body: 'Your Health Navigator, before, during and after the trip.',
    },
    {
      title: 'Records and a plan for home',
      body: '[TO CONFIRM: records in English to take home, and how we work with your Dallas dentist]',
    },
  ],
  advice: [
    'Talk with your dentist or doctor at home before you book.',
    'See a travel medicine specialist 4–6 weeks before you travel.',
    'Confirm what the quote includes and whether follow-up costs extra.',
    'Ask for copies of your records in English.',
    'If something feels wrong after you’re home, get care right away.',
  ],
});

const WHO_TREATS_YOU = {
  clinic: {
    name: '[TO CONFIRM: clinic name]',
    address: '[TO CONFIRM: street address in Cancún]',
    photos: ['[TO CONFIRM: real photo of the clinic]', '[TO CONFIRM: real photo of the team]'],
  },
  dentists: [
    {
      name: '[TO CONFIRM: dentist name]',
      specialty: '[TO CONFIRM: specialty]',
      cedula: '[TO CONFIRM: cédula profesional number]',
      years: '[TO CONFIRM: years in practice]',
    },
  ],
  howToCheck:
    'Every licensed dentist in Mexico has a cédula profesional, a federal licence number. You can look it up in the SEP’s Registro Nacional de Profesionistas. [TO CONFIRM: link to the SEP register]',
};

const STORIES = {
  lead: 'Stories from dental patients will appear here, each one shared with the patient’s written consent.',
  slots: [
    '[TO CONFIRM: dental patient story, with signed consent]',
    '[TO CONFIRM: dental patient story, with signed consent]',
  ],
};

/* FAQ answers shared by every procedure page; kind is 'implant' or 'restoration' */
const sharedFaqs = ({ name, plural, kind }) => [
  {
    question: `Is it worth going to Mexico for ${plural}?`,
    answer: `It can be, if the whole plan works for you: the trips, the time off, and aftercare at home. Get a written quote from us and one from your Dallas dentist, and compare them line by line.`,
  },
  {
    question: 'Is Cancún a good place for dental work?',
    answer:
      'Cancún has nonstop flights from DFW, so the trips are short. [TO CONFIRM: why this clinic, and its experience with U.S. patients]',
  },
  {
    question: 'How many trips do I need, and how long does it take?',
    answer: `[TO CONFIRM: number of trips, days in Cancún each time, and time between trips for ${name}]. Your scan decides the final plan.`,
  },
  {
    question:
      kind === 'implant'
        ? 'How long do implants and full-arch bridges last?'
        : `How long do ${plural} last?`,
    answer: '[TO CONFIRM: answer from the reviewing dentist, with a source]',
  },
  {
    question: `What happens if ${kind === 'implant' ? 'an implant fails' : `a ${name.replace(/s$/, '')} fails`} after I get home?`,
    answer:
      'Call your Health Navigator first. [TO CONFIRM: the steps, and who pays for the return trip, the repair and the hotel]',
  },
  {
    question: 'Is there a warranty, and who honors it?',
    answer: '[TO CONFIRM: what the warranty covers, for how long, and who honors it]',
  },
  kind === 'implant'
    ? {
        question: 'Which implant brands do your dentists use?',
        answer:
          '[TO CONFIRM: implant brands and systems]. Ask for the brand in writing: a dentist at home needs it for any repair.',
      }
    : {
        question: 'Which materials and labs do your dentists use?',
        answer:
          '[TO CONFIRM: materials and dental lab]. Ask for them in writing: a dentist at home needs them for any repair.',
      },
  {
    question: 'Can my dentist in Dallas do the follow-up?',
    answer:
      kind === 'implant'
        ? '[TO CONFIRM: how the Health Navigator works with your Dallas dentist]. Either way, bring your records home: implant brand, lot numbers and X-rays.'
        : '[TO CONFIRM: how the Health Navigator works with your Dallas dentist]. Either way, bring your records home: materials, lab and X-rays.',
  },
  {
    question: `Does U.S. dental insurance pay for ${plural} done in Mexico?`,
    answer:
      'Some plans pay part of out-of-network care abroad; many don’t. Ask your insurer in writing before you book. [TO CONFIRM: whether we give itemized receipts for claims]',
  },
  {
    question: 'How do I check that the dentist is qualified?',
    answer:
      'Ask for the dentist’s cédula profesional, the federal licence number every dentist in Mexico has, and look it up in the SEP’s national register. A specialist also has a cédula for the specialty.',
    link: { href: VETTING_PATH, label: 'Our vetting standards' },
  },
];

const procedurePage = (page) => ({
  safety: safetyFor(page.faqNames.kind),
  who: WHO_TREATS_YOU,
  stories: STORIES,
  faqs: sharedFaqs(page.faqNames),
  ...page,
});

export const DENTAL_PROCEDURE_PAGES = [
  procedurePage({
    slug: 'dental-implants-cancun',
    path: '/dental-implants-cancun',
    procedure: 'dental-implants',
    shortName: 'Dental implants',
    schemaName: 'Dental implants',
    metaTitle: 'Dental Implants in Cancún: What’s Included, Warranty & Aftercare | MyHealth Haven',
    metaDescription:
      'Dental implants in Cancún for Dallas–Fort Worth patients: what your quote includes, the two trips, the warranty, aftercare at home and who treats you.',
    h1: {
      title: 'Dental Implants in Cancún: What’s Included and',
      emphasis: 'What Happens After You Fly Home',
    },
    intro:
      'What your implant quote covers, how the two trips work, and who looks after you once you’re back home in Dallas–Fort Worth.',
    cta: 'Get my implant quote',
    quoteTitle: 'Your implant quote',
    card: 'A post in the jawbone that holds a replacement tooth.',
    forWhom: 'Often for one or more missing teeth.',
    faqNames: { name: 'implants', plural: 'dental implants', kind: 'implant' },
    included: [
      item(SHARED_ITEMS.consultation),
      item(SHARED_ITEMS.scan),
      item({ name: 'Implant', detail: 'The post placed in the jawbone. [TO CONFIRM: brand]' }),
      item({ name: 'Abutment', detail: 'The connector between the implant and the crown.' }),
      item({ name: 'Crown', detail: 'The tooth you see. [TO CONFIRM: material]' }),
      item({ name: 'Temporary teeth', detail: 'What you wear while the implant heals.' }),
      item(SHARED_ITEMS.sedation),
      item(SHARED_ITEMS.medicines),
      item(SHARED_ITEMS.transport),
      item(SHARED_ITEMS.hotel),
    ],
    excluded: [
      '[TO CONFIRM: what is not included, for example flights, or extra implants or bone grafting found at the scan]',
    ],
    trips: {
      lead: 'Implants need time to fuse with the bone, so treatment is split into two trips, with healing at home in between.',
      stops: [
        {
          place: 'Cancún',
          label: 'Trip 1',
          title: 'Exam, scan and implant surgery',
          body: 'The dentist examines you, takes a 3D scan and places the implants. [TO CONFIRM: whether you fly home with temporary teeth]',
          time: '[TO CONFIRM: days in Cancún]',
        },
        {
          place: 'Home',
          label: 'Healing',
          title: 'Healing at home, with video check-ins',
          body: 'The implants fuse with the bone while you get on with life. Your Health Navigator checks in by video. [TO CONFIRM: how often, and who joins]',
          time: '[TO CONFIRM: months]',
        },
        {
          place: 'Cancún',
          label: 'Trip 2',
          title: 'Your final teeth',
          body: 'Your permanent crowns or bridge are fitted and checked for bite and comfort.',
          time: '[TO CONFIRM: days in Cancún]',
        },
      ],
      note: 'Your scan decides the final plan. Some cases need bone grafting first, to strengthen the jaw, which adds time.',
    },
    materials: [
      { name: 'Implant brand and system', value: '[TO CONFIRM]' },
      { name: 'Abutment', value: '[TO CONFIRM: stock or custom, and brand]' },
      { name: 'Crown material', value: '[TO CONFIRM: for example zirconia or porcelain]' },
      { name: 'Temporary teeth', value: '[TO CONFIRM: material]' },
    ],
  }),
  procedurePage({
    slug: 'all-on-4-cancun',
    path: '/all-on-4-cancun',
    procedure: 'all-on-4',
    shortName: 'All-on-4',
    schemaName: 'All-on-4 full-arch dental implants',
    metaTitle: 'All-on-4 in Cancún: What’s Included, Warranty & Aftercare | MyHealth Haven',
    metaDescription:
      'All-on-4 in Cancún for Dallas–Fort Worth patients: what your quote includes, the trips, the warranty, aftercare at home and who treats you.',
    h1: {
      title: 'All-on-4 in Cancún: What’s Included and',
      emphasis: 'What Happens After You Fly Home',
    },
    intro:
      'A full arch of fixed teeth on four implants. What your quote covers, how the trips work, and who looks after you once you’re back home in Dallas–Fort Worth.',
    cta: 'Get my All-on-4 quote',
    quoteTitle: 'Your All-on-4 quote',
    card: 'A fixed full arch of teeth held on four implants.',
    forWhom: 'Often for a full arch of missing or failing teeth.',
    faqNames: { name: 'All-on-4', plural: 'All-on-4', kind: 'implant' },
    included: [
      item(SHARED_ITEMS.consultation),
      item(SHARED_ITEMS.scan),
      item({
        name: 'Extractions',
        detail: 'Removing any teeth that remain in the arch. [TO CONFIRM]',
      }),
      item({ name: 'Four implants', detail: 'The posts that hold the arch. [TO CONFIRM: brand]' }),
      item({ name: 'Abutments', detail: 'The connectors between the implants and the bridge.' }),
      item({ name: 'Temporary bridge', detail: 'The teeth you wear while the implants heal.' }),
      item({
        name: 'Final bridge',
        detail: 'Your permanent arch of teeth. [TO CONFIRM: material]',
      }),
      item(SHARED_ITEMS.sedation),
      item(SHARED_ITEMS.medicines),
      item(SHARED_ITEMS.transport),
      item(SHARED_ITEMS.hotel),
    ],
    excluded: [
      '[TO CONFIRM: what is not included, for example flights, a second arch, or bone grafting found at the scan]',
    ],
    trips: {
      lead: 'The implants need time to fuse with the bone, so the final bridge comes on a second trip.',
      stops: [
        {
          place: 'Cancún',
          label: 'Trip 1',
          title: 'Implants and a temporary bridge',
          body: 'Exam, 3D scan, any extractions, four implants and a temporary bridge. [TO CONFIRM: whether the temporary bridge is fitted on this trip]',
          time: '[TO CONFIRM: days in Cancún]',
        },
        {
          place: 'Home',
          label: 'Healing',
          title: 'Healing at home, with video check-ins',
          body: 'The implants fuse with the bone. Your Health Navigator checks in by video. [TO CONFIRM: how often, and who joins]',
          time: '[TO CONFIRM: months]',
        },
        {
          place: 'Cancún',
          label: 'Trip 2',
          title: 'Your final bridge',
          body: 'The permanent bridge is fitted and checked for bite and comfort.',
          time: '[TO CONFIRM: days in Cancún]',
        },
      ],
      note: 'Your scan decides the final plan. [TO CONFIRM: when a case needs more than four implants]',
    },
    materials: [
      { name: 'Implant brand and system', value: '[TO CONFIRM]' },
      { name: 'Abutments', value: '[TO CONFIRM]' },
      {
        name: 'Final bridge material',
        value: '[TO CONFIRM: for example zirconia or acrylic on a titanium bar]',
      },
      { name: 'Temporary bridge', value: '[TO CONFIRM: material]' },
    ],
  }),
  procedurePage({
    slug: 'dental-crowns-cancun',
    path: '/dental-crowns-cancun',
    procedure: 'dental-crowns',
    shortName: 'Crowns',
    schemaName: 'Dental crowns',
    metaTitle: 'Dental Crowns in Cancún: What’s Included, Warranty & Aftercare | MyHealth Haven',
    metaDescription:
      'Dental crowns in Cancún for Dallas–Fort Worth patients: what your quote includes, the visits, the warranty, aftercare at home and who treats you.',
    h1: {
      title: 'Dental Crowns in Cancún: What’s Included and',
      emphasis: 'What Happens After You Fly Home',
    },
    intro:
      'A cap that covers and protects a damaged tooth. What your quote covers, how the visits work, and who looks after you once you’re back home.',
    cta: 'Get my crown quote',
    quoteTitle: 'Your crown quote',
    card: 'A cap that covers and protects a damaged tooth.',
    forWhom: 'Often for a cracked, worn or heavily filled tooth.',
    faqNames: { name: 'crowns', plural: 'dental crowns', kind: 'restoration' },
    included: [
      item(SHARED_ITEMS.consultation),
      item({
        name: 'X-rays or scan',
        detail: 'Images of the tooth and root. [TO CONFIRM: X-ray or 3D scan]',
      }),
      item({ name: 'Tooth preparation', detail: 'Shaping the tooth so the crown fits.' }),
      item({ name: 'Temporary crown', detail: 'What you wear while the final crown is made.' }),
      item({ name: 'Final crown', detail: 'The crown you keep. [TO CONFIRM: material and lab]' }),
      item(SHARED_ITEMS.sedation),
      item(SHARED_ITEMS.medicines),
      item(SHARED_ITEMS.transport),
      item(SHARED_ITEMS.hotel),
    ],
    excluded: [
      '[TO CONFIRM: what is not included, for example flights, root canals or fillings found at the exam]',
    ],
    trips: {
      lead: 'Crowns are usually made in a lab after the tooth is prepared, so there is a gap between the first visit and the fitting.',
      stops: [
        {
          place: 'Cancún',
          label: 'Visit 1',
          title: 'Exam and preparation',
          body: 'The dentist examines the tooth, prepares it and takes a scan or impression. [TO CONFIRM: whether you leave with a temporary crown]',
          time: '[TO CONFIRM: days]',
        },
        {
          place: '[TO CONFIRM: Cancún or home]',
          label: 'Lab time',
          title: 'Your crown is made',
          body: '[TO CONFIRM: whether you wait in Cancún or fly home between visits]',
          time: '[TO CONFIRM: days]',
        },
        {
          place: 'Cancún',
          label: 'Fitting',
          title: 'Your final crown',
          body: 'The crown is fitted and checked for bite and comfort.',
          time: '[TO CONFIRM: days]',
        },
      ],
      note: '[TO CONFIRM: one trip or two, and when a same-day crown is possible]',
    },
    materials: [
      { name: 'Crown material', value: '[TO CONFIRM: for example zirconia, porcelain or e.max]' },
      { name: 'Dental lab', value: '[TO CONFIRM]' },
      { name: 'Temporary crown', value: '[TO CONFIRM: material]' },
    ],
  }),
  procedurePage({
    slug: 'veneers-cancun',
    path: '/veneers-cancun',
    procedure: 'dental-veneers',
    shortName: 'Veneers',
    schemaName: 'Dental veneers',
    metaTitle: 'Veneers in Cancún: What’s Included, Warranty & Aftercare | MyHealth Haven',
    metaDescription:
      'Veneers in Cancún for Dallas–Fort Worth patients: what your quote includes, the visits, the warranty, aftercare at home and who treats you.',
    h1: {
      title: 'Veneers in Cancún: What’s Included and',
      emphasis: 'What Happens After You Fly Home',
    },
    intro:
      'Thin shells bonded to the front of your teeth. What your quote covers, how the visits work, and who looks after you once you’re back home.',
    cta: 'Get my veneer quote',
    quoteTitle: 'Your veneer quote',
    card: 'Thin shells bonded to the front of your teeth.',
    forWhom: 'Often for chipped, stained or uneven front teeth.',
    faqNames: { name: 'veneers', plural: 'veneers', kind: 'restoration' },
    included: [
      item(SHARED_ITEMS.consultation),
      item({
        name: 'Smile design',
        detail:
          'A plan of the shape and shade before any work. [TO CONFIRM: digital preview or mock-up]',
      }),
      item({ name: 'Tooth preparation', detail: 'Any shaping the teeth need first. [TO CONFIRM]' }),
      item({
        name: 'Temporary veneers',
        detail: 'What you wear while the final veneers are made.',
      }),
      item({
        name: 'Final veneers',
        detail: 'The veneers you keep. [TO CONFIRM: material and how many teeth]',
      }),
      item(SHARED_ITEMS.medicines),
      item(SHARED_ITEMS.transport),
      item(SHARED_ITEMS.hotel),
    ],
    excluded: [
      '[TO CONFIRM: what is not included, for example flights, whitening, or crowns or fillings found at the exam]',
    ],
    trips: {
      lead: 'Veneers are made in a lab to fit your teeth, so there is a gap between the first visit and the fitting.',
      stops: [
        {
          place: 'Cancún',
          label: 'Visit 1',
          title: 'Exam, smile design and preparation',
          body: 'The dentist examines your teeth, plans the shape and shade, and prepares the teeth. [TO CONFIRM: temporary veneers]',
          time: '[TO CONFIRM: days]',
        },
        {
          place: '[TO CONFIRM: Cancún or home]',
          label: 'Lab time',
          title: 'Your veneers are made',
          body: '[TO CONFIRM: whether you wait in Cancún or fly home between visits]',
          time: '[TO CONFIRM: days]',
        },
        {
          place: 'Cancún',
          label: 'Fitting',
          title: 'Your final veneers',
          body: 'The veneers are bonded and checked for bite, shade and comfort.',
          time: '[TO CONFIRM: days]',
        },
      ],
      note: '[TO CONFIRM: one trip or two]',
    },
    materials: [
      { name: 'Veneer material', value: '[TO CONFIRM: for example porcelain, e.max or composite]' },
      { name: 'Dental lab', value: '[TO CONFIRM]' },
      { name: 'Bonding', value: '[TO CONFIRM]' },
    ],
  }),
];

export const getDentalPage = (slug) => DENTAL_PROCEDURE_PAGES.find((page) => page.slug === slug);

/* how MyHealth Haven works, for dental care: the home page's three steps,
 * reworded for a dental clinic (no hospitals, surgery or "all-inclusive") */
export const DENTAL_STEPS = [
  {
    title: 'Talk with a Health Navigator',
    body: 'Share your goals, your dental history and your questions in a confidential conversation.',
  },
  {
    title: 'Get your quote in writing',
    body: 'We match you with a vetted dental clinic and send your quote in writing, so you can check every line before you book.',
  },
  {
    title: 'Travel, treatment and home',
    body: 'We coordinate the trip with the clinic and stay in touch while you heal at home.',
  },
];

export const DENTAL_HUB = {
  path: DENTAL_HUB_PATH,
  metaTitle: 'Dental Care in Cancún: Implants, All-on-4, Crowns & Veneers | MyHealth Haven',
  metaDescription:
    'Dental implants, All-on-4, crowns and veneers in Cancún for Dallas–Fort Worth patients, planned with a bilingual Health Navigator from your first call to aftercare at home.',
  h1: { title: 'Dental care', emphasis: 'in Cancún' },
  intro:
    'Implants, All-on-4, crowns and veneers, planned with a bilingual Health Navigator who coordinates your trip and stays in touch while you recover at home.',
  cta: 'Get my dental quote',
  quoteTitle: 'Your dental quote',
  checklist: [
    {
      title: 'What’s included',
      body: 'Every item marked included or not, from the scan to the hotel.',
      anchor: 'included',
    },
    { title: 'The trips', body: 'How many, how long, and what happens on each.', anchor: 'trips' },
    {
      title: 'The materials',
      body: 'Implant brand and crown material, in writing.',
      anchor: 'materials',
    },
    {
      title: 'After you fly home',
      body: 'The warranty, who pays if something fails, your records.',
      anchor: 'aftercare',
    },
    {
      title: 'Who treats you',
      body: 'The clinic, and each dentist’s licence number.',
      anchor: 'who',
    },
  ],
};
