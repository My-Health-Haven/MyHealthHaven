'use client';
import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import PaperPage from '@/components/paper/PaperPage';
import FormSheet from '@/components/estimate-paper/FormSheet';
import EstimateForm from '@/components/estimate-paper/EstimateForm';

const Estimate = () => {
  const { t, language } = useLanguage();
  const isSpanish = language === 'es';

  /* the title's last two words carry the felt underline on their own line */
  const titleWords = t('estimatePage.title').trim().split(/\s+/);
  const titleHead = titleWords.length > 2 ? titleWords.slice(0, -2).join(' ') : '';
  const titleTail = titleWords.length > 2 ? titleWords.slice(-2).join(' ') : titleWords.join(' ');
  const frameAlt = isSpanish
    ? 'Ilustración de la película de MyHealth Haven: un puente de atención une la casa de la paciente con una clínica en México.'
    : "Illustration from the MyHealth Haven film: a bridge of care joins the patient's home to a clinic in Mexico.";

  /*
   * Paper world (branch redesign/without-the-maze-hero): the form lies on a
   * sheet of note paper beside the title, the care-bridge frame from the film under
   * the title (after the form on a phone). The form itself (state, checks,
   * honeypot, submit, lead event) lives in EstimateForm, shared with the dental
   * pages; here it also takes ?procedure= from the address.
   */
  return (
    <PaperPage>
      <FormSheet
        id='estimate-title'
        layout='side'
        title={titleHead}
        emphasis={titleTail}
        sub={t('estimatePage.subtitle')}
        frame={{ src: '/pages/travel-road.webp', alt: frameAlt }}
        frameSizes='(min-width: 1024px) 560px, (min-width: 768px) 704px, 100vw'
      >
        <EstimateForm labelledBy='estimate-title' procedureFromUrl />
      </FormSheet>
    </PaperPage>
  );
};

export default Estimate;
