import { PROCEDURES_VISIBLE } from '@/data/procedures';

/*
 * /estimate?procedure=dental-implants preselects a procedure in the quote form.
 * The value can be a short slug from ALIASES, a catalog procedure_id
 * (den-veneers) or a procedure name written as a slug (veneers). Anything that
 * does not match a catalog entry is ignored, so a link can never put its own
 * text into the form.
 */
const ALIASES = {
  'dental-implants': 'den-implants-grafting',
  implants: 'den-implants-grafting',
  'dental-crowns': 'den-crowns',
  'dental-veneers': 'den-veneers',
  'all-on-four': 'den-all-on-4',
};

export const slugify = (value) =>
  String(value ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const resolveProcedureParam = (value, procedures = PROCEDURES_VISIBLE) => {
  if (typeof value !== 'string' || !value.trim()) return '';
  const key = slugify(value.slice(0, 80));
  if (!key) return '';
  const id = ALIASES[key] || key;
  const match =
    procedures.find((item) => item.procedure_id === id) ||
    procedures.find((item) => slugify(item.procedure_name) === key);
  return match ? String(match.procedure_name || '').trim() : '';
};

/*
 * Read ?procedure= once and take it out of the address bar (history.replaceState
 * keeps every other parameter, UTM tags and gclid included), so analytics
 * page views never carry the procedure.
 */
export const takeProcedureFromUrl = () => {
  if (typeof window === 'undefined') return '';
  try {
    const url = new URL(window.location.href);
    if (!url.searchParams.has('procedure')) return '';
    const value = url.searchParams.get('procedure') || '';
    url.searchParams.delete('procedure');
    window.history.replaceState(
      window.history.state,
      '',
      `${url.pathname}${url.search}${url.hash}`
    );
    return resolveProcedureParam(value);
  } catch {
    return '';
  }
};
