/*
 * The dental pages' own pieces, on top of the paper kit (paperStyles.js) and
 * the form sheet (formPaperStyles.js). Hidden states follow the kit's rule:
 * only [data-armed] without [data-in], and only when motion is allowed.
 */
export const DENTAL_CSS = `
/* a fact the team still has to confirm: a highlighter tag nobody can miss */
.hh-confirm { background: #fff1b8; color: #4d3a00; border: 1px dashed #a37f12; border-radius: 4px; padding: 0 .3em; font-weight: 600; font-size: .92em; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
.hh-photo-slot { display: grid; place-items: center; aspect-ratio: 4 / 3; border: 2px dashed rgba(27,69,96,.35); border-radius: 10px; background: rgba(255,250,241,.6); padding: 16px; text-align: center; }
.hh-photo-slot.hh-story { aspect-ratio: auto; min-height: 180px; }
.hh-es-note { border-left: 3px solid #00796b; background: rgba(0,121,107,.08); border-radius: 0 8px 8px 0; padding: 10px 14px; }

/* the quote card: a heading over the shared estimate form */
.hh-quote { scroll-margin-top: 104px; }

/* what's included: a checklist on note paper, each line marked yes, no, or not confirmed */
.hh-check { display: grid; grid-template-columns: 28px minmax(0, 1fr); column-gap: 14px; padding: 16px 0; border-bottom: 1px solid rgba(27,69,96,.14); }
.hh-check:last-child { border-bottom: 0; }
.hh-box { width: 24px; height: 24px; margin-top: 1px; border-radius: 6px; border: 2px dashed rgba(27,69,96,.5); display: grid; place-items: center; color: #1b4560; font-size: .8125rem; font-weight: 700; line-height: 1; }
.hh-box svg { width: 16px; height: 16px; }
.hh-box-yes { border: 2px solid #00796b; background: #00796b; color: #fff; }
.hh-box-no { border: 2px solid #8a9299; color: #4f5b63; }

/* the trip route: luggage tags along a felt flight path (down the page on a
   phone, across it on a desktop) */
.hh-route { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); row-gap: 28px; margin: 0; padding: 0; }
.hh-route::before { content: ""; position: absolute; left: 21px; top: 24px; bottom: 24px; border-left: 3px dashed #2fa8b0; transform-origin: top; }
.hh-stop { position: relative; padding-left: 64px; }
.hh-pin { position: absolute; left: 0; top: 0; width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; background: #2fa8b0; color: #fff; box-shadow: inset 0 -3px 0 rgba(0,60,70,.25), 0 6px 14px -8px rgba(0,60,70,.7); }
.hh-pin svg { width: 22px; height: 22px; }
.hh-pin-home { background: #1b4560; }
.hh-tag { position: relative; background: #fffaf1; border-radius: 12px; padding: 18px 20px 20px; box-shadow: 0 1px 0 rgba(70,50,30,.10), 0 18px 30px -22px rgba(70,50,30,.6); }
/* the tag's punched hole */
.hh-tag::before { content: ""; position: absolute; top: 16px; right: 18px; width: 12px; height: 12px; border-radius: 50%; background: #f4eee5; box-shadow: inset 0 1px 2px rgba(70,50,30,.35); }
.hh-tag-time { display: inline-block; margin-top: 14px; padding-top: 12px; border-top: 1px dashed rgba(27,69,96,.25); }
@media (min-width: 1024px) {
  .hh-route { grid-template-columns: repeat(3, minmax(0, 1fr)); column-gap: 28px; padding-top: 76px; }
  .hh-route::before { left: 16.6%; right: 16.6%; top: 22px; bottom: auto; border-left: 0; border-top: 3px dashed #2fa8b0; transform-origin: left; }
  .hh-stop { padding-left: 0; }
  .hh-pin { left: 50%; top: -76px; transform: translateX(-50%); }
}

/* materials: a spec card, label left and value right */
.hh-spec { display: grid; grid-template-columns: minmax(0, 1fr); row-gap: 4px; padding: 14px 0; border-bottom: 1px solid rgba(27,69,96,.14); }
.hh-spec:last-child { border-bottom: 0; }
@media (min-width: 640px) { .hh-spec { grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); column-gap: 24px; } }

/* who treats you: the dentists as rows of a register */
.hh-register { width: 100%; border-collapse: collapse; }
.hh-register th, .hh-register td { text-align: left; vertical-align: top; padding: 12px 12px 12px 0; border-bottom: 1px solid rgba(27,69,96,.14); }
.hh-register th { font-size: .875rem; font-weight: 600; color: #1b4560; }
.hh-register td { color: #3f5868; }
@media (max-width: 767px) {
  .hh-register thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
  .hh-register tr { display: block; padding: 8px 0; border-bottom: 1px solid rgba(27,69,96,.14); }
  .hh-register td { display: grid; grid-template-columns: 9.5rem minmax(0, 1fr); gap: 12px; padding: 6px 0; border: 0; }
  .hh-register td::before { content: attr(data-label); font-weight: 600; color: #1b4560; font-size: .875rem; }
}

/* the draft stamp on the safety section */
.hh-stamp { display: inline-flex; align-items: center; gap: 8px; margin-top: 18px; padding: 6px 12px; border: 2px solid #8e24aa; border-radius: 6px; color: #7b1f93; font-weight: 700; font-size: .875rem; letter-spacing: .02em; transform: rotate(-1.5deg); }

/* the sticky quote button on phones and tablets: shown while no quote form is in view */
.hh-quote-bar { position: fixed; left: 16px; right: 96px; bottom: calc(16px + env(safe-area-inset-bottom, 0px)); z-index: 9990; opacity: 0; transform: translateY(140%); pointer-events: none; }
.hh-quote-bar[data-on] { opacity: 1; transform: none; pointer-events: auto; }
.hh-quote-bar .hp-btn { width: 100%; box-shadow: 0 14px 30px -12px rgba(0,60,55,.75); }
@media (min-width: 1024px) { .hh-quote-bar { display: none; } }
/* the analytics banner moves up while the button shows, so both stay usable */
body:has(.hh-quote-bar[data-on]) .hh-consent { bottom: 88px !important; }

@media (prefers-reduced-motion: no-preference) {
  .hh-quote-bar { transition: opacity .25s ease, transform .35s var(--hp-ease, ease); }
  .hp-body [data-reveal='route']::before { transition: transform 1.2s cubic-bezier(.65,.05,.25,1) .2s; }
  .hp-body [data-reveal='route'][data-armed]:not([data-in])::before { transform: scaleY(0); }
}
@media (prefers-reduced-motion: no-preference) and (min-width: 1024px) {
  .hp-body [data-reveal='route'][data-armed]:not([data-in])::before { transform: scaleX(0); }
}
@media (forced-colors: active) {
  .hh-confirm { border-style: solid; }
  .hh-tag, .hh-photo-slot { border: 1px solid CanvasText; }
}
`;
