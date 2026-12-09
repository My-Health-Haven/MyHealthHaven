import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded';
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded';
import MedicalServicesRoundedIcon from '@mui/icons-material/MedicalServicesRounded';
import ExploreRoundedIcon from '@mui/icons-material/ExploreRounded';
import VerifiedUserRoundedIcon from '@mui/icons-material/VerifiedUserRounded';
import CalculateRoundedIcon from '@mui/icons-material/CalculateRounded';
import MonitorHeartRoundedIcon from '@mui/icons-material/MonitorHeartRounded';

// ─── Page copy (EN + ES) ─────────────────────────────────────────────────
// Edit any string here to retitle pills, categories, the trust line, etc.
export const LIBRARY_PAGE_COPY = {
  en: {
    title: 'Learning Library',
    subtitle:
      'Calm, evidence-based guides to cross-border care, helping patients evaluate options with clarity.',
    cta: 'Start With the Basics',
    featuredTopics: 'Featured Topics',
    viewAllArticles: 'View all articles',
    exploreByCategory: 'Explore by Category',
    guideLabel: 'Guide',
    readArticle: 'Read Article',
    trustLine: 'Evidence-based. Patient-focused. Always in your best interest.',
    governmentResourcesTitle: 'Government Resources',
    governmentResourcesBody: 'Official information on medical travel, safety, and care planning.',
    pillBasics: 'Medical Travel Basics',
    pillVetting: 'Hospital Vetting',
    pillSafety: 'Safety & Recovery',
    pillUsDoctor: 'Working With Your U.S. Doctor',
    categoryGettingStartedTitle: 'Getting Started',
    categoryGettingStartedDesc: 'Essentials to understand your options and next steps.',
    categoryChoosingTitle: 'Choosing a Provider',
    categoryChoosingDesc: 'How we vet hospitals, surgeons, and care teams.',
    categoryCostsTitle: 'Costs & Planning',
    categoryCostsDesc: 'Transparent guidance on costs, payments, and logistics.',
    categoryRecoveryTitle: 'Recovery & Follow-up',
    categoryRecoveryDesc: 'Safe recovery and ongoing care after you return home.',
  },
  es: {
    title: 'Biblioteca de Aprendizaje',
    subtitle:
      'Guias claras y basadas en evidencia para ayudarle a evaluar opciones de atencion transfronteriza con confianza.',
    cta: 'Comience Con Lo Basico',
    featuredTopics: 'Temas Destacados',
    viewAllArticles: 'Ver todos los articulos',
    exploreByCategory: 'Explorar por Categoria',
    guideLabel: 'Guia',
    readArticle: 'Leer Articulo',
    trustLine: 'Basado en evidencia. Centrado en el paciente. Siempre en su mejor interes.',
    governmentResourcesTitle: 'Recursos Oficiales',
    governmentResourcesBody:
      'Informacion oficial sobre viaje medico, seguridad y planificacion de la atencion.',
    pillBasics: 'Fundamentos de Viaje Medico',
    pillVetting: 'Evaluacion de Hospitales',
    pillSafety: 'Seguridad y Recuperacion',
    pillUsDoctor: 'Trabajando Con Su Medico de EE.UU.',
    categoryGettingStartedTitle: 'Primeros Pasos',
    categoryGettingStartedDesc: 'Lo esencial para entender sus opciones y proximos pasos.',
    categoryChoosingTitle: 'Eligiendo un Proveedor',
    categoryChoosingDesc: 'Como evaluamos hospitales, cirujanos y equipos de atencion.',
    categoryCostsTitle: 'Costos y Planificacion',
    categoryCostsDesc: 'Guia transparente sobre costos, pagos y logistica.',
    categoryRecoveryTitle: 'Recuperacion y Seguimiento',
    categoryRecoveryDesc: 'Recuperacion segura y atencion continua despues de regresar a casa.',
  },
};

// ─── Hero pills (4) ──────────────────────────────────────────────────────
// To swap an icon: replace the `Icon` reference with any other component
// (MUI icon or your own SVG component). The pill auto-renders <Icon />.
// To swap a label: edit `pillBasics`, `pillVetting`, etc. above.
export const LIBRARY_HERO_PILLS = [
  { key: 'basics', labelKey: 'pillBasics', Icon: MenuBookRoundedIcon },
  { key: 'vetting', labelKey: 'pillVetting', Icon: ShieldRoundedIcon },
  { key: 'safety', labelKey: 'pillSafety', Icon: FavoriteBorderRoundedIcon },
  { key: 'usDoctor', labelKey: 'pillUsDoctor', Icon: MedicalServicesRoundedIcon },
];

// ─── Explore by Category cards (4) ───────────────────────────────────────
// Same swap pattern: replace `Icon` to change the icon; edit copy keys above
// to change titles/descriptions.
// `slug` links the card to its category hub at /library/<slug>. A card is only
// clickable once that slug also exists in LIBRARY_CATEGORY_DETAILS below AND has
// a matching route folder under src/app/(main)/library/<slug>/.
export const LIBRARY_CATEGORIES = [
  {
    key: 'gettingStarted',
    slug: 'getting-started',
    titleKey: 'categoryGettingStartedTitle',
    descKey: 'categoryGettingStartedDesc',
    Icon: ExploreRoundedIcon,
  },
  {
    key: 'choosing',
    slug: 'choosing-a-provider',
    titleKey: 'categoryChoosingTitle',
    descKey: 'categoryChoosingDesc',
    Icon: VerifiedUserRoundedIcon,
  },
  {
    key: 'costs',
    slug: 'costs-and-planning',
    titleKey: 'categoryCostsTitle',
    descKey: 'categoryCostsDesc',
    Icon: CalculateRoundedIcon,
  },
  {
    key: 'recovery',
    slug: 'recovery-and-follow-up',
    titleKey: 'categoryRecoveryTitle',
    descKey: 'categoryRecoveryDesc',
    Icon: MonitorHeartRoundedIcon,
  },
];

// ─── Featured articles ───────────────────────────────────────────────────
// To add a real hero image: set `image` to a path under /public, e.g.
//   image: '/library/hospital-vetting.webp'
// The card auto-renders next/image. Until then, a gradient placeholder shows.
export const LIBRARY_ARTICLES = [
  {
    slug: 'is-medical-travel-right-for-me',
    category: 'Getting Started',
    categorySlug: 'getting-started',
    type: 'Guide',
    featured: true,
    author: 'MyHealth Haven',
    date: '2026-01-15',
    title: 'Is Medical Travel Right for Me?',
    summary:
      'A balanced guide to understanding benefits, risks, and the less-obvious questions worth answering before you commit.',
    image: '/Is medical travel right for me.png',
    imageAlt: 'Is medical travel right for me',
    content: `Medical travel is rarely a decision about price alone. Patients usually weigh timing, continuity of care, physician confidence, travel tolerance, and the support they will need before and after treatment.

The right candidate is someone who can evaluate care options methodically. That means reviewing diagnosis details, understanding what part of the journey can happen remotely, and confirming how records, imaging, and follow-up will be shared with providers on both sides of the border.

It is also important to be honest about recovery. Even if the procedure itself is straightforward, the practical questions matter: how long you may need to stay in Mexico, whether you will need a companion, and how quickly you can return to work or regular activity.

If those questions can be answered clearly and the care pathway is well coordinated, medical travel can become a structured alternative instead of a leap into the unknown.`,
  },
  {
    slug: 'how-we-vet-hospitals',
    category: 'Getting Started',
    categorySlug: 'getting-started',
    type: 'Guide',
    featured: true,
    author: 'MyHealth Haven',
    date: '2026-02-05',
    title: 'How We Vet Hospitals and Surgeons',
    summary:
      'Our standards for evaluating physicians, facilities, and communication so patients are not left guessing.',
    image: '/how we vet hospitals and surgeons.png',
    imageAlt: 'How we vet hospitals and surgeons',
    content: `Vetting starts with credentials, but it cannot stop there. A trustworthy care partner should show clear licensure, relevant procedural experience, and a facility environment that can support the complexity of the case being considered.

We also look for operational clarity. Patients need understandable pricing, realistic timelines, documented pre-op and post-op expectations, and a reliable point of contact who can answer questions before travel begins.

Communication quality matters just as much as clinical quality. When records move across borders, patients need teams that can coordinate imaging, lab work, consultations, and recovery instructions without creating avoidable confusion.

The goal is not to present a long list of providers. It is to narrow the field to options that feel legible, accountable, and appropriate for the patient in front of us.

Planning dental work? The [dental implants page](/dental-implants-cancun) shows how to check a dentist's cédula profesional, what your quote should include and what happens after you fly home. See all [dental care in Cancún](/dental).`,
  },
  {
    slug: 'talking-to-your-us-doctor',
    category: 'Getting Started',
    categorySlug: 'getting-started',
    type: 'Guide',
    featured: true,
    author: 'MyHealth Haven',
    date: '2026-02-20',
    title: 'Talking to Your U.S. Doctor About Care in Mexico',
    summary:
      'Suggested questions and framing that help preserve continuity of care before you travel and after you return home.',
    seoTitle: 'Talking to Your U.S. Doctor About Mexico',
    image: '/talking to your us doctor about care in mexico.png',
    imageAlt: 'Talking to your US doctor about care in Mexico',
    content: `Your U.S. physician may not choose the overseas provider for you, but they can still be an important part of the planning process. A productive conversation usually starts with records, diagnosis details, and a clear explanation of what procedure you are considering and why.

Ask what information they would want from the treating team in Mexico. Imaging reports, operative notes, medication plans, and recovery guidance are often the documents that matter most for continuity once you return.

It is also helpful to discuss follow-up expectations in advance. Understanding who will monitor healing, how complications would be handled, and when you should check back in locally can prevent gaps after travel.

When everyone understands the same plan, the conversation becomes less about geography and more about making sure care stays coordinated from start to finish.`,
  },
  // PLACEHOLDER ARTICLE: generic, non-clinical sample content. Replace the
  // prose, FAQs, author, and dates with reviewed copy before relying on it.
  // `noindex` keeps it out of search and the sitemap until then: delete that
  // line when the reviewed copy is in.
  {
    slug: 'how-to-prepare-for-your-first-medical-travel-conversation',
    noindex: true,
    category: 'Getting Started',
    categorySlug: 'getting-started',
    type: 'Guide',
    featured: false,
    author: 'MyHealth Haven',
    date: '2026-03-10',
    updatedDate: '2026-03-24',
    title: 'How to Prepare for Your First Medical Travel Conversation',
    summary:
      'A simple checklist for getting organized before your first conversation about medical travel, so you can ask better questions and compare options calmly.',
    seoTitle: 'Your First Medical Travel Conversation',
    seoDescription:
      'What to bring, which questions to ask, and what happens next when you have your first conversation about medical travel. A calm, practical preparation guide.',
    image: '/How To Prepare For.png',
    imageAlt: 'Notes and questions prepared for a first medical travel conversation',
    content: `A first conversation about medical travel works best when you arrive organized rather than certain. The goal is not to decide everything at once. It is to gather the right information so you can compare options calmly and ask better questions as you go.

## What should I bring to a first medical travel conversation?

Having a few basics ready makes the discussion far more productive. Most people find it helpful to gather:

- A short summary of your diagnosis or the procedure you are considering
- Any recent records, imaging, or test results you already have
- A list of your current medications and relevant medical history
- Your main questions and concerns, written down before the call

You do not need a complete file to begin. Even a rough outline helps a navigator point you toward the next useful step.

## What questions are worth asking early?

Early questions tend to be about process rather than price. It is reasonable to ask how care is coordinated, what a realistic timeline looks like, and how records would move between providers. If you are still deciding whether this path fits at all, the guide [Is Medical Travel Right for Me?](/library/getting-started/is-medical-travel-right-for-me) covers the trade-offs in more detail.

## How do I prepare for the conversation emotionally?

It is normal to feel uncertain. A first conversation is meant to be exploratory, not a commitment. Give yourself permission to ask basic questions, to take notes, and to follow up later once you have had time to think things through.

## What usually happens after the first conversation?

Often the next step is simply gathering any missing records and clarifying open questions with your existing care team. Nothing has to be decided immediately. A good process moves at a pace that lets you stay informed and comfortable at each step.`,
    faqs: [
      {
        question: 'Do I need to decide anything during the first conversation?',
        answer:
          'No. A first conversation is meant to help you gather information and understand the process. You can take as much time as you need to consider your options afterward.',
      },
      {
        question: 'What information is most useful to have ready?',
        answer:
          'A short summary of your diagnosis or the procedure you are considering, any recent records or imaging you already have, and a written list of your questions.',
      },
      {
        question: 'Will this replace the relationship with my current doctor?',
        answer:
          'No. Many patients keep their existing care team involved. Preserving continuity of care before and after travel is an important part of planning.',
      },
    ],
    relatedArticles: ['is-medical-travel-right-for-me', 'how-we-vet-hospitals'],
  },
  {
    slug: 'what-accreditation-actually-means-in-mexico',
    category: 'Getting Started',
    categorySlug: 'getting-started',
    type: 'Article',
    featured: false,
    author: 'MyHealth Haven',
    date: '2026-06-13',
    title: 'What Accreditation Actually Means in Mexico',
    summary:
      '"Accredited" can mean several different things in Mexico. Learn what hospital certification, federal regulation, and physician credentials actually mean before considering care in Mexico.',
    seoTitle: 'Hospital Accreditation in Mexico',
    seoDescription:
      '"Accredited" means several different things in Mexico. What hospital certification, federal regulation and physician credentials actually tell you.',
    image: '/What Acreditation Actually.png',
    imageAlt: 'Hospital accreditation and certification standards in Mexico',
    content: `If you have started looking into care in Mexico, there is a good chance one question keeps coming back:

**Is the hospital actually held to a real standard?**

That is a fair question. In fact, it may be one of the most important questions a patient can ask.

When care happens close to home, most people do not think much about accreditation. They assume oversight exists somewhere in the background. But the moment care involves another country, that assumption disappears. The question becomes louder: who is making sure this place meets a real standard?

That is exactly the kind of question you should be asking.

The difficulty is that the answer is not as simple as a single yes or no. One reason patients feel uncertain is that the word "accredited" is often used loosely. It can mean several different things, and those things are not interchangeable.

Understanding the difference is what turns a vague worry into a more informed evaluation.

So let's walk through what actually exists.

## The Federal Regulator

Mexico has a federal health authority called COFEPRIS, the Comisión Federal para la Protección contra Riesgos Sanitarios. In function, COFEPRIS plays a role comparable to what the FDA does in the United States.

It is involved in the approval of medications, the registration of medical devices, and aspects of healthcare facility oversight. When people ask whether Mexico has a healthcare regulatory system, COFEPRIS is a major part of the answer.

It exists, and it represents a baseline layer of regulatory oversight.

## The National Hospital Certification

Separate from federal regulation, Mexico also has a national hospital certification process administered by the Consejo de Salubridad General, often shortened to CSG.

The current evaluation framework is known as the MUEC, or Modelo Único de Evaluación de la Calidad. When a hospital is certified through this process, it means the facility has been evaluated against a national quality standard and has met that standard.

Not every facility participates. Certification is also point-in-time, which means issue dates and expiration dates matter. A responsible review should confirm whether a certificate exists, what body issued it, and whether it is current.

## The International Accreditation

A smaller subset of hospitals in Mexico also hold accreditation from Joint Commission International, or JCI. JCI is the international arm of the same accrediting body widely recognized in the United States.

JCI accreditation represents an additional, internationally benchmarked layer of review. It is not held by most facilities, so its presence or absence tells you something specific: this is a research or teaching facility rather than just a hospital.

## The Credentials of the Treating Physician

Accreditation of a facility is not the same thing as the credentials of the person treating you.

In Mexico, a licensed physician holds a cédula profesional, registered through the country's professional credentialing authority. A specialist will also typically hold certification through the relevant specialty council, often a Consejo Mexicano in that field.

A facility can meet a standard while a patient still needs to confirm that the individual physician has the appropriate credentials, training, and scope of practice for the care being considered.

## Why should this matter to patients?

Notice what happened. One question, "Is it accredited?", became four different questions:

- Is the facility subject to federal oversight?
- Is the hospital nationally certified?
- Does it hold any international accreditation?
- Is the treating physician properly credentialed for the specific care being considered?

That is not a reason for anxiety. It is the opposite. It means there are concrete things to evaluate instead of relying on a feeling, a brochure, or a price.

Here is the part we want to be very honest about: accreditation is an indicator, not a promise.

Regardless of the country, a certificate only tells you that a facility met a defined standard at a defined point in time. It does not guarantee any individual result. No responsible organization should ever suggest otherwise. Healthcare carries uncertainty everywhere in the world.

What accreditation does provide is a more factual basis for evaluating a facility. It helps replace vague reassurance with specific, verifiable information.

This is where MyHealth Haven's role fits.

We do not certify hospitals. We do not practice medicine. We do not diagnose conditions or make clinical decisions. Providers retain full clinical authority.

What we do is help patients understand the landscape and ask better questions:

- Is the facility certified? Which body issued the certification? Is the certificate current?
- Does the treating physician hold the relevant credentials? Is what you were told written down and verifiable?

We believe a patient who understands these distinctions is in a stronger position than one who is simply told not to worry.

That understanding is the difference between feeling uncertain and feeling prepared. This is one of the things that MyHealth Haven helps you navigate.

If you are exploring care in Mexico, you do not need to become an expert in Mexican health regulation. But you do need to know what questions have been asked, the answers have been verified, and where reassurance is supported by documentation.

That is one of the reasons MyHealth Haven exists.

If you want to understand how to evaluate standards at a specific facility, [schedule a Health Navigator consultation](/schedule). We will help you understand what to ask, what to verify, and how to approach the process with more structure and confidence.`,
    faqs: [
      {
        question: 'What is COFEPRIS?',
        answer:
          "COFEPRIS (Comisión Federal para la Protección contra Riesgos Sanitarios) is Mexico's federal health authority. It plays a role comparable to the FDA in the United States, covering medication approval, medical-device registration, and aspects of healthcare facility oversight. It represents a baseline layer of regulatory oversight.",
      },
      {
        question: 'What is CSG certification in Mexico?',
        answer:
          "The Consejo de Salubridad General (CSG) administers Mexico's national hospital certification. Its current framework, the MUEC (Modelo Único de Evaluación de la Calidad), evaluates a facility against a national quality standard. Certification is point-in-time, so it is worth confirming that a certificate exists, which body issued it, and whether it is current.",
      },
      {
        question: 'What is JCI accreditation?',
        answer:
          'Joint Commission International (JCI) is the international arm of the accrediting body widely recognized in the United States. JCI accreditation is an additional, internationally benchmarked layer of review, held by only a smaller subset of hospitals in Mexico, often larger research or teaching facilities.',
      },
      {
        question: 'Does hospital accreditation guarantee a good outcome?',
        answer:
          'No. Accreditation is an indicator, not a promise. A certificate only confirms that a facility met a defined standard at a defined point in time; it does not guarantee any individual result. Healthcare carries uncertainty everywhere in the world.',
      },
      {
        question: "Is a hospital's accreditation the same as the treating physician's credentials?",
        answer:
          "No. A facility can meet a standard while you still need to confirm the individual physician's credentials. In Mexico, a licensed physician holds a cédula profesional, and a specialist typically holds certification through the relevant Consejo Mexicano (specialty council) for the care being considered.",
      },
    ],
    relatedArticles: ['how-we-vet-hospitals', 'is-medical-travel-right-for-me'],
  },
  {
    slug: 'why-the-same-procedure-costs-less-in-mexico',
    category: 'Costs & Planning',
    categorySlug: 'costs-and-planning',
    type: 'Article',
    featured: false,
    author: 'Darren Anderson',
    date: '2026-07-01',
    title: 'Why the Same Procedure Can Cost 50 Percent Less in Mexico',
    summary:
      'A clear look at why the same medical procedure can cost roughly half as much in Mexico, and why that lower price reflects a different cost structure, not lower-quality care.',
    seoTitle: 'Why Procedures Cost 50% Less in Mexico',
    seoDescription:
      'The same procedure can cost about 50% less in Mexico. The gap is a different cost structure, not lower-quality care, and what to verify first.',
    imageAlt: 'Comparing medical procedure costs between the United States and Mexico',
    content: `For many Americans, the first reaction to hearing that a medical procedure may cost 50 percent less in Mexico is suspicion.

That reaction is understandable.

In healthcare, a lower price can feel like a warning sign. People are used to thinking that if something costs less, something must have been removed. Maybe the hospital is less capable. Maybe the physician is less qualified. Maybe the equipment is older. Maybe the lower price means the patient is taking on more risk.

Those are fair concerns. They should not be brushed aside.

But in cross-border healthcare, the price difference is often not explained by one simple factor. It is not usually because one hospital "cares less" or one doctor is "worth less." The difference usually comes from the way the entire healthcare economy is built.

## Why U.S. Healthcare Costs So Much More

The United States has the most expensive healthcare system in the world. OECD data reported that U.S. health spending reached about $14,885 per person in 2024, compared with the OECD average of about $5,967. Mexico, by contrast, spent about $1,588 per person on health in 2024, also measured in purchasing-power terms. Those figures do not tell you whether one specific hospital or physician is right for one specific patient, but they do show the larger cost environment in which care is delivered. ([OECD](https://www.oecd.org/en/publications/health-at-a-glance-2025_15a55280-en/united-states_3517f35e-en.html))

That larger environment matters.

In the United States, the same service can carry layers of cost that are not always visible to the patient. There may be insurance negotiations, hospital system pricing, administrative overhead, coding complexity, billing departments, prior authorization processes, facility fees, payer contracts, collections systems, and compliance costs. Some of those functions are necessary. Some are the result of how fragmented the U.S. payment system has become. Either way, they become part of the final price.

Research comparing U.S. spending with peer countries has repeatedly found that the United States does not simply use dramatically more healthcare than everyone else. A major driver is price. The Peterson-KFF Health System Tracker has summarized that the U.S. spends roughly twice as much per person as comparable countries, driven largely by higher payments to hospitals and physicians. The Commonwealth Fund has also identified administrative costs, prescription drugs, and physician and nurse compensation as contributors to excess U.S. spending compared with other high-income countries. ([Health System Tracker](https://www.healthsystemtracker.org/brief/what-drives-health-spending-in-the-u-s-compared-to-other-countries/))

That helps explain why the same medical service may cost so much more in the United States than it does elsewhere. The price reflects not only the clinical act itself, but also the financial architecture around it.

## How Pricing Works Differently in Mexico

Mexico operates differently, especially in the private-pay sector used by many international patients. Prices may be presented more directly. Hospitals and physicians may not be navigating the same U.S.-style insurance maze. Administrative staffing and billing complexity may be lower. Real estate, labor, and liability-related expenses may also differ. In many cases, a patient is paying for the procedure, hospital stay, surgeon, anesthesia, labs, imaging, and related services in a more bundled or transparent way.

That does not mean every quote is complete. It does not mean every provider is equal. It does not mean every patient is a good candidate for travel. It simply means the lower price is not automatically irrational.

A 50 percent lower cost can be real.

But it must be understood correctly.

One reason U.S. patients are surprised by international pricing is that they rarely see a true cash price at home. In the United States, a hospital's charge, an insurer's negotiated rate, a Medicare benchmark, and a patient's final out-of-pocket responsibility can all be different numbers. RAND's hospital price transparency work has shown significant variation in the prices paid to U.S. hospitals by private health plans, using Medicare prices as a benchmark. That variation is one reason patients and employers often struggle to understand what a service actually costs. ([RAND Corporation](https://www.rand.org/pubs/research_reports/RRA1144-2-v2.html))

When a patient receives a private-pay quote abroad, the number can seem startlingly low by comparison. But sometimes the international number is not "cheap." It is simply less burdened by the U.S. system's pricing structure.

That distinction matters.

## A Lower Price Should Begin Better Questions

A lower price should not be used as a shortcut around due diligence. It should be the beginning of a better set of questions.

- What exactly is included in the quote?
- Who is performing the procedure?
- Where will the procedure take place?
- What are the physician's credentials?
- What hospital standards apply?
- What preoperative testing is required?
- What happens if the patient needs an extra night?
- What happens if complications arise?
- Who coordinates records before and after care?
- What follow-up is needed after the patient returns home?

These questions matter because medical travel is not just a purchase. It is a care pathway.

## Medical Travel Is a Care Pathway, Not a Purchase

At MyHealth Haven, we believe patients deserve a more serious conversation than "you can save money." Savings may be part of the story. For many people, savings are the reason they can consider care at all. But the real issue is whether the patient can move from fear and confusion into a structured process.

That process should include more than finding a doctor.

It should include medical record preparation, provider matching, quote clarification, travel planning, pre-arrival coordination, appointment sequencing, communication support, discharge planning, and post-return follow-up awareness. It should also include an honest discussion of risk. No responsible organization can promise that nothing will go wrong. That is true in Mexico, in the United States, and everywhere else. Medicine always carries uncertainty.

The difference is whether the patient is improvising or has a plan.

Lower cost can open a door. It should not replace judgment.

## Where Patients Should Be Especially Careful

There are also areas where patients should be especially careful. Cosmetic surgery, dental reconstruction, orthopedic procedures, bariatric surgery, fertility care, and complex chronic-care evaluations can all involve very different timelines, risks, and follow-up requirements. The right setting for one patient may be wrong for another. A healthy person seeking a defined elective procedure is not in the same situation as a medically fragile patient with multiple conditions and limited support.

The CDC notes that U.S. medical travelers commonly go to Mexico, Canada, the Caribbean, and parts of South America, and it advises travelers to consult appropriate clinicians before travel, understand risks, and plan for follow-up care. That is the right mindset. Medical travel should be prepared, not impulsive. ([CDC](https://www.cdc.gov/yellow-book/hcp/health-care-abroad/medical-tourism.html))

This is where MyHealth Haven fits.

We do not replace doctors. We do not diagnose conditions. We do not make clinical decisions. Providers retain full clinical authority. Our role is to help patients understand the process, ask better questions, organize the journey, and avoid treating cross-border care as a simple transaction.

## So, Why Can the Same Procedure Cost Less?

So why can the same procedure cost 50 percent less in Mexico?

Because the underlying cost structure is different. Because private-pay pricing can be more direct. Because administrative and facility costs may be lower. Because U.S. healthcare prices carry layers that patients rarely see clearly. Because the number on a bill is not only a measure of medical skill; it is also a reflection of the system around the care.

But the better question is not whether Mexico can be less expensive.

Often, it can.

The better question is whether the patient has the right information, the right provider, the right plan, and the right support before making a decision.

That is the conversation worth having.

To learn more about structured, trust-first support for care in Mexico, [talk to a Health Navigator](/schedule).

Comparing dental work? [Dental implants in Cancún](/dental-implants-cancun) shows what a quote should include, how the two trips work and what happens after you fly home. See all [dental care in Cancún](/dental).`,
    faqs: [
      {
        question: 'Why does the same procedure cost less in Mexico?',
        answer:
          'Mostly because the underlying cost structure is different. Private-pay pricing can be more direct, administrative and facility costs may be lower, and U.S. prices carry layers (insurance negotiations, billing, facility fees, compliance) that patients rarely see. The price reflects the system around the care, not only the medical skill.',
      },
      {
        question: 'Does a lower price mean lower-quality care?',
        answer:
          'Not automatically. A lower price often reflects a less burdened pricing structure rather than reduced quality. It does mean you still need to verify the provider, the facility standards, and exactly what the quote includes before deciding.',
      },
      {
        question: 'How much more does the U.S. spend on healthcare?',
        answer:
          'Per OECD data, U.S. health spending reached about $14,885 per person in 2024, compared with an OECD average of about $5,967 and about $1,588 in Mexico (measured in purchasing-power terms). Research attributes much of the U.S. gap to higher prices rather than more care.',
      },
      {
        question: 'What should I ask before choosing care abroad?',
        answer:
          'Treat a low price as the start of due diligence, not the end. Ask what the quote includes, who performs the procedure and their credentials, what hospital standards apply, what preoperative testing is required, what happens if complications arise or an extra night is needed, and who coordinates records and follow-up before and after care.',
      },
    ],
    relatedArticles: [
      'is-medical-travel-right-for-me',
      'what-accreditation-actually-means-in-mexico',
      'how-we-vet-hospitals',
    ],
  },
  {
    slug: 'insured-but-still-paying-what-coverage-costs',
    category: 'Costs & Planning',
    categorySlug: 'costs-and-planning',
    type: 'Article',
    featured: false,
    author: 'Darren Anderson',
    date: '2026-07-01',
    title: 'Insured but Still Paying? Understanding What Coverage Really Costs',
    summary:
      "Being covered isn't the same as being able to afford care. Here's a clear look at why many insured Americans still face high out-of-pocket costs, and what that means for your options.",
    seoTitle: 'Insured but Still Paying Out of Pocket?',
    seoDescription:
      "Being covered isn't the same as affording care. Why many insured Americans still face high out-of-pocket costs, and what it means for your options.",
    imageAlt: 'Insured patient reviewing a medical bill and out-of-pocket costs',
    content: `If you have ever paid your insurance premium faithfully, walked into an appointment expecting to be covered, and then opened a bill that made your stomach drop, you are not alone, and you did not do anything wrong.

It is one of the most common and least talked-about experiences in American healthcare. You are insured. And you are still paying a lot.

For many people, the quiet assumption underneath this is a sense of personal failure. Maybe I picked the wrong plan. Maybe I should have read the fine print more carefully. Usually, that is not what happened. What happened is that "covered" and "affordable" are not the same thing, and the gap between them is built into how coverage works.

Let us walk through why, calmly and clearly, because understanding this is genuinely useful no matter what you decide to do.

## The Premium Is Only the Beginning

Your monthly premium is what you pay to have insurance at all. It is easy to assume that once it is paid, your costs are mostly handled. In reality, the premium is often just the entry fee. What you pay when you actually use care is shaped by several other pieces, and those pieces are where the surprises usually live.

## The Deductible

A deductible is the amount you pay yourself before your insurance begins to pay a meaningful share. If your plan has a high deductible, you may be responsible for a substantial amount of your care out of pocket before coverage really kicks in. High-deductible plans often come with lower monthly premiums, which is part of why they are appealing and part of why the bills later can feel like a shock.

## Coinsurance and Copays

Even after you meet your deductible, you are often not done paying. Coinsurance means you pay a percentage of the cost, and your insurer pays the rest. A copay is a fixed amount for a visit or service. These continue even when everything is working exactly as designed. Coverage rarely means the cost drops to zero.

## The Out-of-Pocket Maximum

There is a ceiling on what you will pay in a year, called the out-of-pocket maximum. That protection is real and important. It is also worth understanding honestly: for many plans, that ceiling can be high enough that reaching it still represents a serious financial strain for a household.

## In-Network Versus Out-of-Network

Two people can receive the same service and pay very different amounts depending on whether the provider is in their plan's network. Out-of-network care can cost dramatically more, and in some cases may not count toward your deductible or maximum at all. This single detail is behind a large share of surprise bills.

## What Is Not Covered at All

Some services are simply outside what a plan covers. Certain elective procedures, specific treatments, and categories like some dental or specialty care may not be included. In those cases, coverage is not reduced. It is absent, and the full cost falls to the patient.

Put these together, and something becomes clear. Being surprised by a medical bill usually is not a sign that you misunderstood your plan. It is a sign that the system is genuinely complex, with many moving parts that interact in ways few people are ever walked through.

This is where we want to be precise about our role.

MyHealth Haven does not sell you a cheaper version of healthcare, and we are not here to tell you your insurance is bad or to give you financial advice. We are a non-clinical healthcare navigation company. What we do is help people understand the full picture of their real costs and their real options, with transparency and without pressure.

Because here is the deeper point. Once you understand how your actual costs work (premiums, deductibles, coinsurance, networks, and coverage gaps), you are no longer guessing. You can look at any option, including structured cross-border care, and evaluate it on real information rather than assumptions. That understanding is not about finding the lowest price. It is about being able to weigh value, cost, quality, and coordination with clear eyes.

We think people make better healthcare decisions when the math is no longer a mystery. Not rushed decisions. Not fear-driven decisions. Informed ones.

If any of this sounds familiar, if you have ever felt the gap between being covered and being able to afford your care, the most useful first step is simply understanding your own numbers. That is something we are glad to help with. [Make an appointment today](/schedule) with one of our health navigators™.`,
    faqs: [
      {
        question: 'Why am I still paying so much when I have insurance?',
        answer:
          "Your premium only buys the coverage; using care adds costs on top. Deductibles, coinsurance, copays, out-of-network charges, and services that aren't covered at all can each add to what you owe. Being surprised by a bill usually reflects how complex the system is, not a mistake you made.",
      },
      {
        question: 'What is a deductible?',
        answer:
          'A deductible is the amount you pay yourself before your insurance starts paying a meaningful share. High-deductible plans usually have lower monthly premiums, which is why the later bills can feel like a shock.',
      },
      {
        question: "What's the difference between coinsurance and a copay?",
        answer:
          'Coinsurance is a percentage of the cost that you pay while your insurer pays the rest. A copay is a fixed amount for a visit or service. Both can continue even after you meet your deductible, so coverage rarely means your cost drops to zero.',
      },
      {
        question: 'What is an out-of-pocket maximum?',
        answer:
          'It is the ceiling on what you pay in a year. The protection is real, but for many plans that ceiling can be high enough that reaching it is still a serious financial strain for a household.',
      },
      {
        question: 'Why does in-network versus out-of-network matter?',
        answer:
          "Two people can get the same service and pay very different amounts depending on whether the provider is in their plan's network. Out-of-network care can cost dramatically more and may not count toward your deductible or maximum at all, which is behind a large share of surprise bills.",
      },
    ],
    relatedArticles: [
      'why-the-same-procedure-costs-less-in-mexico',
      'is-medical-travel-right-for-me',
      'what-accreditation-actually-means-in-mexico',
    ],
  },
  {
    slug: 'preventive-screening-cost-us-vs-mexico',
    category: 'Costs & Planning',
    categorySlug: 'costs-and-planning',
    type: 'Article',
    featured: false,
    author: 'Darren Anderson',
    date: '2026-07-01',
    title: 'Comparing the Price of Preventive Screening: Two Systems, Two Pricing Models',
    summary:
      "In the U.S., a preventive screening's price is assembled from separate charges, network rules, and billing codes, then revealed at the end. Mexico's direct-pay model quotes one package price up front. Here's how to compare the two honestly.",
    seoTitle: 'Preventive Screening: U.S. vs. Mexico Cost',
    seoDescription:
      "A U.S. screening price is assembled from separate charges and billing codes; Mexico quotes one package up front. Here's how to compare the two.",
    imageAlt: 'Comparing preventive screening pricing in the U.S. and Mexico',
    content: `Ask a simple question ("what will this preventive screening cost me?") and you will discover something strange about American healthcare. The question is remarkably hard to answer in advance.

Not because anyone is hiding it. Because in the U.S. system, the price of a preventive package usually does not exist as a single number until after the service is delivered.

That is worth sitting with, because it explains a great deal.

## How a Preventive Package Is Priced in the U.S.

When you get a set of preventive studies (bloodwork, imaging, a physical assessment), you are rarely buying one thing. You are generating several separate charges that only combine into a final number later.

There is often a facility charge for the location where the service happens. There is a professional fee for the physician's interpretation. There are laboratory charges for the panels themselves, sometimes billed by a separate entity entirely. Each of these can be negotiated differently with your insurer, and each can land in a different place on your bill.

Then network rules apply. The same study performed by an in-network or out-of-network provider can produce meaningfully different amounts owed, even when the study itself is identical.

And then there is a detail almost no one is told about in advance: how the study is coded.

## Preventive Versus Diagnostic: The Same Test, Two Categories

Under U.S. rules, many preventive screenings are covered without cost-sharing when performed in-network. That protection is real and valuable.

But the moment a study is performed to investigate something (a symptom, a prior finding, a follow-up), it may be billed as diagnostic rather than preventive. The test can be physically identical. The equipment, the technician, the time, the interpretation: unchanged. What changed is the billing category, and with it, what you owe. In a high-deductible plan, that shift can move a cost from zero to a significant amount you pay yourself.

Most people discover this after the fact. It is one of the most common sources of surprise on a preventive bill, and it is not a mistake anyone made. It is how the pricing system is built.

Put these together and the picture is clear: in the U.S., the price of a preventive package is assembled from multiple charges, network rules, and billing categories, and typically revealed at the end.

## How a Comparable Package Is Priced in Mexico

Mexico's private healthcare model is built around a different financial structure: direct pay.

In a direct-pay system, there is typically no insurer negotiating a rate on your behalf, no network determining a different price for the same study, and no billing category deciding after the fact what portion is yours. A defined package is priced as a package.

This is why a defined preventive package in Mexico can often be quoted as a single price before you travel, itemized by what is included, with known exclusions identified before care. The administrative layers that shape a U.S. price (negotiation, network adjudication, coding, coordination of benefits) are largely not part of the transaction.

We want to be precise about what this does and does not mean.

It does not mean the final cost can never change. A direct-pay quote reflects a defined scope; if the scope changes, additional testing is required, a provider identifies a new issue, exclusions apply, or your circumstances change, the final number can move. A defined package quoted in advance is more transparent, but not a guarantee that nothing will change.

And it does not mean the two options are the same, or that one is better or worse. This comparison addresses pricing structure only. The quality, suitability, and standards of each provider and service must be evaluated separately: provider by provider, study by study.

It means the two systems assemble a price differently. In one, price emerges from a complex chain of intermediaries. In the other, price is set directly between the provider and the patient. Those are different financial architectures, and they produce different numbers for structural reasons. Whether the services themselves are comparable, and how their quality and suitability compare, are separate questions that must be evaluated on their own.

## What an Honest Comparison Actually Requires

If you want to compare the two, comparing headline numbers is not enough. An honest comparison begins by matching the included studies, services, interpretation, follow-up, and exclusions item by item, and then asking:

- What exactly is included in each package: which studies, which panels, which imaging protocols, which contrast use, and which reporting and interpretation? Are the two lists actually comparable once matched item by item?
- What is your true out-of-pocket cost in the U.S., after your deductible status, your coinsurance, and whether the study will be coded as preventive or diagnostic?
- What is the complete cost of the Mexico option (the package, the travel, the stay, the coordination, and any known exclusions) as one total?
- What does each option include beyond the studies themselves: results delivery, follow-up, and continuity?

Only when both options are itemized and matched the same way are you comparing like for like. Most people never get to that point, because assembling those numbers is genuinely difficult.

That is where we come in, and we want to be exact about our role.

MyHealth Haven is a non-clinical healthcare navigation company. We do not tell you which screenings you need. That is a conversation with a licensed provider, and it stays there. We do not sell you a cheaper version of healthcare, and we do not judge the quality of any provider for you. What we do is help you match what each package includes and see the complete, itemized cost of each option, so a decision that has been fogged by uncertainty becomes one you can actually make.

Preventive care is often where people begin, precisely because the stakes are lower and the value of clarity is high. If you have delayed a screening simply because you could not find out what it would cost, that is a solvable problem.

You should be able to know the number before you decide. That is not too much to ask.

If you want to see a complete, itemized preventive option, [schedule a Health Navigator consultation](/schedule).`,
    faqs: [
      {
        question: 'Why is a preventive screening so hard to price in the U.S.?',
        answer:
          "Because the price is assembled from separate pieces rather than set as one number. A facility charge, a professional fee, and lab charges (sometimes billed by different entities) each get negotiated with your insurer, network rules change what you owe, and how the study is coded affects the total, so the final number often isn't clear until after the service.",
      },
      {
        question:
          "What's the difference between a preventive and a diagnostic screening on a bill?",
        answer:
          'Many preventive screenings are covered without cost-sharing when done in-network. But if the same test is performed to investigate a symptom, a prior finding, or a follow-up, it may be billed as diagnostic instead. The test is identical, but the billing category changes what you owe, which in a high-deductible plan can shift a cost from zero to a significant amount.',
      },
      {
        question: 'How is a preventive package priced in Mexico?',
        answer:
          "Mexico's private model is typically direct pay: a defined package is quoted as a single price before you travel, itemized by what is included, with known exclusions identified up front. There is usually no insurer negotiation, no network adjudication, and no billing category decided after the fact.",
      },
      {
        question: 'Does a direct-pay quote mean the cost can never change?',
        answer:
          'No. A direct-pay quote reflects a defined scope. If the scope changes, additional testing is needed, a provider identifies a new issue, or exclusions apply, the final number can move. A package quoted in advance is more transparent, but not a guarantee that nothing will change.',
      },
      {
        question: 'How do I compare U.S. and Mexico screening costs fairly?',
        answer:
          'Match the included studies, panels, imaging, interpretation, follow-up, and exclusions item by item. Then work out your true U.S. out-of-pocket cost (deductible status, coinsurance, and whether it will be coded preventive or diagnostic) and the complete Mexico total (package, travel, stay, coordination, and any exclusions) so you are comparing like for like.',
      },
    ],
    relatedArticles: [
      'why-the-same-procedure-costs-less-in-mexico',
      'insured-but-still-paying-what-coverage-costs',
      'is-medical-travel-right-for-me',
    ],
  },
  {
    slug: 'why-private-healthcare-in-mexico-can-cost-less',
    category: 'Costs & Planning',
    categorySlug: 'costs-and-planning',
    type: 'Article',
    featured: false,
    author: 'MyHealth Haven',
    date: '2026-07-01',
    title: 'Why Private Healthcare in Mexico Can Cost Less',
    summary:
      'A quoted price, what a provider receives, and what a clinician earns are three different things. Understanding what sits between your payment and your care helps you read a price more intelligently.',
    seoTitle: 'Why Private Care in Mexico Costs Less',
    seoDescription:
      'Patient price, provider revenue and clinician pay are three different things. What sits between your payment and your care, and why Mexico costs less.',
    imageAlt: 'Understanding what sits between a healthcare payment and the care delivered',
    content: `When Americans first compare private healthcare prices in Mexico, the difference can be difficult to interpret. A lower quoted price is sometimes treated as proof of lower quality or evidence that clinicians must be poorly paid. Neither conclusion follows from price alone.

A healthcare price is the result of a particular market and payment structure. Understanding that structure does not tell you where to receive care, but it does help you read a price more intelligently.

## Three Things a Price Does Not Tell You

The first distinction is that three concepts are often collapsed into one: the price a patient pays, the revenue a provider organization receives, and the compensation a clinician earns. They are related, but they are not interchangeable. A quoted price does not show how revenue is allocated inside a hospital or practice, and it cannot establish what an individual clinician takes home.

## What Sits Inside a U.S. Insured Encounter

Consider a typical insured encounter in the United States. The amount paid may reflect a negotiated rate, network rules, coding, claim submission, review, possible resubmission, and administrative work on both the provider and payer sides. Those activities are real, necessary work within that system, and a portion of healthcare spending supports them.

None of that is evidence of a bad doctor, hospital, or insurer. It is the operating structure of a layered, insurance-mediated system. Administrative complexity is one recognized contributor to U.S. healthcare spending, alongside the prices of services and goods and other market factors. It should not be presented as the entire explanation.

## How Mexico's Private Market Can Differ

Mexico's private healthcare market can operate differently. Patients may pay providers more directly, with fewer insurance-related steps in the payment path. Facilities also operate within different labor, real-estate, regulatory, supply, and market conditions. Together, more direct payment and different operating economics can contribute to lower patient prices. The exact structure still varies by provider and service.

That distinction changes the useful question. Instead of asking how a clinician can earn well when a patient pays less, ask which costs and administrative steps are built into the quoted price, what the provider receives, and what remains unknown. Clinician compensation is an internal matter that cannot be inferred from the patient-facing price.

## Price and Quality Are Separate Questions

Price and quality are separate questions. A price alone neither proves nor disproves the quality of a provider, the appropriateness of a treatment, or whether that provider is suitable for a particular patient. Those questions require their own evaluation.

Once the separate roles of patient price, provider revenue, and clinician compensation are clear, several things become easier to evaluate.

A lower price may reflect more direct payment, different operating economics, a different scope of services, or some combination of factors. The price is a reason to ask questions, not a substitute for the answers.

A higher price also does not establish better care. It may include greater administrative complexity, different input costs, different market prices, or a different bundle of services. The amount alone cannot isolate which factor is responsible.

## The Better Question: What Is This Price Paying For?

And the question worth asking is no longer just "how much does this cost?" The more useful question is "what is included in this price, and what is it paying for?" A price that is set close to the point of care and a price that has traveled through many layers can look similar on the surface and mean very different things underneath.

These questions can be difficult to organize across a border, within an unfamiliar system, and sometimes in a second language. MyHealth Haven is a cross-border healthcare navigation company. We are not a clinic or medical provider; we do not diagnose, set clinical prices, or make treatment decisions. We help patients understand how care and cost are structured, coordinate communication, and organize the process with greater structure, transparency, and confidence. Providers retain full clinical authority. Patients retain full authority over their choices.

You do not need to make a decision today to benefit from understanding the distinction. The next time you review a healthcare price, ask what is included, which services are excluded, how payment is structured, and which questions about quality and suitability still require separate answers.

Those questions are worth carrying with you. If you are comparing an actual care option and want help organizing them, [speak with a Health Navigator](/schedule).

The same questions apply to dental work. [Dental implants in Cancún](/dental-implants-cancun) walks through what a quote should include and what happens after you fly home, and [dental care in Cancún](/dental) covers All-on-4, crowns and veneers.`,
    faqs: [
      {
        question: 'Does a lower price mean lower-quality care?',
        answer:
          'No. Price and quality are separate questions. A price alone neither proves nor disproves the quality of a provider, the appropriateness of a treatment, or whether that provider is suitable for a particular patient. Those questions require their own evaluation.',
      },
      {
        question: 'Does a lower patient price mean the clinician is poorly paid?',
        answer:
          'That cannot be inferred from a price. The price a patient pays, the revenue a provider organization receives, and the compensation a clinician earns are three related but different things. A quoted price does not show how revenue is allocated inside a hospital or practice.',
      },
      {
        question: 'Why can private healthcare in Mexico cost less?',
        answer:
          'Patients may pay providers more directly, with fewer insurance-related steps in the payment path, and facilities operate within different labor, real-estate, regulatory, supply, and market conditions. Together, more direct payment and different operating economics can contribute to lower patient prices, though the exact structure varies by provider and service.',
      },
      {
        question: 'Does a higher price mean better care?',
        answer:
          'Not necessarily. A higher price may reflect greater administrative complexity, different input costs, different market prices, or a different bundle of services. The amount alone cannot isolate which factor is responsible.',
      },
      {
        question: 'What should I ask when reviewing a healthcare price?',
        answer:
          'Ask what is included, which services are excluded, how payment is structured, and which questions about quality and suitability still require separate answers. The more useful question is not just "how much does this cost?" but "what is included in this price, and what is it paying for?"',
      },
    ],
    relatedArticles: [
      'why-the-same-procedure-costs-less-in-mexico',
      'preventive-screening-cost-us-vs-mexico',
      'insured-but-still-paying-what-coverage-costs',
    ],
  },
];

// ─── Category landing pages ──────────────────────────────────────────────
// Display copy for category hub pages (e.g. /library/getting-started).
// Keyed by categorySlug. Currently only "Getting Started" is wired to a route.
export const LIBRARY_CATEGORY_DETAILS = {
  'getting-started': {
    slug: 'getting-started',
    name: 'Getting Started',
    description:
      'Foundational guides that explain how medical travel works and how to evaluate whether it fits your situation.',
    intro:
      'Start here to understand your options, the questions worth asking, and how to prepare before you commit to anything.',
    ctaTitle: 'Have questions about getting started?',
  },
  'costs-and-planning': {
    slug: 'costs-and-planning',
    name: 'Costs & Planning',
    description:
      'Transparent explanations of how healthcare prices are built, what a quote actually includes, and how to compare options honestly.',
    intro:
      'Understand how prices are assembled on both sides of the border, what your real out-of-pocket cost is, and which questions to ask before you compare numbers.',
    ctaTitle: 'Want help comparing your real costs?',
  },
};

// ─── Article helpers ─────────────────────────────────────────────────────
// Rough reading-time estimate (~200 words/min). Pure, no dependencies.
const estimateReadTime = (content = '') => {
  const words = String(content).trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
};

// Fills every field with a sensible default/alias so authors only specify what
// differs. Missing optional dates/images resolve to `undefined` (never null) so
// the SEO schema builders fall back to their own defaults.
export const normalizeArticle = (raw) => {
  if (!raw) return null;
  const summary = raw.summary ?? '';
  const excerpt = raw.excerpt ?? summary;
  const content = raw.content ?? '';
  return {
    slug: raw.slug,
    title: raw.title,
    summary,
    excerpt,
    content,
    category: raw.category ?? 'Getting Started',
    categorySlug: raw.categorySlug ?? 'getting-started',
    type: raw.type ?? 'Guide',
    readTime: raw.readTime ?? estimateReadTime(content),
    author: raw.author ?? undefined,
    date: raw.date ?? undefined,
    updatedDate: raw.updatedDate ?? undefined,
    featured: raw.featured ?? false,
    image: raw.image ?? undefined,
    imageAlt: raw.imageAlt ?? undefined,
    heroImage: raw.heroImage ?? raw.image ?? undefined,
    heroImageAlt: raw.heroImageAlt ?? raw.imageAlt ?? undefined,
    seoTitle: raw.seoTitle ?? raw.title,
    seoDescription: raw.seoDescription ?? excerpt ?? summary,
    noindex: raw.noindex === true,
    faqs: raw.faqs ?? [],
    relatedArticles: raw.relatedArticles ?? [],
  };
};

// Single source of truth for an article's URL. Used by cards, the article
// page, the hero CTA, the sitemap, canonicals, and schema.
export const getLibraryArticlePath = (article) =>
  `/library/${article.categorySlug || 'getting-started'}/${article.slug}`;

export const getNormalizedArticles = () => LIBRARY_ARTICLES.map(normalizeArticle);

export const getArticlesByCategory = (categorySlug) =>
  LIBRARY_ARTICLES.map(normalizeArticle).filter((article) => article.categorySlug === categorySlug);

export const getLibraryArticleBySlug = (slug) => {
  const found = LIBRARY_ARTICLES.find((article) => article.slug === slug);
  return found ? normalizeArticle(found) : null;
};
