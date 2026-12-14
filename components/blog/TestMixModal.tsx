'use client';

import React, { useEffect, useRef, useState } from 'react';

export const WEB3FORMS_ACCESS_KEY = 'a73841c5-00b2-4351-9783-404ac2866bbd';

export type ServiceKey = 'test' | 'mix' | 'tracking' | 'both' | 'other';

const SERVICES: Record<'da' | 'en', [ServiceKey, string][]> = {
  da: [['test', 'Gratis test-mix'], ['mix', 'Mix'], ['tracking', 'Indspilning'], ['both', 'Indspilning og mix'], ['other', 'Andet']],
  en: [['test', 'Free test mix'], ['mix', 'Mix'], ['tracking', 'Recording'], ['both', 'Recording and mix'], ['other', 'Other']],
};

interface TestMixModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang?: 'da' | 'en';
  defaultService?: ServiceKey;
}

/** The homepage contact form in a dialog, used on the blog and landing pages.
 *  Sends to Web3Forms and fires the GA4 `generate_lead` conversion on success. */
export default function TestMixModal({ isOpen, onClose, lang = 'da', defaultService = 'test' }: TestMixModalProps) {
  const isDa = lang === 'da';
  const [service, setService] = useState<ServiceKey>(defaultService);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setService(defaultService); }, [defaultService, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    boxRef.current?.querySelector<HTMLElement>('input[type="text"]')?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      prev?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const label = (k: ServiceKey) => SERVICES[lang].find(([key]) => key === k)?.[1] ?? k;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const v = (name: string) => ((form.elements.namedItem(name) as HTMLInputElement | null)?.value || '').trim();
    const name = v('name'), band = v('band'), email = v('email');
    setError(null);
    setLoading(true);
    const payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `Ny henvendelse fra FD Sound Labs (${isDa ? 'blog/landingsside' : 'blog/landing page EN'}): ${name}${band ? ' / ' + band : ''}`,
      from_name: 'FD Sound Labs Website (Blog)',
      to_email: 'dinesenfrederik@gmail.com',
      name, band, email,
      service: label(service),
      musicReferenceLink: v('link'),
      message: v('notes'),
      page: typeof window !== 'undefined' ? window.location.pathname : '',
    };
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Submission failed');
      try {
        const w = window as unknown as { gtag?: (...a: unknown[]) => void; va?: (...a: unknown[]) => void };
        w.gtag?.('event', 'generate_lead', { event_category: 'Contact Form', event_label: payload.service, service: payload.service, value: 1 });
        w.va?.('event', { name: 'lead_inquiry', data: { service: payload.service } });
      } catch (err) { console.warn('[Analytics]', err); }
      setSentTo(email);
    } catch (err) {
      console.error('[Web3Forms]', err);
      setError(isDa
        ? 'Beskeden kunne ikke sendes lige nu. Prøv igen, eller skriv direkte til dinesenfrederik@gmail.com.'
        : 'The message could not be sent right now. Please try again, or email dinesenfrederik@gmail.com directly.');
    } finally {
      setLoading(false);
    }
  };

  const opt = <span className="opt">{isDa ? '(valgfrit)' : '(optional)'}</span>;

  return (
    <div className="modal" onClick={onClose}>
      <div
        className="modal-box"
        ref={boxRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tm-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label={isDa ? 'Luk' : 'Close'}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2l12 12M14 2L2 14" stroke="#ECEAE4" strokeWidth="2" /></svg>
        </button>

        {sentTo ? (
          <div className="form-success" role="status">
            <h3 id="tm-title">{isDa ? 'Tak, din besked er sendt' : 'Thanks, your message is on its way'}</h3>
            <p>
              {isDa ? 'Jeg vender tilbage til ' : 'I’ll get back to you at '}
              <strong>{sentTo}</strong>
              {isDa ? ' inden for 24 timer.' : ' within 24 hours.'}
            </p>
            <button type="button" className="btn btn-line" onClick={onClose}>{isDa ? 'Luk' : 'Close'}</button>
          </div>
        ) : (
          <>
            <h2 id="tm-title">{isDa ? 'Skal vi arbejde med jeres musik?' : 'Shall we work on your music?'}</h2>
            <p>
              {isDa
                ? 'Skriv et par linjer om projektet. Jeg svarer inden for 24 timer, og I behøver ikke sende filer endnu.'
                : 'Write a few lines about the project. I reply within 24 hours, and you don’t need to send files yet.'}
            </p>
            <form onSubmit={handleSubmit} noValidate>
              <fieldset>
                <legend>{isDa ? 'Hvad har I brug for?' : 'What do you need?'}</legend>
                <div className="choice">
                  {SERVICES[lang].map(([key, text]) => (
                    <React.Fragment key={key}>
                      <input type="radio" name="service" id={`tm-${key}`} value={key} checked={service === key} onChange={() => setService(key)} />
                      <label htmlFor={`tm-${key}`}>{text}</label>
                    </React.Fragment>
                  ))}
                </div>
              </fieldset>
              <div className="row2">
                <div><label htmlFor="tm-name">{isDa ? 'Navn' : 'Name'}</label><input type="text" id="tm-name" name="name" autoComplete="name" required /></div>
                <div><label htmlFor="tm-email">Email</label><input type="email" id="tm-email" name="email" autoComplete="email" required /></div>
              </div>
              <div className="row2">
                <div><label htmlFor="tm-band">{isDa ? 'Band eller projekt' : 'Band or project'} {opt}</label><input type="text" id="tm-band" name="band" /></div>
                <div><label htmlFor="tm-link">{isDa ? 'Link til jeres musik' : 'Link to your music'} {opt}</label><input type="text" inputMode="url" id="tm-link" name="link" placeholder="Spotify, SoundCloud, Drive …" /></div>
              </div>
              <div>
                <label htmlFor="tm-notes">{isDa ? 'Om projektet' : 'About the project'} {opt}</label>
                <textarea id="tm-notes" name="notes" placeholder={isDa ? 'Antal sange, genre, referencebands og evt. tidsplan' : 'Number of songs, genre, reference bands and timeline'} />
              </div>
              {error && <p className="form-error" role="alert">{error}</p>}
              <div>
                <button className="btn btn-rec" type="submit" disabled={loading}>
                  {loading ? (isDa ? 'Sender…' : 'Sending…') : isDa ? 'Send henvendelse' : 'Send message'}
                </button>
              </div>
              <p className="privacy">
                {isDa ? 'Jeg bruger kun dine oplysninger til at svare dig. ' : 'I only use your details to reply to you. '}
                <a href={isDa ? '/terms.html' : '/terms.html?lang=en'}>{isDa ? 'Handels- og privatlivsbetingelser' : 'Terms and privacy policy'}</a>
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
