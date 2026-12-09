/*
 * Lead tracking for the quote form, kept free of personal and health details.
 *
 * pushLeadEvent: after a quote request is accepted, one dataLayer event,
 * { event: 'generate_lead' }, and nothing else: no name, email, phone or
 * procedure. GTM only loads after the visitor accepts analytics
 * (AnalyticsConsent); before that the event waits in window.dataLayer and is
 * never sent anywhere.
 *
 * captureAttribution / getAttribution: where the visitor came from (the page
 * they landed on, UTM tags, gclid), kept in sessionStorage for this tab only.
 * It travels in the quote form's hidden fields to the lead email for the team,
 * and is never pushed to the dataLayer.
 */

export const LEAD_EVENT = 'generate_lead';

export const pushLeadEvent = () => {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: LEAD_EVENT });
};

const STORAGE_KEY = 'hh_attribution';

export const CAMPAIGN_FIELDS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
];

export const ATTRIBUTION_FIELDS = ['landing_page', ...CAMPAIGN_FIELDS];

const MAX_LENGTH = { landing_page: 300, gclid: 200 };

// eslint-disable-next-line no-control-regex
const CONTROL_CHARS = /[\u0000-\u001f\u007f]/g;

const clean = (field, value) =>
  String(value ?? '')
    .replace(CONTROL_CHARS, '')
    .trim()
    .slice(0, MAX_LENGTH[field] || 150);

const emptyAttribution = () => Object.fromEntries(ATTRIBUTION_FIELDS.map((field) => [field, '']));

const readStored = () => {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    const stored = emptyAttribution();
    for (const field of ATTRIBUTION_FIELDS) stored[field] = clean(field, parsed[field]);
    return stored;
  } catch {
    return null;
  }
};

/*
 * Run once per page load (the main layout does it). The first page of the
 * session is the landing page. A later arrival with campaign tags (a new ad
 * click in the same tab) replaces the whole set, landing page included, so
 * tags from two campaigns are never mixed.
 */
export const captureAttribution = (href) => {
  if (typeof window === 'undefined') return;
  try {
    const url = new URL(href || window.location.href);
    const fromUrl = {};
    for (const field of CAMPAIGN_FIELDS) {
      fromUrl[field] = clean(field, url.searchParams.get(field));
    }
    const hasCampaign = CAMPAIGN_FIELDS.some((field) => fromUrl[field]);
    const stored = readStored();
    if (stored && !hasCampaign) return;

    const next = {
      ...emptyAttribution(),
      ...(hasCampaign ? fromUrl : {}),
      landing_page: clean('landing_page', url.pathname),
    };
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // storage blocked (private mode, disabled cookies): the lead email says "not captured"
  }
};

export const getAttribution = () => {
  if (typeof window === 'undefined') return emptyAttribution();
  return readStored() || emptyAttribution();
};
