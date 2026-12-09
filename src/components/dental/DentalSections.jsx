'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Clock,
  ExternalLink,
  Hourglass,
  House,
  MapPin,
  Plane,
  X,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import LinkNav from '@/components/home/LinkNav';
import Sheet from '@/components/paper/Sheet';
import SectionHead from '@/components/paper/SectionHead';
import TileList from '@/components/paper/TileList';
import { cls } from '@/components/paper/paperStyles';
import { CDC_SOURCE, DENTAL_STEPS, REVIEWER } from '@/data/dentalPages';
import { withConfirm } from './Confirm';
import { QuoteLink } from './StickyQuoteButton';

const navyH2 = `${cls.h2} text-[#f4eee5]`;

/* the words under the hero title: the main button and who reviewed the page */
/* the dental pages are English only for now; a Spanish reader is told so,
 * in Spanish, instead of meeting Spanish labels around English copy */
export function EnglishOnlyNote() {
  const { language } = useLanguage();
  if (language !== 'es') return null;
  return (
    <p lang='es' className={`hh-es-note ${cls.body} mb-0 mt-6 max-w-[34rem]`}>
      Esta página todavía está solo en inglés. Tu Health Navigator es bilingüe: pide tu cotización y
      te atiende en español.
    </p>
  );
}

export function HeroActions({ cta }) {
  return (
    <>
      <EnglishOnlyNote />
      <QuoteLink target='quote' className={`${cls.btnPrimary} mt-7`}>
        {cta}
      </QuoteLink>
      <p className='mb-0 mt-5 text-[0.9375rem] leading-[1.6] text-[#3f5868]'>
        Medically reviewed by {withConfirm(REVIEWER.name)}, {withConfirm(REVIEWER.date)}
      </p>
    </>
  );
}

const STATUS = {
  true: { box: 'hh-box hh-box-yes', icon: <Check aria-hidden='true' />, label: 'Included' },
  false: { box: 'hh-box hh-box-no', icon: <X aria-hidden='true' />, label: 'Not included' },
  null: { box: 'hh-box', icon: <span aria-hidden='true'>?</span>, label: null },
};

/* 3. what's included, and what isn't: each line marked yes, no, or not confirmed */
export function IncludedSection({ items, excluded }) {
  return (
    <Sheet tone='kraft' id='included' labelledBy='included-title'>
      <div className='grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16'>
        <SectionHead
          id='included-title'
          title='What’s included'
          emphasis='and what isn’t'
          lead='Your written quote should mark every line below as included or not, so you can compare it line by line with a quote from home.'
        />
        <div data-reveal='rise' className='hp-note rounded-[14px] px-5 py-3 sm:px-8 sm:py-4'>
          <div role='list'>
            {items.map((entry) => {
              const status = STATUS[String(entry.included)];
              return (
                <div role='listitem' key={entry.name} className='hh-check'>
                  <span className={status.box}>{status.icon}</span>
                  <div>
                    <p className='m-0 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-semibold leading-[1.45] text-[#1b4560]'>
                      {entry.name}
                      {status.label ? (
                        <span className='text-[0.875rem] font-medium text-[#3f5868]'>
                          {status.label}
                        </span>
                      ) : (
                        <span className='text-[0.875rem] font-medium'>
                          {withConfirm('[TO CONFIRM: included or not]')}
                        </span>
                      )}
                    </p>
                    <p className={`${cls.body} mt-1`}>{withConfirm(entry.detail)}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className='border-0 border-t-2 border-solid border-[rgba(27,69,96,0.2)] pb-3 pt-5'>
            <h3 className={cls.label}>Not included</h3>
            <div role='list' className='mt-2'>
              {excluded.map((line) => (
                <div role='listitem' key={line} className={`${cls.body} py-1`}>
                  {withConfirm(line)}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Sheet>
  );
}

const pinIcon = (place) => {
  if (place === 'Home') return <House aria-hidden='true' />;
  if (place === 'Cancún') return <Plane aria-hidden='true' />;
  return <Hourglass aria-hidden='true' />;
};

/* 4. the signature piece: the trips as luggage tags along a felt flight path */
export function TripsSection({ trips, kind }) {
  const implant = kind === 'implant';
  return (
    <Sheet tone='cream' id='trips' labelledBy='trips-title'>
      <SectionHead
        id='trips-title'
        title={implant ? 'Two trips,' : 'Your visits,'}
        emphasis={implant ? 'one plan' : 'step by step'}
        lead={trips.lead}
      />
      <div role='list' data-reveal='route' className='hh-route mt-12 lg:mt-14'>
        {trips.stops.map((stop, i) => (
          <div role='listitem' key={stop.label} className='hh-stop'>
            <span
              aria-hidden='true'
              className={`hh-pin ${stop.place === 'Home' ? 'hh-pin-home' : ''}`}
            >
              {pinIcon(stop.place)}
            </span>
            <div className='hh-tag' data-reveal='lay' style={{ '--i': i }}>
              <p className='m-0 pr-8 text-[0.9375rem] font-semibold text-[#00695c]'>
                {stop.label}
                <span aria-hidden='true'> · </span>
                <span className='sr-only'>, </span>
                {withConfirm(stop.place)}
              </p>
              <h3 className={`${cls.h3} mt-1.5`}>{stop.title}</h3>
              <p className={`${cls.body} mt-2`}>{withConfirm(stop.body)}</p>
              <p
                className={`${cls.body} hh-tag-time flex items-start gap-2 font-medium text-[#1b4560]`}
              >
                <Clock aria-hidden='true' className='mt-[3px] size-4 shrink-0' />
                <span>{withConfirm(stop.time)}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
      <p className={`${cls.body} mt-10 max-w-[44rem] sm:text-[1.0625rem]`}>
        {withConfirm(trips.note)}
      </p>
    </Sheet>
  );
}

/* 5. materials: brands and materials, in writing */
export function MaterialsSection({ materials }) {
  return (
    <Sheet tone='kraft' id='materials' labelledBy='materials-title'>
      <div className='grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16'>
        <SectionHead
          id='materials-title'
          title='The materials,'
          emphasis='in writing'
          lead='Ask for the brand names and materials in your quote. A dentist at home needs them for any repair.'
        />
        <div data-reveal='rise' className='hp-note rounded-[14px] px-5 py-2 sm:px-8'>
          <dl className='m-0'>
            {materials.map((row) => (
              <div key={row.name} className='hh-spec'>
                <dt className={cls.label}>{row.name}</dt>
                <dd className={`${cls.body} m-0`}>{withConfirm(row.value)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Sheet>
  );
}

/* 6. the promise of the title: what happens after you fly home */
export function AftercareSection({ kind }) {
  const implant = kind === 'implant';
  const items = [
    {
      title: 'The warranty',
      body: withConfirm('[TO CONFIRM: what it covers, for how long, and who honors it]'),
    },
    {
      title: implant ? 'If an implant fails' : 'If something fails',
      body: withConfirm(
        'Call your Health Navigator first. [TO CONFIRM: who pays for the return trip, the repair and the hotel]'
      ),
    },
    {
      title: 'Your dentist in Dallas',
      body: withConfirm('[TO CONFIRM: how the Health Navigator works with your Dallas dentist]'),
    },
    {
      title: 'The records you take home',
      body: withConfirm(
        implant
          ? 'Implant brand, lot numbers and X-rays. [TO CONFIRM: what you receive, in English, and in what format]'
          : 'Materials, the lab and X-rays. [TO CONFIRM: what you receive, in English, and in what format]'
      ),
    },
  ];
  return (
    <section
      id='aftercare'
      aria-labelledby='aftercare-title'
      className={`hp-sheet hp-navy ${cls.pad}`}
    >
      <div className={cls.wrap}>
        <div data-reveal='rise' className='max-w-[46rem]'>
          <h2 id='aftercare-title' className={navyH2}>
            After you <span className='hp-felt-text'>fly home</span>
          </h2>
          <p className='mb-0 mt-4 max-w-[40rem] text-[1.0625rem] leading-[1.6] text-[#d3dde2] sm:text-[1.1875rem]'>
            What happens if something goes wrong once you’re back in Dallas, and who you call.
          </p>
        </div>
        <TileList items={items} columns={2} onDark className='mt-10 lg:mt-12' />
      </div>
    </section>
  );
}

/* 7. who treats you: the clinic, real photos and each dentist's licence */
export function WhoSection({ who, vettingPath }) {
  return (
    <Sheet tone='cream' id='who' labelledBy='who-title'>
      <SectionHead
        id='who-title'
        title='Who'
        emphasis='treats you'
        lead='The clinic and every dentist on your case, with a licence number you can check yourself.'
      />
      <div className='mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14'>
        <div data-reveal='rise'>
          <h3 className={cls.h3}>{withConfirm(who.clinic.name)}</h3>
          <p className={`${cls.body} mt-2 flex items-start gap-2`}>
            <MapPin aria-hidden='true' className='mt-[3px] size-4 shrink-0 text-[#00796b]' />
            <span>{withConfirm(who.clinic.address)}</span>
          </p>
          <div className='mt-6 grid grid-cols-2 gap-4'>
            {who.clinic.photos.map((label, i) => (
              <div key={i} className={`hh-photo-slot ${cls.body} text-[0.875rem]`}>
                {withConfirm(label)}
              </div>
            ))}
          </div>
        </div>
        <div data-reveal='rise'>
          <table className='hh-register'>
            <caption className='sr-only'>Dentists who treat MyHealth Haven dental patients</caption>
            <thead>
              <tr>
                <th scope='col'>Dentist</th>
                <th scope='col'>Specialty</th>
                <th scope='col'>Cédula profesional</th>
                <th scope='col'>Years in practice</th>
              </tr>
            </thead>
            <tbody>
              {who.dentists.map((dentist, i) => (
                <tr key={i}>
                  <td data-label='Dentist'>{withConfirm(dentist.name)}</td>
                  <td data-label='Specialty'>{withConfirm(dentist.specialty)}</td>
                  <td data-label='Cédula profesional'>{withConfirm(dentist.cedula)}</td>
                  <td data-label='Years in practice'>{withConfirm(dentist.years)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={`${cls.body} mt-6`}>{withConfirm(who.howToCheck)}</p>
          <Link href={vettingPath} className={`${cls.more} mt-3`}>
            Our vetting standards
            <ArrowRight aria-hidden='true' className='size-4' />
          </Link>
        </div>
      </div>
    </Sheet>
  );
}

/* 8. is it safe? risks, how the process lowers them, and the CDC's advice */
export function SafetySection({ safety }) {
  const withLink = (entry) => ({
    title: entry.title,
    body: (
      <>
        {withConfirm(entry.body)}
        {entry.link ? (
          <>
            {' '}
            <Link
              href={entry.link.href}
              className='font-semibold text-[#00695c] underline underline-offset-2'
            >
              {entry.link.label}
            </Link>
          </>
        ) : null}
      </>
    ),
  });
  return (
    <Sheet tone='kraft' id='safety' labelledBy='safety-title'>
      <SectionHead
        id='safety-title'
        title='Is it safe?'
        emphasis='The honest version'
        lead='Dental work abroad carries real risks. Here is what can go wrong, and how we lower the odds.'
      >
        <p className='hh-stamp mb-0'>
          Draft for approval {withConfirm('[TO CONFIRM: approved by]')}
        </p>
      </SectionHead>
      <div className='mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16'>
        <div>
          <h3 className={cls.h3}>What can go wrong</h3>
          <TileList items={safety.risks.map(withLink)} tone='grey' className='mt-6' />
        </div>
        <div>
          <h3 className={cls.h3}>How we lower the risk</h3>
          <TileList items={safety.ours.map(withLink)} className='mt-6' />
        </div>
      </div>
      <div
        data-reveal='rise'
        className='hp-note mt-12 max-w-[52rem] rounded-[14px] px-5 py-6 sm:px-8'
      >
        <h3 className={cls.label}>Before you go, the CDC advises you to:</h3>
        <div role='list' className='mt-3 grid gap-2'>
          {safety.advice.map((line) => (
            <div role='listitem' key={line} className={`${cls.body} flex gap-3`}>
              <Check aria-hidden='true' className='mt-[4px] size-4 shrink-0 text-[#00796b]' />
              <span>{line}</span>
            </div>
          ))}
        </div>
        <p className='mb-0 mt-5 text-[0.875rem] leading-[1.55] text-[#3f5868]'>
          Source:{' '}
          <a
            href={CDC_SOURCE.href}
            target='_blank'
            rel='noopener noreferrer'
            className='font-medium text-[#00695c] underline underline-offset-2'
          >
            {CDC_SOURCE.label}
            <ExternalLink aria-hidden='true' className='ml-1 inline size-3.5 align-[-2px]' />
            <span className='sr-only'> (opens in a new tab)</span>
          </a>
          , {CDC_SOURCE.dated}.
        </p>
      </div>
    </Sheet>
  );
}

/* 9. patient stories: only with written consent */
export function StoriesSection({ stories }) {
  return (
    <Sheet tone='cream' id='stories' labelledBy='stories-title'>
      <SectionHead id='stories-title' title='Patient' emphasis='stories' lead={stories.lead} />
      <div className='mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2'>
        {stories.slots.map((label, i) => (
          <div key={i} className={`hh-photo-slot hh-story ${cls.body}`}>
            {withConfirm(label)}
          </div>
        ))}
      </div>
    </Sheet>
  );
}

/* 10. how MyHealth Haven works, in three dental steps */
export function HowSection() {
  const steps = DENTAL_STEPS;
  return (
    <Sheet tone='kraft' id='how' labelledBy='how-title'>
      <SectionHead
        id='how-title'
        title='How MyHealth Haven'
        emphasis='works'
        lead='From your first question to your recovery at home.'
      />
      <div role='list' className='mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10'>
        {steps.map((step, i) => (
          <div
            role='listitem'
            key={i}
            data-reveal='rise'
            style={{ '--i': i }}
            className='grid grid-cols-[2.25rem_minmax(0,1fr)] items-baseline gap-x-3'
          >
            <span className='hp-step-num font-[family-name:var(--font-hh-display)] text-[1.75rem] leading-none [font-variant-numeric:lining-nums]'>
              <span className='sr-only'>Step </span>
              {i + 1}
            </span>
            <div>
              <h3 className={cls.h3}>
                <LinkNav text={step.title} />
              </h3>
              <p className={`${cls.body} mt-2.5`}>{step.body}</p>
            </div>
          </div>
        ))}
      </div>
    </Sheet>
  );
}

/* 11. the FAQ answers, with their [TO CONFIRM] tags and links */
export const faqItems = (faqs) =>
  faqs.map((faq) => ({
    question: faq.question,
    answer: (
      <>
        {withConfirm(faq.answer)}
        {faq.link ? (
          <>
            {' '}
            <Link
              href={faq.link.href}
              className='font-semibold text-[#00695c] underline underline-offset-2'
            >
              {faq.link.label}
            </Link>
          </>
        ) : null}
      </>
    ),
  }));

/* 12. the last word: the form again, and the other dental pages */
export function FinalSection({ title, emphasis, quote, links }) {
  return (
    <Sheet tone='kraft' id='get-quote' labelledBy='final-title'>
      <div className='grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14'>
        <div data-reveal='rise'>
          <h2 id='final-title' className={cls.h2}>
            {title} <span className='hp-felt-text'>{emphasis}</span>
          </h2>
          <p className={cls.lead}>Free, by email, from a bilingual Health Navigator.</p>
          <nav aria-labelledby='more-dental' className='mt-10'>
            <h3 id='more-dental' className={cls.label}>
              More dental care in Cancún
            </h3>
            <div role='list' className='mt-2'>
              {links.map((link) => (
                <div role='listitem' key={link.href}>
                  <Link href={link.href} className={cls.more}>
                    {link.label}
                    <ArrowRight aria-hidden='true' className='size-4' />
                  </Link>
                </div>
              ))}
            </div>
          </nav>
        </div>
        <div>{quote}</div>
      </div>
    </Sheet>
  );
}
