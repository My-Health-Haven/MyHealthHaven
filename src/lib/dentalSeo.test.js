import { describe, expect, it } from 'vitest';
import * as DENTAL from '@/data/dentalPages';
import { DENTAL_PAGES_LIVE, DENTAL_PROCEDURE_PAGES } from '@/data/dentalPages';
import { ORGANIZATION_ID, PUBLIC_ROUTE_DEFINITIONS, SITEMAP_ROUTE_DEFINITIONS } from './siteSeo';
import { dentalHubMetadata, dentalPageMetadata, dentalPageSchemas } from './dentalSeo';
import { resolveProcedureParam } from './procedureParam';

const DENTAL_PATHS = ['/dental', ...DENTAL_PROCEDURE_PAGES.map((page) => page.path)];

describe('dental pages', () => {
  it('are public routes but stay out of the sitemap until the content is confirmed', () => {
    expect(DENTAL_PAGES_LIVE).toBe(false);
    const publicPaths = PUBLIC_ROUTE_DEFINITIONS.map((route) => route.path);
    const sitemapPaths = SITEMAP_ROUTE_DEFINITIONS.map((route) => route.path);
    for (const path of DENTAL_PATHS) {
      expect(publicPaths).toContain(path);
      expect(sitemapPaths).not.toContain(path);
    }
  });

  it('are noindex while not live, with the brief’s implants title', () => {
    expect(dentalHubMetadata().robots).toEqual({ index: false, follow: true });
    const implants = dentalPageMetadata('dental-implants-cancun');
    expect(implants.robots).toEqual({ index: false, follow: true });
    expect(implants.title).toEqual({
      absolute: 'Dental Implants in Cancún: What’s Included, Warranty & Aftercare | MyHealth Haven',
    });
  });

  it('describe each page as a MedicalWebPage with a breadcrumb and the Organization @id, no placeholder reviewer and no prices', () => {
    for (const page of DENTAL_PROCEDURE_PAGES) {
      const [webPage, breadcrumb] = dentalPageSchemas(page.slug);
      expect(webPage['@type']).toBe('MedicalWebPage');
      expect(webPage.reviewedBy).toBeUndefined();
      expect(webPage.publisher).toEqual({ '@id': ORGANIZATION_ID });
      expect(breadcrumb['@type']).toBe('BreadcrumbList');
      expect(breadcrumb.itemListElement).toHaveLength(3);
      const json = JSON.stringify([webPage, breadcrumb]);
      expect(json).not.toMatch(/offers|priceRange|"price"|\$\d/);
    }
  });

  it('carry no prices and no placeholders in their copy', () => {
    const json = JSON.stringify(DENTAL);
    expect(json).not.toMatch(/\$\s?\d|\bUSD\b|\bMXN\b|from \$|\d+\s?%/i);
    expect(json).not.toMatch(/TO CONFIRM/);
  });

  it('have every visible line in English and Spanish', () => {
    const missing = [];
    const walk = (value, path) => {
      if (Array.isArray(value)) return value.forEach((item, i) => walk(item, `${path}[${i}]`));
      if (!value || typeof value !== 'object') return undefined;
      if ('en' in value || 'es' in value) {
        if (!value.en?.trim() || !value.es?.trim()) missing.push(path);
        return undefined;
      }
      return Object.entries(value).forEach(([key, item]) => walk(item, `${path}.${key}`));
    };
    walk(DENTAL, 'dental');
    expect(missing).toEqual([]);
  });

  it('preselect a catalog procedure on every page', () => {
    for (const page of DENTAL_PROCEDURE_PAGES) {
      expect(resolveProcedureParam(page.procedure), page.slug).not.toBe('');
    }
    expect(resolveProcedureParam('all-on-4')).toBe('All-on-4');
  });
});
