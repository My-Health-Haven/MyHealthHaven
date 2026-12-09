// @vitest-environment node
import { describe, expect, it } from 'vitest';
import nextConfig from '../../next.config.mjs';

const directives = async () => {
  const rules = await nextConfig.headers();
  const csp = rules
    .flatMap((rule) => rule.headers)
    .find((header) => header.key === 'Content-Security-Policy').value;
  return Object.fromEntries(
    csp.split(';').map((part) => {
      const [name, ...values] = part.trim().split(/\s+/);
      return [name, values];
    })
  );
};

/* the same wildcard rule a browser applies to a CSP host source */
const allows = (sources, url) => {
  const { protocol, host } = new URL(url);
  return sources.some((source) => {
    if (!source.startsWith('https://')) return false;
    if (protocol !== 'https:') return false;
    const pattern = source.slice('https://'.length);
    if (pattern.startsWith('*.')) return host.endsWith(pattern.slice(1));
    return host === pattern;
  });
};

describe('Content-Security-Policy for Google Analytics 4', () => {
  it('lets GTM and the Google tag load', async () => {
    const { 'script-src': scriptSrc } = await directives();
    expect(allows(scriptSrc, 'https://www.googletagmanager.com/gtm.js?id=GTM-PT7KK8FT')).toBe(true);
    expect(allows(scriptSrc, 'https://www.googletagmanager.com/gtag/js?id=G-TEST')).toBe(true);
  });

  it('lets Tag Manager Preview mode load its debug panel', async () => {
    const { 'script-src': scriptSrc, 'style-src': styleSrc } = await directives();
    expect(allows(scriptSrc, 'https://tagmanager.google.com/debug/badge.js')).toBe(true);
    expect(allows(styleSrc, 'https://www.googletagmanager.com/debug/badge.css')).toBe(true);
    expect(allows(styleSrc, 'https://tagmanager.google.com/debug/badge.css')).toBe(true);
  });

  it('lets GA4 send hits to every collection host', async () => {
    const { 'connect-src': connectSrc } = await directives();
    for (const url of [
      'https://www.google-analytics.com/g/collect',
      'https://region1.google-analytics.com/g/collect',
      'https://analytics.google.com/g/collect',
      'https://region1.analytics.google.com/g/collect',
      'https://www.googletagmanager.com/td',
    ]) {
      expect(allows(connectSrc, url), url).toBe(true);
    }
  });

  it('allows no ad or social pixel domains', async () => {
    const all = Object.values(await directives()).flat();
    for (const domain of [
      'doubleclick',
      'googleadservices',
      'googlesyndication',
      'facebook',
      'tiktok',
      'connect.facebook.net',
    ]) {
      expect(
        all.some((source) => source.includes(domain)),
        domain
      ).toBe(false);
    }
  });
});
