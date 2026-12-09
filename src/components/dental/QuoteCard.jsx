'use client';

import { cls } from '@/components/paper/paperStyles';
import EstimateForm from '@/components/estimate-paper/EstimateForm';
import { DENTAL_UI } from '@/data/dentalPages';
import { useDentalText } from './useDentalText';

/*
 * The quote form on a dental page: the shared EstimateForm on its note-paper
 * card, under a short heading, with the procedure already chosen, and a line
 * on what happens after you send it. The generate_lead event, the source
 * fields and the checks all come from EstimateForm.
 */
export default function QuoteCard({ id, title, procedure, submitLabel, idPrefix }) {
  const { tx } = useDentalText();
  const headingId = `${id}-title`;
  const [nextLabel, ...nextRest] = tx(DENTAL_UI.whatNext).split(': ');
  return (
    <div id={id} className='hh-quote hp-est-card'>
      <div className='px-5 pt-6 sm:px-8 sm:pt-8 xl:px-10 xl:pt-9'>
        <h2 id={headingId} className={cls.h3}>
          {title}
        </h2>
        <p className={`${cls.body} mt-1.5`}>{tx(DENTAL_UI.quoteSubtitle)}</p>
      </div>
      <EstimateForm
        idPrefix={idPrefix}
        labelledBy={headingId}
        presetProcedure={procedure}
        submitLabel={submitLabel}
        className='hp-form hp-est px-5 pb-4 pt-5 sm:px-8 sm:pb-5 xl:px-10 xl:pb-6'
      />
      <p className={`${cls.body} mb-0 px-5 pb-6 text-[0.9375rem] sm:px-8 sm:pb-8 xl:px-10 xl:pb-9`}>
        <strong className='font-semibold text-[#1b4560]'>{nextLabel}:</strong> {nextRest.join(': ')}
      </p>
    </div>
  );
}
