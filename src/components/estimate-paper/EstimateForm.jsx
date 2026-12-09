'use client';
import React, { useEffect, useMemo, useState } from 'react';
import { CircularProgress } from '@mui/material';
import { Mail } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { CITIES_BY_STATE } from '@/data/usLocations';
import { useProcedures } from '@/lib/useProcedures';
import { isValidEmail, isValidPhone, sanitizePhone } from '@/lib/validation';
import {
  ATTRIBUTION_FIELDS,
  captureAttribution,
  getAttribution,
  pushLeadEvent,
} from '@/lib/leadTracking';
import { resolveProcedureParam, takeProcedureFromUrl } from '@/lib/procedureParam';
import HoneypotField from '@/components/estimate/HoneypotField';
import { cls } from '@/components/paper/paperStyles';
import {
  PaperNameField,
  PaperPhoneField,
  PaperEmailField,
  PaperLocationFields,
  PaperProcedureField,
} from '@/components/estimate-paper/PaperFields';
import {
  ErrorSlip,
  SuccessNote,
  Disclaimer,
} from '@/components/estimate-paper/PaperSubmitFeedback';

const OTHER_PROCEDURE_OPTION = '__other_procedure__';

const emptyForm = (procedure = '') => ({
  name: '',
  email: '',
  phone: '',
  city: '',
  state: '',
  procedure,
  procedureOther: '',
  website: '',
});

const emptyAttribution = () => Object.fromEntries(ATTRIBUTION_FIELDS.map((field) => [field, '']));

/*
 * The quote form, usable on any page: /estimate wraps it in its paper sheet,
 * the dental pages place it beside their content.
 *
 * - presetProcedure: a catalog procedure (slug, procedure_id or name) chosen
 *   before the visitor touches the form; it stays editable.
 * - procedureFromUrl: read /estimate?procedure=... (then take it out of the
 *   address bar, so analytics never see it).
 * - idPrefix: field ids, so two forms can share a page.
 *
 * On an accepted request it pushes { event: 'generate_lead' } to the
 * dataLayer and nothing else (pushLeadEvent), then shows the success note.
 * The visitor's source (landing page, UTM tags, gclid) rides in hidden fields
 * to the lead email only.
 */
const EstimateForm = ({
  idPrefix = 'estimate',
  labelledBy,
  presetProcedure = '',
  procedureFromUrl = false,
  submitLabel,
  className = 'hp-form hp-est hp-est-card px-5 pb-6 pt-6 sm:px-8 sm:pb-8 sm:pt-8 xl:px-10 xl:pb-9 xl:pt-10',
}) => {
  const { t, language } = useLanguage();
  const { procedures: allProcedures } = useProcedures();
  const isSpanish = language === 'es';

  const procedureSearchPlaceholder = isSpanish
    ? 'Busque y seleccione un procedimiento'
    : 'Search and select a procedure';
  const procedureNoOptionsLabel = isSpanish
    ? 'No hay procedimientos coincidentes'
    : 'No matching procedures';
  const procedureOtherLabel = isSpanish ? 'Otro (especifique)' : 'Other (please specify)';
  const procedureOtherPlaceholder = isSpanish
    ? 'Describa el procedimiento que le interesa...'
    : 'Please describe the procedure you are interested in...';
  const procedureRequiredError = isSpanish
    ? 'Seleccione un procedimiento o elija Otro y escriba los detalles.'
    : 'Please select a procedure or choose Other and provide details.';
  const phoneInvalidError = isSpanish
    ? 'Ingrese un numero de telefono valido (solo numeros y un "+" opcional al inicio).'
    : 'Please enter a valid phone number (numbers and an optional leading "+").';
  const emailInvalidError = isSpanish
    ? 'Ingrese un correo electronico valido (ejemplo: nombre@dominio.com).'
    : 'Please enter a valid email address (example: name@domain.com).';
  const emailUnverifiedError = isSpanish
    ? 'No pudimos verificar ese correo electronico. Intente con una direccion real y activa.'
    : 'We could not verify that email address. Please use a real, active inbox.';
  const privacyNoteIntro = isSpanish
    ? 'Comparta solo una breve descripcion del procedimiento que le interesa. No incluya registros medicos sensibles ni su historial de salud detallado. Consulte nuestra '
    : 'Please share only a brief description of the procedure you are interested in. Do not include sensitive medical records or detailed health history. See our ';
  const privacyLinkLabel = isSpanish ? 'Politica de Privacidad' : 'Privacy Policy';

  /* the preset is a catalog name, resolved the same way as the URL value */
  const presetName = useMemo(() => resolveProcedureParam(presetProcedure), [presetProcedure]);

  const [formData, setFormData] = useState(() => emptyForm(presetName));
  const [attribution, setAttribution] = useState(emptyAttribution);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('idle');
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    /* the layout records the landing page too, but a child's effect runs
       first: capture here as well (it is idempotent), then read it */
    captureAttribution();
    setAttribution(getAttribution());

    if (!procedureFromUrl) return;
    const fromUrl = takeProcedureFromUrl();
    if (fromUrl) setFormData((prev) => ({ ...prev, procedure: fromUrl, procedureOther: '' }));
  }, [procedureFromUrl]);

  const availableCities = useMemo(() => {
    if (!formData.state) return [];
    return CITIES_BY_STATE[formData.state] || ['Other'];
  }, [formData.state]);

  const procedureOptions = useMemo(() => {
    const uniqueProcedureNames = new Set();

    for (const item of allProcedures) {
      const name = String(item?.procedure_name || '').trim();
      if (name) uniqueProcedureNames.add(name);
    }

    const sortedNames = Array.from(uniqueProcedureNames).sort((a, b) => a.localeCompare(b));
    return [...sortedNames, OTHER_PROCEDURE_OPTION];
  }, [allProcedures]);

  const isOtherProcedureSelected = formData.procedure === OTHER_PROCEDURE_OPTION;
  const procedureSubmissionValue = isOtherProcedureSelected
    ? formData.procedureOther.trim()
    : formData.procedure.trim();

  const handleChange = (e) => {
    const { name, value } = e.target;
    let nextValue = value;

    if (name === 'phone') {
      nextValue = sanitizePhone(value);
    }

    if (submitStatus !== 'idle') {
      setSubmitStatus('idle');
      setSubmitError('');
    }

    setFormData((prev) => ({
      ...prev,
      ...(name === 'state' ? { city: '' } : {}),
      [name]: nextValue,
    }));
  };

  const handleProcedureSelect = (_event, value) => {
    if (submitStatus !== 'idle') {
      setSubmitStatus('idle');
      setSubmitError('');
    }

    setFormData((prev) => ({
      ...prev,
      procedure: value || '',
      ...(value === OTHER_PROCEDURE_OPTION ? {} : { procedureOther: '' }),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    if (!procedureSubmissionValue) {
      setSubmitStatus('error');
      setSubmitError(procedureRequiredError);
      return;
    }

    if (!isValidPhone(formData.phone)) {
      setSubmitStatus('error');
      setSubmitError(phoneInvalidError);
      return;
    }

    if (!isValidEmail(formData.email)) {
      setSubmitStatus('error');
      setSubmitError(emailInvalidError);
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setSubmitError('');

    try {
      const response = await fetch('/api/estimate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          procedure: procedureSubmissionValue,
          language: language || 'en',
          ...attribution,
        }),
      });
      const responseBody = await response.json().catch(() => null);

      if (!response.ok) {
        if (response.status === 429) {
          throw new Error(t('estimatePage.feedback.rateLimit'));
        }
        if (responseBody?.code === 'EMAIL_VERIFICATION_FAILED') {
          throw new Error(emailUnverifiedError);
        }
        if (Array.isArray(responseBody?.details) && responseBody.details.length > 0) {
          throw new Error(responseBody.details[0]);
        }
        if (typeof responseBody?.error === 'string' && responseBody.error.trim().length > 0) {
          throw new Error(responseBody.error);
        }
        throw new Error(t('estimatePage.feedback.error'));
      }

      setFormData(emptyForm(presetName));
      setSubmitStatus('success');
      /* the event carries no personal or health details: just its name */
      pushLeadEvent();
    } catch (error) {
      setSubmitStatus('error');
      setSubmitError(error.message || t('estimatePage.feedback.error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  /*
   * Where a failed check shows: an error that belongs to one field is shown on
   * that field, any other error in a slip under the button. attempt counts
   * submits, so the same error is brought back into view on a repeat submit.
   */
  const [attempt, setAttempt] = useState(0);
  const onFormSubmit = (e) => {
    setAttempt((n) => n + 1);
    handleSubmit(e);
  };
  let fieldWithError = null;
  if (submitStatus === 'error') {
    if (submitError === procedureRequiredError) fieldWithError = 'procedure';
    else if (submitError === phoneInvalidError) fieldWithError = 'phone';
    else if (submitError === emailInvalidError || submitError === emailUnverifiedError)
      fieldWithError = 'email';
  }
  const errorFor = (field) => (fieldWithError === field ? submitError : '');
  const sendAnotherLabel = isSpanish ? 'Enviar otra solicitud' : 'Send another request';
  const sendAnother = () => {
    setSubmitStatus('idle');
    setSubmitError('');
  };

  return (
    <form onSubmit={onFormSubmit} aria-labelledby={labelledBy} className={className}>
      <HoneypotField value={formData.website} onChange={handleChange} />
      {ATTRIBUTION_FIELDS.map((field) => (
        <input key={field} type='hidden' name={field} value={attribution[field]} />
      ))}
      {submitStatus === 'success' ? (
        <SuccessNote idPrefix={idPrefix} againLabel={sendAnotherLabel} onAgain={sendAnother} />
      ) : (
        <>
          <div className='hp-est-fields'>
            <div className='hp-est-grid'>
              <PaperNameField
                idPrefix={idPrefix}
                value={formData.name}
                onChange={handleChange}
                label={t('estimatePage.form.name')}
              />

              <PaperPhoneField
                idPrefix={idPrefix}
                value={formData.phone}
                onChange={handleChange}
                label={t('estimatePage.form.phone')}
                hint={phoneInvalidError}
                error={errorFor('phone')}
                attempt={attempt}
              />

              <PaperEmailField
                idPrefix={idPrefix}
                value={formData.email}
                onChange={handleChange}
                label={t('estimatePage.form.email')}
                error={errorFor('email')}
                attempt={attempt}
              />

              <PaperLocationFields
                idPrefix={idPrefix}
                state={formData.state}
                city={formData.city}
                onStateChange={handleChange}
                onCityChange={handleChange}
                availableCities={availableCities}
                t={t}
              />

              <PaperProcedureField
                idPrefix={idPrefix}
                procedure={formData.procedure}
                procedureOther={formData.procedureOther}
                onProcedureChange={handleProcedureSelect}
                onProcedureOtherChange={handleChange}
                procedureOptions={procedureOptions}
                procedureSearchPlaceholder={procedureSearchPlaceholder}
                procedureNoOptionsLabel={procedureNoOptionsLabel}
                procedureOtherLabel={procedureOtherLabel}
                procedureOtherPlaceholder={procedureOtherPlaceholder}
                label={t('estimatePage.form.procedure')}
                error={errorFor('procedure')}
                attempt={attempt}
              />
            </div>
          </div>

          <p className='mb-0 mt-5 max-w-[36rem] text-[0.875rem] leading-[1.6] text-[#3f5868]'>
            {privacyNoteIntro}
            <a
              href='/privacy'
              className='font-medium text-[#00695c] underline decoration-[rgba(0,105,92,0.45)] underline-offset-2 hover:decoration-[#00695c]'
            >
              {privacyLinkLabel}
            </a>
            .
          </p>

          <button
            type='submit'
            disabled={isSubmitting}
            className={`${cls.btnPrimary} hp-est-submit mt-6 min-h-[56px]`}
          >
            {isSubmitting ? (
              <CircularProgress size={18} color='inherit' />
            ) : (
              <Mail aria-hidden='true' className='size-5' />
            )}
            {isSubmitting
              ? t('estimatePage.form.submitting')
              : submitLabel || t('estimatePage.form.submit')}
          </button>

          {submitStatus === 'error' && !fieldWithError ? (
            <ErrorSlip message={submitError} attempt={attempt} />
          ) : null}
        </>
      )}

      <Disclaimer />
    </form>
  );
};

export default EstimateForm;
