'use client';

import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { cls } from '@/components/paper/paperStyles';

/* the hub, and one page per restoration, in the order of COPY.items */
const DENTAL_HREF = '/dental';
const ITEM_HREFS = [
  '/dental-implants-cancun',
  '/all-on-4-cancun',
  '/dental-crowns-cancun',
  '/veneers-cancun',
];

/*
 * Plain descriptions of the four restorations, no prices, no clinic claims: what
 * each treatment is, in the catalog's own words where it has them
 * (data/procedures.js).
 */
const COPY = {
  en: {
    title: 'Dental care',
    emphasis: 'in Cancún',
    lead: 'Implants, All-on-4, crowns and veneers, planned with a bilingual Health Navigator who coordinates your trip and stays in touch while you recover at home.',
    listLabel: 'Dental restoration',
    items: [
      { name: 'Dental implants', body: 'A post in the jawbone that holds a replacement tooth.' },
      { name: 'All-on-4', body: 'A fixed full arch of teeth held on four implants.' },
      { name: 'Crowns', body: 'A cap that covers and protects a damaged tooth.' },
      { name: 'Veneers', body: 'Thin shells bonded to the front of your teeth.' },
    ],
    primary: 'See dental care',
    secondary: 'Get a free dental estimate',
  },
  es: {
    title: 'Atención dental',
    emphasis: 'en Cancún',
    lead: 'Implantes, All-on-4, coronas y carillas, planeados con un Health Navigator bilingüe que coordina su viaje y sigue en contacto durante su recuperación en casa.',
    listLabel: 'Restauración dental',
    items: [
      {
        name: 'Implantes dentales',
        body: 'Un poste en el hueso maxilar que sostiene un diente de reemplazo.',
      },
      { name: 'All-on-4', body: 'Una arcada completa y fija sobre cuatro implantes.' },
      { name: 'Coronas', body: 'Una funda que cubre y protege un diente dañado.' },
      { name: 'Carillas', body: 'Láminas delgadas adheridas al frente de sus dientes.' },
    ],
    primary: 'Ver atención dental',
    secondary: 'Pida su presupuesto dental gratis',
  },
};

/*
 * The home page's dental block: the words and the two calls on the left, the four
 * restorations on a note card on the right (on phones, after the words). Cream
 * sheet, between the patient notes (kraft) and Why Mexico (navy).
 */
export default function DentalSection() {
  const { language } = useLanguage();
  const c = COPY[language === 'es' ? 'es' : 'en'];

  return (
    <section aria-labelledby='hp-dental-title' className={`hp-sheet hp-cream ${cls.pad}`}>
      <div
        className={`${cls.wrap} grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20`}
      >
        <div data-reveal='rise'>
          <h2 id='hp-dental-title' className={cls.h2}>
            {c.title} <span className='hp-felt-text'>{c.emphasis}</span>
          </h2>
          <p className={cls.lead}>{c.lead}</p>
          <div className='mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap'>
            <Link href={DENTAL_HREF} className={`${cls.btnPrimary} lg:px-5 lg:text-[1rem]`}>
              {c.primary}
              <ArrowRight aria-hidden='true' className='size-5' />
            </Link>
            <Link href='/estimate' className={`${cls.btnOutline} lg:px-5 lg:text-[1rem]`}>
              <Mail aria-hidden='true' className='size-5' />
              {c.secondary}
            </Link>
          </div>
        </div>

        <div data-reveal='lay' className='hp-note-pin' style={{ '--r': '-1.2deg' }}>
          <div className='hp-note rounded-[8px] px-6 py-5 sm:px-8 sm:py-7'>
            <p className={`${cls.label} m-0`}>{c.listLabel}</p>
            <div
              role='list'
              aria-label={c.listLabel}
              className='m-0 mt-2 flex list-none flex-col p-0'
            >
              {c.items.map((item, i) => (
                <div
                  role='listitem'
                  key={item.name}
                  className={`flex gap-3.5 py-4 ${i > 0 ? 'border-0 border-t border-dashed border-[rgba(27,69,96,0.22)]' : ''}`}
                >
                  <span aria-hidden='true' className='hp-tile hp-tile-teal' />
                  <div>
                    <p className='m-0 font-[family-name:var(--font-hh-display)] text-[1.25rem] leading-[1.25] text-[#1b4560]'>
                      <Link
                        href={ITEM_HREFS[i]}
                        className='text-inherit underline decoration-[rgba(27,69,96,0.3)] underline-offset-4 hover:decoration-[#1b4560]'
                      >
                        {item.name}
                      </Link>
                    </p>
                    <p className={`${cls.body} mt-1`}>{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
