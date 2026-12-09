'use client';

import { useLanguage } from '@/context/LanguageContext';
import { cls } from '@/components/paper/paperStyles';
import EstimateForm from '@/components/estimate-paper/EstimateForm';

/*
 * The quote form on a dental page: the shared EstimateForm on its note-paper
 * card, under a short heading, with the procedure already chosen. The
 * generate_lead event, the source fields and the checks all come from
 * EstimateForm.
 */
export default function QuoteCard({ id, title, procedure, submitLabel, idPrefix }) {
  const { t } = useLanguage();
  const headingId = `${id}-title`;
  return (
    <div id={id} className='hh-quote hp-est-card'>
      <div className='px-5 pt-6 sm:px-8 sm:pt-8 xl:px-10 xl:pt-9'>
        <h2 id={headingId} className={cls.h3}>
          {title}
        </h2>
        <p className={`${cls.body} mt-1.5`}>{t('estimatePage.subtitle')}</p>
      </div>
      <EstimateForm
        idPrefix={idPrefix}
        labelledBy={headingId}
        presetProcedure={procedure}
        submitLabel={submitLabel}
        className='hp-form hp-est px-5 pb-6 pt-5 sm:px-8 sm:pb-8 xl:px-10 xl:pb-9'
      />
    </div>
  );
}
