import { afterEach, describe, expect, it } from 'vitest';
import { resolveProcedureParam, takeProcedureFromUrl } from './procedureParam';

afterEach(() => {
  window.history.replaceState(null, '', '/');
});

describe('resolveProcedureParam', () => {
  it('maps the short dental slugs to catalog names', () => {
    expect(resolveProcedureParam('dental-implants')).toBe('Implants/grafting');
    expect(resolveProcedureParam('dental-crowns')).toBe('Crowns');
    expect(resolveProcedureParam('dental-veneers')).toBe('Veneers');
  });

  it('accepts a catalog id or a procedure name written as a slug', () => {
    expect(resolveProcedureParam('den-veneers')).toBe('Veneers');
    expect(resolveProcedureParam('veneers')).toBe('Veneers');
    expect(resolveProcedureParam('Gastric Sleeve')).toBe('Gastric sleeve');
  });

  it('ignores anything that is not in the catalog', () => {
    expect(resolveProcedureParam('<script>alert(1)</script>')).toBe('');
    expect(resolveProcedureParam('free text from a link')).toBe('');
    expect(resolveProcedureParam('')).toBe('');
    expect(resolveProcedureParam(undefined)).toBe('');
  });
});

describe('takeProcedureFromUrl', () => {
  it('reads ?procedure= and removes only that parameter from the address', () => {
    window.history.replaceState(
      null,
      '',
      '/estimate?utm_source=google&procedure=dental-implants&gclid=abc#form'
    );
    expect(takeProcedureFromUrl()).toBe('Implants/grafting');
    expect(window.location.pathname).toBe('/estimate');
    expect(window.location.search).toBe('?utm_source=google&gclid=abc');
    expect(window.location.hash).toBe('#form');
  });

  it('leaves the address alone when there is no procedure', () => {
    window.history.replaceState(null, '', '/estimate?utm_source=google');
    expect(takeProcedureFromUrl()).toBe('');
    expect(window.location.search).toBe('?utm_source=google');
  });

  it('still strips an unknown procedure without selecting anything', () => {
    window.history.replaceState(null, '', '/estimate?procedure=my-own-text');
    expect(takeProcedureFromUrl()).toBe('');
    expect(window.location.search).toBe('');
  });
});
