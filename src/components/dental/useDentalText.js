'use client';

import { useLanguage } from '@/context/LanguageContext';

/*
 * The dental pages' copy is { en, es } (src/data/dentalPages.js). tx picks the
 * site's current language; anything that isn't an { en, es } pair passes
 * through unchanged.
 */
export function useDentalText() {
  const { language } = useLanguage();
  const lang = language === 'es' ? 'es' : 'en';
  const tx = (value) =>
    value && typeof value === 'object' && 'en' in value ? (value[lang] ?? value.en) : value;
  return { lang, tx };
}
