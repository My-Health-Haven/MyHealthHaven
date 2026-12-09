import { describe, expect, it } from 'vitest';
import {
  ORGANIZATION_ID,
  SITEMAP_ROUTE_DEFINITIONS,
  createOrganizationSchema,
  createWebPageSchema,
  createWebsiteSchema,
  getCanonicalUrl,
  normalizePath,
} from './siteSeo';

describe('siteSeo', () => {
  it('normalizes public paths consistently', () => {
    expect(normalizePath('about/')).toBe('/about');
    expect(normalizePath('/library//how-we-vet-hospitals?preview=true')).toBe(
      '/library/how-we-vet-hospitals'
    );
    expect(normalizePath('/')).toBe('/');
  });

  it('builds absolute canonical URLs', () => {
    expect(getCanonicalUrl('/about')).toBe('https://www.myhealthhaven.org/about');
    expect(getCanonicalUrl('library')).toBe('https://www.myhealthhaven.org/library');
  });

  it('includes core public routes in the sitemap', () => {
    const sitemapPaths = SITEMAP_ROUTE_DEFINITIONS.map((route) => route.path);

    expect(sitemapPaths).toContain('/about');
    expect(sitemapPaths).toContain('/employers');
    expect(sitemapPaths).toContain('/providers');
  });

  it('includes the library and its category hub in the sitemap', () => {
    const sitemapPaths = SITEMAP_ROUTE_DEFINITIONS.map((route) => route.path);
    expect(sitemapPaths).toContain('/');
    expect(sitemapPaths).toContain('/library');
    expect(sitemapPaths).toContain('/library/getting-started');
  });

  it('includes nested library articles in the sitemap', () => {
    const sitemapPaths = SITEMAP_ROUTE_DEFINITIONS.map((route) => route.path);
    expect(sitemapPaths).toContain('/library/getting-started/is-medical-travel-right-for-me');
  });

  it('leaves noindex placeholder articles out of the sitemap', () => {
    const sitemapPaths = SITEMAP_ROUTE_DEFINITIONS.map((route) => route.path);
    expect(sitemapPaths).not.toContain(
      '/library/getting-started/how-to-prepare-for-your-first-medical-travel-conversation'
    );
  });

  it('emits one Organization with an @id that the other schemas point at', () => {
    const org = createOrganizationSchema();
    expect(org['@type']).toBe('Organization');
    expect(org['@id']).toBe(ORGANIZATION_ID);
    expect(org.sameAs).toHaveLength(4);
    expect(JSON.stringify(org)).not.toMatch(/MedicalBusiness|priceRange|offers/);

    expect(createWebsiteSchema().publisher).toEqual({ '@id': ORGANIZATION_ID });
    const page = createWebPageSchema({ path: '/about', name: 'About', description: 'About us' });
    expect(page.publisher).toEqual({ '@id': ORGANIZATION_ID });
  });
});
