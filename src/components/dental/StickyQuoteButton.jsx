'use client';

import { useEffect, useRef, useState } from 'react';
import { Mail } from 'lucide-react';
import { cls } from '@/components/paper/paperStyles';

/*
 * Phones and tablets: a "Get my dental quote" button pinned to the bottom of
 * the screen, so the form is always one tap away. It shows only while no quote
 * form (and not the page's opening) is on screen, and leaves room on the right
 * for the WhatsApp bubble. A tap brings the nearest form into view and puts the
 * cursor in its first field. No popups: it never opens anything over the page.
 *
 * targets: ids of the quote cards on the page.
 */
/* bring a quote card into view and put the cursor in its first field */
export const goToQuote = (event, target) => {
  const card = document.getElementById(target);
  if (!card) return;
  event.preventDefault();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  card
    .querySelector('input:not([type=hidden]):not([tabindex="-1"])')
    ?.focus({ preventScroll: true });
};

/* an in-page link to a quote card (the hero's main button) */
export function QuoteLink({ target, className, children }) {
  return (
    <a href={`#${target}`} onClick={(event) => goToQuote(event, target)} className={className}>
      <Mail aria-hidden='true' className='size-5' />
      {children}
    </a>
  );
}

export default function StickyQuoteButton({ label, targets, watch = [] }) {
  const [on, setOn] = useState(false);
  const visible = useRef(new Set());
  /* a string, so a new array with the same ids does not re-run the effect */
  const watched = [...targets, ...watch].join(' ');

  useEffect(() => {
    const ids = watched.split(' ');
    visible.current.clear();
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.current.add(entry.target.id);
        else visible.current.delete(entry.target.id);
      });
      setOn(visible.current.size === 0);
    });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [watched]);

  /* the nearest form: from the FAQ, the one at the end, not the one at the top */
  const go = (event) => {
    const distance = (id) => {
      const card = document.getElementById(id);
      return card ? Math.abs(card.getBoundingClientRect().top) : Infinity;
    };
    const nearest = targets.reduce((best, id) => (distance(id) < distance(best) ? id : best));
    goToQuote(event, nearest);
  };

  return (
    <div className='hh-quote-bar' data-on={on ? '' : undefined} aria-hidden={!on}>
      <a href={`#${targets[0]}`} onClick={go} tabIndex={on ? 0 : -1} className={cls.btnPrimary}>
        <Mail aria-hidden='true' className='size-5' />
        {label}
      </a>
    </div>
  );
}
