'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Check,
  ExternalLink,
  FileText,
  House,
  MessagesSquare,
  Plane,
  Plus,
  Search,
} from 'lucide-react';
import Sheet from '@/components/paper/Sheet';
import SectionHead from '@/components/paper/SectionHead';
import TileList from '@/components/paper/TileList';
import { cls } from '@/components/paper/paperStyles';
import {
  CDC_SOURCE,
  DENTAL_AFTERCARE,
  DENTAL_PROCESS,
  DENTAL_QUOTE_LINES,
  DENTAL_SAFETY,
  DENTAL_STANDARD,
  DENTAL_UI,
  SEP_REGISTER,
  VETTING_PATH,
} from '@/data/dentalPages';
import { QuoteLink } from './StickyQuoteButton';
import { useDentalText } from './useDentalText';

const navyH2 = `${cls.h2} text-[#f4eee5]`;
const inlineLink = 'font-semibold text-[#00695c] underline underline-offset-2';

/* a link out of the site: opens in a new tab and says so */
function OutLink({ href, children, className = inlineLink }) {
  const { lang } = useDentalText();
  return (
    <a href={href} target='_blank' rel='noopener noreferrer' className={className}>
      {children}
      <ExternalLink aria-hidden='true' className='ml-1 inline size-3.5 align-[-2px]' />
      <span className='sr-only'>
        {lang === 'es' ? ' (se abre en una pestaña nueva)' : ' (opens in a new tab)'}
      </span>
    </a>
  );
}

/* the words under the hero title: the main button */
export function HeroActions({ cta }) {
  const { tx } = useDentalText();
  return (
    <QuoteLink target='quote' className={`${cls.btnPrimary} mt-7`}>
      {tx(cta)}
    </QuoteLink>
  );
}

const PIN_ICONS = {
  talk: MessagesSquare,
  search: Search,
  quote: FileText,
  plane: Plane,
  home: House,
};

/* the signature piece: the patient's case, step by step, as luggage tags on a
 * felt path (down the page on a phone, across it on a wide screen) */
export function ProcessSection() {
  const { tx } = useDentalText();
  return (
    <Sheet tone='cream' id='process' labelledBy='process-title'>
      <SectionHead
        id='process-title'
        title={tx(DENTAL_PROCESS.title)}
        emphasis={tx(DENTAL_PROCESS.emphasis)}
        lead={tx(DENTAL_PROCESS.lead)}
      />
      <div role='list' data-reveal='route' className='hh-route mt-12 lg:mt-14'>
        {DENTAL_PROCESS.stops.map((stop, i) => {
          const Icon = PIN_ICONS[stop.icon];
          return (
            <div role='listitem' key={stop.icon} className='hh-stop'>
              <span
                aria-hidden='true'
                className={`hh-pin ${stop.icon === 'home' ? 'hh-pin-home' : ''}`}
              >
                <Icon />
              </span>
              <div className='hh-tag' data-reveal='lay' style={{ '--i': i }}>
                <p className='m-0 pr-8 text-[0.9375rem] font-semibold text-[#00695c]'>
                  {tx(stop.label)}
                </p>
                <h3 className={`${cls.h3} mt-1.5`}>{tx(stop.title)}</h3>
                <p className={`${cls.body} mt-2`}>{tx(stop.body)}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Sheet>
  );
}

/* what your quote spells out: a checklist to hold a written quote against */
/*
 * Split a list in two for desktop: the first half fills the left column, the
 * rest the right one. Each column is its own stack, so a long line never
 * leaves a gap in the other column. Still one list in reading order.
 */
export function splitColumns(items) {
  const half = Math.ceil(items.length / 2);
  return [items.slice(0, half), items.slice(half)];
}

export function QuoteLinesSection({ lines }) {
  const { tx } = useDentalText();
  return (
    <Sheet tone='kraft' id='included' labelledBy='included-title'>
      <SectionHead
        id='included-title'
        title={tx(DENTAL_QUOTE_LINES.title)}
        emphasis={tx(DENTAL_QUOTE_LINES.emphasis)}
        lead={tx(DENTAL_QUOTE_LINES.lead)}
      />
      <div
        role='list'
        data-reveal='rise'
        className='hp-note mt-10 grid grid-cols-1 rounded-[14px] px-5 py-3 sm:px-8 sm:py-4 lg:mt-12 lg:grid-cols-2 lg:gap-x-14'
      >
        {splitColumns(lines).map((column, c) => (
          <div role='none' key={c} className='hh-col'>
            {column.map((line) => (
              <div role='listitem' key={line.name.en} className='hh-check'>
                <span aria-hidden='true' className='hh-box' />
                <div>
                  <p className='m-0 font-semibold leading-[1.45] text-[#1b4560]'>{tx(line.name)}</p>
                  <p className={`${cls.body} mt-1`}>{tx(line.detail)}</p>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Sheet>
  );
}

/* how we choose your dentist: the standard, and the licence you can check */
export function DentistSection() {
  const { tx } = useDentalText();
  const criteria = DENTAL_STANDARD.criteria.map((entry) => ({
    title: tx(entry.title),
    body: tx(entry.body),
  }));
  return (
    <Sheet tone='cream' id='dentist' labelledBy='dentist-title'>
      <SectionHead
        id='dentist-title'
        title={tx(DENTAL_STANDARD.title)}
        emphasis={tx(DENTAL_STANDARD.emphasis)}
        lead={tx(DENTAL_STANDARD.lead)}
      />
      <div className='mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-14'>
        <TileList items={criteria} />
        <div data-reveal='rise' className='hp-note rounded-[14px] px-5 py-6 sm:px-8 sm:py-7'>
          <h3 className={cls.h3}>{tx(DENTAL_STANDARD.checkTitle)}</h3>
          <p className={`${cls.body} mt-2`}>{tx(DENTAL_STANDARD.check)}</p>
          <div className='mt-5 flex flex-col gap-2'>
            <OutLink href={SEP_REGISTER.href} className={cls.more}>
              {tx(SEP_REGISTER.label)}
            </OutLink>
            <Link href={VETTING_PATH} className={cls.more}>
              {tx(DENTAL_UI.vettingLink)}
              <ArrowRight aria-hidden='true' className='size-4' />
            </Link>
          </div>
        </div>
      </div>
    </Sheet>
  );
}

/* after you fly home: who you call, follow-ups, records and the warranty */
export function AftercareSection() {
  const { tx } = useDentalText();
  const items = DENTAL_AFTERCARE.items.map((entry) => ({
    title: tx(entry.title),
    body: tx(entry.body),
  }));
  return (
    <section
      id='aftercare'
      aria-labelledby='aftercare-title'
      className={`hp-sheet hp-navy ${cls.pad}`}
    >
      <div className={cls.wrap}>
        <div data-reveal='rise' className='max-w-[46rem]'>
          <h2 id='aftercare-title' className={navyH2}>
            {tx(DENTAL_AFTERCARE.title)}{' '}
            <span className='hp-felt-text'>{tx(DENTAL_AFTERCARE.emphasis)}</span>
          </h2>
          <p className='mb-0 mt-4 max-w-[40rem] text-[1.0625rem] leading-[1.6] text-[#d3dde2] sm:text-[1.1875rem]'>
            {tx(DENTAL_AFTERCARE.lead)}
          </p>
        </div>
        <TileList items={items} columns={2} onDark className='mt-10 lg:mt-12' />
      </div>
    </section>
  );
}

/* is it safe: the CDC's risks and advice, and how the process lowers the risk */
export function SafetySection() {
  const { tx } = useDentalText();
  const tiles = (entries) =>
    entries.map((entry) => ({
      title: tx(entry.title),
      body: entry.vetting ? (
        <>
          {tx(entry.body)}{' '}
          <Link href={VETTING_PATH} className={inlineLink}>
            {tx(DENTAL_UI.vettingLink)}
          </Link>
        </>
      ) : (
        tx(entry.body)
      ),
    }));
  return (
    <Sheet tone='kraft' id='safety' labelledBy='safety-title'>
      <SectionHead
        id='safety-title'
        title={tx(DENTAL_SAFETY.title)}
        emphasis={tx(DENTAL_SAFETY.emphasis)}
        lead={tx(DENTAL_SAFETY.lead)}
      />
      <div className='mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16'>
        <div>
          <h3 className={cls.h3}>{tx(DENTAL_SAFETY.risksTitle)}</h3>
          <TileList items={tiles(DENTAL_SAFETY.risks)} tone='grey' className='mt-6' />
        </div>
        <div>
          <h3 className={cls.h3}>{tx(DENTAL_SAFETY.oursTitle)}</h3>
          <TileList items={tiles(DENTAL_SAFETY.ours)} className='mt-6' />
        </div>
      </div>
      <div
        data-reveal='rise'
        className='hp-note mt-12 max-w-[52rem] rounded-[14px] px-5 py-6 sm:px-8'
      >
        <h3 className={cls.label}>{tx(DENTAL_SAFETY.adviceTitle)}</h3>
        <div role='list' className='mt-3 grid gap-2'>
          {DENTAL_SAFETY.advice.map((line) => (
            <div role='listitem' key={line.en} className={`${cls.body} flex gap-3`}>
              <Check aria-hidden='true' className='mt-[4px] size-4 shrink-0 text-[#00796b]' />
              <span>{tx(line)}</span>
            </div>
          ))}
        </div>
        <p className='mb-0 mt-5 text-[0.875rem] leading-[1.55] text-[#3f5868]'>
          {tx(DENTAL_SAFETY.source)}{' '}
          <OutLink
            href={CDC_SOURCE.href}
            className='font-medium text-[#00695c] underline underline-offset-2'
          >
            {tx(CDC_SOURCE.label)}
          </OutLink>
          , {tx(CDC_SOURCE.dated)}.
        </p>
      </div>
    </Sheet>
  );
}

/* the FAQ answers, with their links, in the current language */
export function useFaqItems(faqs) {
  const { tx } = useDentalText();
  return faqs.map((faq) => ({
    question: tx(faq.question),
    answer: (
      <>
        {tx(faq.answer)}
        {(faq.links || []).map((link) => (
          <span key={link.href}>
            {' '}
            {link.external ? (
              <OutLink href={link.href}>{tx(link.label)}</OutLink>
            ) : (
              <Link href={link.href} className={inlineLink}>
                {tx(link.label)}
              </Link>
            )}
          </span>
        ))}
      </>
    ),
  }));
}

/*
 * The questions under their heading, in two columns on desktop. Each column
 * is its own stack, so opening a question only moves the ones below it.
 * Native <details>, so they open with a keyboard and no JavaScript.
 */
export function DentalFaqs({ faqs }) {
  const { tx } = useDentalText();
  const columns = splitColumns(faqs);
  return (
    <Sheet tone='cream' labelledBy='faq-title'>
      <SectionHead id='faq-title' title={tx(DENTAL_UI.faqTitle)} />
      <div className='hp-faq mt-8 grid grid-cols-1 lg:mt-10 lg:grid-cols-2 lg:gap-x-14'>
        {columns.map((column, c) => (
          <div
            key={c}
            className={`border-0 border-solid border-[rgba(27,69,96,0.2)] ${c === 0 ? 'border-t' : 'lg:border-t'}`}
          >
            {column.map((faq) => (
              <details
                key={faq.question}
                data-reveal='rise'
                className='border-0 border-b border-solid border-[rgba(27,69,96,0.2)]'
              >
                <summary className='flex cursor-pointer items-start justify-between gap-6 rounded-[4px] py-5 text-[1.0625rem] font-semibold leading-[1.45] text-[#1b4560] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b4560]'>
                  <h3 className='m-0 text-[inherit] font-[inherit] leading-[inherit]'>
                    {faq.question}
                  </h3>
                  <span
                    aria-hidden='true'
                    className='hp-faq-icon mt-[-2px] grid size-8 shrink-0 place-items-center rounded-full bg-[rgba(0,121,107,0.1)] text-[#00796b]'
                  >
                    <Plus className='size-4' />
                  </span>
                </summary>
                <p className={`${cls.body} max-w-[38rem] pb-6 pr-0 sm:pr-14`}>{faq.answer}</p>
              </details>
            ))}
          </div>
        ))}
      </div>
    </Sheet>
  );
}

/* the last word: the form again, and the other dental pages */
export function FinalSection({ title, emphasis, quote, links, tone = 'kraft' }) {
  const { tx } = useDentalText();
  return (
    <Sheet tone={tone} id='get-quote' labelledBy='final-title'>
      <div className='grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14'>
        <div data-reveal='rise'>
          <h2 id='final-title' className={cls.h2}>
            {tx(title)} <span className='hp-felt-text'>{tx(emphasis)}</span>
          </h2>
          <p className={cls.lead}>{tx(DENTAL_UI.finalLead)}</p>
          <nav aria-labelledby='more-dental' className='mt-10'>
            <h3 id='more-dental' className={cls.label}>
              {tx(DENTAL_UI.moreDental)}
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
