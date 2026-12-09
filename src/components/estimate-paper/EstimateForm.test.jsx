import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LanguageProvider } from '@/context/LanguageContext';
import EstimateForm from './EstimateForm';

const renderForm = (props = {}) =>
  render(
    <LanguageProvider>
      <EstimateForm labelledBy='t' {...props} />
    </LanguageProvider>
  );

const fill = (id, value) =>
  fireEvent.change(document.getElementById(id), { target: { name: id.split('-').pop(), value } });

beforeEach(() => {
  /* the same in-memory localStorage as LanguageContext.test.jsx */
  let store = { appLanguage: 'en' };
  Object.defineProperty(window, 'localStorage', {
    configurable: true,
    value: {
      getItem: vi.fn((key) => store[key] ?? null),
      setItem: vi.fn((key, value) => {
        store[key] = String(value);
      }),
      removeItem: vi.fn((key) => {
        delete store[key];
      }),
      clear: vi.fn(() => {
        store = {};
      }),
    },
  });
  /* jsdom has neither: the success and error notes scroll into view */
  window.matchMedia = vi.fn(() => ({
    matches: true,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
  Element.prototype.scrollIntoView = vi.fn();
  window.sessionStorage.clear();
  delete window.dataLayer;
  window.history.replaceState(null, '', '/');
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('EstimateForm', () => {
  it('preselects a preset procedure', () => {
    renderForm({ presetProcedure: 'dental-implants', idPrefix: 'dental' });
    expect(document.getElementById('dental-procedure')).toHaveValue('Implants/grafting');
  });

  it('takes ?procedure= from the address and removes it', async () => {
    window.history.replaceState(null, '', '/estimate?procedure=veneers&utm_source=google');
    renderForm({ procedureFromUrl: true });
    await waitFor(() =>
      expect(document.getElementById('estimate-procedure')).toHaveValue('Veneers')
    );
    expect(window.location.search).toBe('?utm_source=google');
  });

  it('on success pushes only generate_lead and sends the source fields to the API', async () => {
    window.history.replaceState(null, '', '/dental?utm_source=google&utm_medium=cpc&gclid=Cj0_1');
    global.fetch = vi.fn(async () => ({ ok: true, status: 200, json: async () => ({ ok: true }) }));
    renderForm({ presetProcedure: 'dental-implants' });

    fill('estimate-name', 'Jane Doe');
    fill('estimate-phone', '+12145550100');
    fill('estimate-email', 'jane@example.com');
    fireEvent.submit(document.querySelector('form'));

    await waitFor(() => expect(window.dataLayer).toEqual([{ event: 'generate_lead' }]));
    expect(screen.getByRole('alert')).toBeInTheDocument();

    const body = JSON.parse(global.fetch.mock.calls[0][1].body);
    expect(body).toMatchObject({
      name: 'Jane Doe',
      procedure: 'Implants/grafting',
      landing_page: '/dental',
      utm_source: 'google',
      utm_medium: 'cpc',
      gclid: 'Cj0_1',
    });

    const pushed = JSON.stringify(window.dataLayer);
    for (const value of ['Jane', 'jane@example.com', '2145550100', 'Implants', 'google']) {
      expect(pushed).not.toContain(value);
    }
  });

  it('pushes nothing when the request fails', async () => {
    global.fetch = vi.fn(async () => ({
      ok: false,
      status: 502,
      json: async () => ({ error: 'Failed to deliver submission email' }),
    }));
    renderForm({ presetProcedure: 'veneers' });
    fill('estimate-name', 'Jane Doe');
    fill('estimate-phone', '+12145550100');
    fill('estimate-email', 'jane@example.com');
    fireEvent.submit(document.querySelector('form'));

    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Failed to deliver'));
    expect(window.dataLayer).toBeUndefined();
  });
});
