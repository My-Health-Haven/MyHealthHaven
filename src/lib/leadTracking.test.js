import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { captureAttribution, getAttribution, pushLeadEvent } from './leadTracking';

beforeEach(() => {
  window.sessionStorage.clear();
  delete window.dataLayer;
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('pushLeadEvent', () => {
  it('pushes only { event: "generate_lead" }', () => {
    pushLeadEvent();
    expect(window.dataLayer).toEqual([{ event: 'generate_lead' }]);
  });

  it('keeps whatever is already queued', () => {
    window.dataLayer = [{ event: 'gtm.js' }];
    pushLeadEvent();
    expect(window.dataLayer).toEqual([{ event: 'gtm.js' }, { event: 'generate_lead' }]);
  });
});

describe('captureAttribution', () => {
  it('records the landing path (no query string) with UTM tags and gclid', () => {
    captureAttribution(
      'https://www.myhealthhaven.org/estimate?procedure=veneers&utm_source=google&utm_medium=cpc&utm_campaign=dfw&gclid=Cj0_x-1'
    );
    expect(getAttribution()).toEqual({
      landing_page: '/estimate',
      utm_source: 'google',
      utm_medium: 'cpc',
      utm_campaign: 'dfw',
      utm_term: '',
      utm_content: '',
      gclid: 'Cj0_x-1',
    });
  });

  it('keeps the first landing page when the visitor moves on', () => {
    captureAttribution('https://www.myhealthhaven.org/library/costs?utm_source=newsletter');
    captureAttribution('https://www.myhealthhaven.org/estimate');
    expect(getAttribution().landing_page).toBe('/library/costs');
    expect(getAttribution().utm_source).toBe('newsletter');
  });

  it('replaces the whole set when a new campaign arrives in the same tab', () => {
    captureAttribution('https://www.myhealthhaven.org/?utm_source=google&utm_term=implants');
    captureAttribution('https://www.myhealthhaven.org/procedures?utm_source=tiktok');
    expect(getAttribution()).toMatchObject({
      landing_page: '/procedures',
      utm_source: 'tiktok',
      utm_term: '',
    });
  });

  it('cuts long values and strips control characters', () => {
    captureAttribution(`https://www.myhealthhaven.org/?utm_source=${'a'.repeat(400)}%07b`);
    const { utm_source: source } = getAttribution();
    expect(source).toHaveLength(150);
    expect(source.includes('\u0007')).toBe(false);
  });

  it('returns empty values when storage is blocked', () => {
    /* Safari with storage blocked throws on access to sessionStorage itself */
    const original = Object.getOwnPropertyDescriptor(window, 'sessionStorage');
    Object.defineProperty(window, 'sessionStorage', {
      configurable: true,
      get() {
        throw new Error('SecurityError');
      },
    });
    try {
      expect(() => captureAttribution('https://www.myhealthhaven.org/?utm_source=x')).not.toThrow();
      expect(getAttribution().landing_page).toBe('');
    } finally {
      Object.defineProperty(window, 'sessionStorage', original);
    }
  });
});
