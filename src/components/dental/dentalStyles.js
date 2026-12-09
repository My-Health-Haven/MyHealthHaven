/*
 * The dental pages' own pieces, on top of the paper kit (paperStyles.js) and
 * the form sheet (formPaperStyles.js). Hidden states follow the kit's rule:
 * only [data-armed] without [data-in], and only when motion is allowed.
 */
export const DENTAL_CSS = `
/* the quote card: a heading over the shared estimate form */
.hh-quote { scroll-margin-top: 104px; }

/* what your quote spells out: a checklist on note paper, an empty box per line
   to tick off against a written quote */
.hh-check { display: grid; grid-template-columns: 28px minmax(0, 1fr); column-gap: 14px; padding: 16px 0; border-bottom: 1px solid rgba(27,69,96,.14); }
.hh-check:last-child { border-bottom: 0; }
.hh-row { border-bottom: 1px solid rgba(27,69,96,.14); }
.hh-row:last-child { border-bottom: 0; }
/* two-column lists: on one column (phones, tablets) the left column's last item keeps its rule */
@media (max-width: 1023.98px) {
  .hh-col:first-child > .hh-check:last-child, .hh-col:first-child > .hh-row:last-child { border-bottom: 1px solid rgba(27,69,96,.14); }
}
.hh-box { width: 22px; height: 22px; margin-top: 2px; border-radius: 6px; border: 2px solid rgba(27,69,96,.45); background: #fffdf8; }

/* the patient's case, step by step: luggage tags along a felt path (down the
   page on a phone and a laptop, across it on a wide screen) */
.hh-route { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); grid-auto-rows: 1fr; row-gap: 28px; padding: 0; }
/* phones and tablets: one dashed segment from each pin to the next, so the line ends at the last pin */
.hh-stop { position: relative; padding-left: 64px; }
.hh-stop:not(:last-child)::after { content: ""; position: absolute; left: 21px; top: 46px; bottom: -28px; border-left: 3px dashed #2fa8b0; transform-origin: top; }
.hh-pin { position: absolute; left: 0; top: 0; width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; background: #2fa8b0; color: #fff; box-shadow: inset 0 -3px 0 rgba(0,60,70,.25), 0 6px 14px -8px rgba(0,60,70,.7); }
.hh-pin svg { width: 22px; height: 22px; }
.hh-pin-home { background: #1b4560; }
.hh-tag { position: relative; box-sizing: border-box; height: 100%; background: #fffaf1; border-radius: 12px; padding: 18px 20px 20px; box-shadow: 0 1px 0 rgba(70,50,30,.10), 0 18px 30px -22px rgba(70,50,30,.6); }
/* the tag's punched hole */
.hh-tag::before { content: ""; position: absolute; top: 16px; right: 18px; width: 12px; height: 12px; border-radius: 50%; background: #f4eee5; box-shadow: inset 0 1px 2px rgba(70,50,30,.35); }
@media (min-width: 1280px) {
  .hh-route { grid-template-columns: repeat(5, minmax(0, 1fr)); column-gap: 22px; padding-top: 76px; }
  .hh-route::before { content: ""; position: absolute; left: 10%; right: 10%; top: 22px; border-top: 3px dashed #2fa8b0; transform-origin: left; }
  .hh-stop { padding-left: 0; }
  .hh-stop:not(:last-child)::after { content: none; }
  .hh-pin { left: 50%; top: -76px; transform: translateX(-50%); }
}

/* the sticky quote button on phones and tablets: shown while no quote form is in view */
.hh-quote-bar { position: fixed; left: 16px; right: 96px; bottom: calc(16px + env(safe-area-inset-bottom, 0px)); z-index: 9990; opacity: 0; transform: translateY(140%); pointer-events: none; }
.hh-quote-bar[data-on] { opacity: 1; transform: none; pointer-events: auto; }
.hh-quote-bar .hp-btn { width: 100%; box-shadow: 0 14px 30px -12px rgba(0,60,55,.75); }
@media (min-width: 1024px) { .hh-quote-bar { display: none; } }
/* the analytics banner moves up while the button shows, so both stay usable */
body:has(.hh-quote-bar[data-on]) .hh-consent { bottom: 88px !important; }

@media (prefers-reduced-motion: no-preference) {
  .hh-quote-bar { transition: opacity .25s ease, transform .35s var(--hp-ease, ease); }
  .hp-body [data-reveal='route'] .hh-stop::after { transition: transform .45s cubic-bezier(.65,.05,.25,1) .2s; }
  .hp-body [data-reveal='route'] .hh-stop:nth-child(2)::after { transition-delay: .55s; }
  .hp-body [data-reveal='route'] .hh-stop:nth-child(3)::after { transition-delay: .9s; }
  .hp-body [data-reveal='route'] .hh-stop:nth-child(4)::after { transition-delay: 1.25s; }
  .hp-body [data-reveal='route'][data-armed]:not([data-in]) .hh-stop::after { transform: scaleY(0); }
}
@media (prefers-reduced-motion: no-preference) and (min-width: 1280px) {
  .hp-body [data-reveal='route']::before { transition: transform 1.2s cubic-bezier(.65,.05,.25,1) .2s; }
  .hp-body [data-reveal='route'][data-armed]:not([data-in])::before { transform: scaleX(0); }
}
@media (forced-colors: active) {
  .hh-tag, .hh-box { border: 1px solid CanvasText; }
}
`;
