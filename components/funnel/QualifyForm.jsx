'use client';
import { useState, useEffect, useRef } from 'react';
import { Phone, Loader2, ShieldCheck, ArrowLeft } from 'lucide-react';
import config from '../../lib/config';
import { DEFAULT_FUNNEL_SLUG } from '../../lib/funnels';
import { inServiceArea } from '../../lib/serviceArea';
import { pushDataLayer } from './tracking';

// Qualifying form for the Facebook funnel. One question per screen. Visitors
// outside the service area, renters and mobile homes get a polite stop screen
// and are never sent to GHL or counted as a Meta Lead (Brandon, 2026-12-07).
// The same rules are checked again server-side in /api/funnel-lead.

const nashville = config.locations.nashville;

const ATTRIBUTION_KEYS = [
  'gclid', 'wbraid', 'gbraid', 'fbclid',
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
];

// `value`s for need and timeline must match the GHL option lists (see the API route).
const QUESTIONS = [
  {
    key: 'ownsHome',
    title: 'Do you own the home?',
    options: [
      { label: 'Yes, I own it', value: 'yes' },
      { label: 'No, I rent', value: 'no', stop: 'renter' },
    ],
  },
  {
    key: 'homeType',
    title: 'What kind of home is it?',
    options: [
      { label: 'House', value: 'House' },
      { label: 'Townhome or condo', value: 'Townhome or condo' },
      { label: 'Mobile or manufactured home', value: 'Mobile or manufactured home', stop: 'mobile-home' },
      { label: 'Commercial building', value: 'Commercial building' },
    ],
  },
  {
    key: 'projectType',
    title: 'What do you need?',
    options: [
      { label: 'Roof replacement', value: 'Roof Replacement' },
      { label: 'Repair or a leak', value: 'Roof Repair' },
      { label: 'Storm damage', value: 'Storm Damage' },
      { label: "Not sure, I'd like an inspection", value: "I'm Not Sure" },
    ],
  },
  {
    key: 'roofAge',
    title: 'About how old is the roof?',
    options: [
      { label: 'Under 10 years', value: 'Under 10 years' },
      { label: '10 to 15 years', value: '10 to 15 years' },
      { label: '15 to 20 years', value: '15 to 20 years' },
      { label: 'Over 20 years', value: 'Over 20 years' },
      { label: 'Not sure', value: 'Not sure' },
    ],
  },
  {
    key: 'timeline',
    title: 'When do you want it done?',
    options: [
      { label: 'As soon as possible', value: 'As soon as possible — Emergency' },
      { label: 'Within 30 days', value: 'Within 1 month' },
      { label: 'In 1 to 3 months', value: 'Within 1–3 months' },
      { label: 'Just getting prices', value: 'Just getting pricing / Planning ahead' },
    ],
  },
];

const STOP_COPY = {
  'out-of-area': {
    title: "We don't serve your area yet",
    body: 'Right now our crews work in Nashville and the counties around it. We would rather tell you now than waste your time. Thanks for looking us up.',
  },
  renter: {
    title: 'We need to hear from the owner',
    body: 'A roof inspection and estimate has to be approved by the person who owns the home. If you rent, please pass this page along to your landlord.',
  },
  'mobile-home': {
    title: "We don't work on mobile homes",
    body: "Our crews don't install roofs on mobile or manufactured homes, so we wouldn't be the right fit for this one. Thanks for understanding.",
  },
};

// Steps: 0 = ZIP, 1..5 = QUESTIONS, 6 = address, 7 = contact.
const ADDRESS_STEP = QUESTIONS.length + 1;
const CONTACT_STEP = QUESTIONS.length + 2;
const TOTAL_STEPS = CONTACT_STEP + 1;

function thankYouPath(slug) {
  if (window.location.pathname.startsWith('/lp/')) return `/lp/${slug}/thank-you`;
  return slug === DEFAULT_FUNNEL_SLUG ? '/thank-you' : `/${slug}/thank-you`;
}

export default function QualifyForm({ id = 'quote-form', funnelSlug, heading, subheading, submitLabel }) {
  const [step, setStep] = useState(0);
  const [stopped, setStopped] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [fields, setFields] = useState({
    zip: '', ownsHome: '', homeType: '', projectType: '', roofAge: '', timeline: '',
    address: '', name: '', phone: '', email: '', company: '', smsConsent: false,
  });
  const attribution = useRef({});
  const startedRef = useRef(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const captured = {};
    ATTRIBUTION_KEYS.forEach(key => {
      const value = params.get(key);
      if (value) captured[key] = value;
    });
    attribution.current = { ...captured, landingPage: window.location.href };
  }, []);

  const track = (event, data = {}) => pushDataLayer(event, { funnel_slug: funnelSlug, lead_source: 'funnel', ...data });

  const set = (key, value) => {
    setFields(prev => ({ ...prev, [key]: value }));
    setError('');
    if (!startedRef.current) {
      startedRef.current = true;
      track('funnel_form_start');
    }
  };

  const goTo = next => {
    setError('');
    setStep(next);
    track('funnel_qualify_step', { step: next + 1 });
    // Reaching the contact step is the same milestone as step 2 of the older forms.
    if (next === CONTACT_STEP) track('funnel_form_step', { step: 2 });
  };

  const stop = reason => {
    setStopped(reason);
    track('funnel_disqualified', { reason });
  };

  const submitZip = e => {
    e.preventDefault();
    if (fields.zip.length !== 5) return setError('Please enter your 5-digit ZIP code.');
    if (!inServiceArea(fields.zip)) return stop('out-of-area');
    goTo(1);
  };

  const pick = (question, option) => {
    set(question.key, option.value);
    // The answer itself (no personal details) so PostHog can show who drops where.
    track('funnel_qualify_answer', { question: question.key, answer: option.value });
    if (option.stop) return stop(option.stop);
    goTo(step + 1);
  };

  const submitAddress = e => {
    e.preventDefault();
    const address = fields.address.trim();
    if (address.length < 5 || !/\d/.test(address) || !/[a-z]/i.test(address)) {
      return setError('Please enter the street address, like 123 Main St.');
    }
    goTo(CONTACT_STEP);
  };

  const submitLead = async e => {
    e.preventDefault();
    if (fields.name.trim().split(/\s+/).length < 2) return setError('Please enter your first and last name.');
    const digits = fields.phone.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
    // A real US number: 10 digits, area code and exchange can't start with 0 or 1.
    if (!/^[2-9]\d{2}[2-9]\d{6}$/.test(digits)) return setError('Please enter a valid 10-digit phone number.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) return setError('Please enter a valid email address.');

    setSubmitting(true);
    setError('');
    const metaEventId = window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    try {
      window.sessionStorage.setItem('metaLeadEventId', metaEventId);
    } catch {}
    try {
      const res = await fetch('/api/funnel-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...fields, ...attribution.current, funnelSlug, leadSource: 'funnel', market: 'nashville',
          pagePath: window.location.pathname, metaEventId,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error('lead not accepted');
      window.location.assign(thankYouPath(funnelSlug));
    } catch {
      setSubmitting(false);
      try {
        window.sessionStorage.removeItem('metaLeadEventId');
      } catch {}
      track('funnel_form_error');
      setError(`Something went wrong on our end. Please call us at ${nashville.phone} and we'll take care of you right away.`);
    }
  };

  const inputClass =
    'w-full rounded-lg border-2 border-slate-200 px-4 py-3.5 text-text-dark text-base placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition';
  const labelClass = 'block text-sm font-semibold text-text-dark mb-1.5';
  const buttonClass =
    'w-full rounded-lg bg-red-600 hover:bg-red-700 disabled:opacity-70 disabled:cursor-not-allowed text-white font-extrabold text-lg py-4 transition shadow-lg flex items-center justify-center gap-2';
  const question = step >= 1 && step <= QUESTIONS.length ? QUESTIONS[step - 1] : null;

  return (
    <div id={id} className="scroll-mt-32 bg-white rounded-2xl shadow-2xl ring-1 ring-black/5 overflow-hidden text-left">
      <div className="bg-primary px-5 py-4 sm:px-6 text-center">
        <p className="text-white font-extrabold text-xl leading-tight">{heading || 'Get Your Free Roof Inspection'}</p>
        <p className="text-white/80 text-sm mt-1">{subheading || 'Free estimate · no obligation'}</p>
      </div>

      {stopped ? (
        <div className="px-6 py-8 text-center" role="status">
          <h3 className="text-xl font-extrabold text-primary mb-3">{STOP_COPY[stopped].title}</h3>
          <p className="text-text-muted leading-relaxed mb-5">{STOP_COPY[stopped].body}</p>
          <button
            type="button"
            onClick={() => { setStopped(''); setError(''); }}
            className="text-sm font-semibold text-primary underline underline-offset-2"
          >
            Picked the wrong answer? Go back
          </button>
        </div>
      ) : (
        <div className="px-6 py-5">
          <div className="mb-4">
            <div className="flex items-center justify-between text-xs font-bold text-text-muted mb-1.5">
              <span>Step {step + 1} of {TOTAL_STEPS}</span>
              {step > 0 && (
                <button type="button" onClick={() => { setError(''); setStep(step - 1); }} className="inline-flex items-center gap-1 text-primary">
                  <ArrowLeft size={13} /> Back
                </button>
              )}
            </div>
            <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
              <div className="h-full bg-red-600 transition-all duration-300" style={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }} />
            </div>
          </div>

          {step === 0 && (
            <form onSubmit={submitZip} noValidate>
              <label className="block text-lg font-extrabold text-primary mb-1" htmlFor={`${id}-zip`}>What&apos;s the ZIP code of the home?</label>
              <p className="text-text-muted text-sm mb-3">First we check that our crews work in your area.</p>
              <input
                id={`${id}-zip`} type="text" inputMode="numeric" autoComplete="postal-code" required maxLength={5}
                className={`${inputClass} mb-4 text-center text-xl font-bold tracking-widest`} placeholder="37072"
                value={fields.zip}
                onChange={e => set('zip', e.target.value.replace(/\D/g, ''))}
              />
              {error && <p className="mb-3 text-red-700 text-sm font-semibold" role="alert">{error}</p>}
              <button type="submit" className={buttonClass}>{submitLabel || 'Check My ZIP'}</button>
              <p className="mt-3 text-center text-xs font-semibold text-primary">Takes about a minute. No payment, no obligation.</p>
            </form>
          )}

          {question && (
            <fieldset>
              <legend className="text-lg font-extrabold text-primary mb-3">{question.title}</legend>
              <div className="grid gap-2.5">
                {question.options.map(option => (
                  <button
                    key={option.value} type="button" onClick={() => pick(question, option)}
                    className={`w-full rounded-lg border-2 px-4 py-3.5 text-left text-base font-semibold transition hover:border-primary hover:bg-bg-alt ${fields[question.key] === option.value ? 'border-primary bg-bg-alt text-primary' : 'border-slate-200 text-text-dark'}`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {step === ADDRESS_STEP && (
            <form onSubmit={submitAddress} noValidate>
              <label className="block text-lg font-extrabold text-primary mb-1" htmlFor={`${id}-address`}>What&apos;s the street address?</label>
              <p className="text-text-muted text-sm mb-3">So we know which roof to inspect. ZIP {fields.zip}.</p>
              <input
                id={`${id}-address`} type="text" autoComplete="street-address" required className={`${inputClass} mb-4`}
                placeholder="123 Main St"
                value={fields.address}
                onChange={e => set('address', e.target.value)}
              />
              {error && <p className="mb-3 text-red-700 text-sm font-semibold" role="alert">{error}</p>}
              <button type="submit" className={buttonClass}>Next</button>
            </form>
          )}

          {step === CONTACT_STEP && (
            <form onSubmit={submitLead} noValidate>
              <p className="text-lg font-extrabold text-primary mb-3">Good news: we serve your area. Where should we reach you?</p>
              <div className="mb-3.5">
                <label className={labelClass} htmlFor={`${id}-name`}>Full name</label>
                <input id={`${id}-name`} type="text" autoComplete="name" required className={inputClass} placeholder="Jane Smith"
                  value={fields.name} onChange={e => set('name', e.target.value)} />
              </div>
              <div className="mb-3.5">
                <label className={labelClass} htmlFor={`${id}-phone`}>Cell phone</label>
                <input id={`${id}-phone`} type="tel" autoComplete="tel" required className={inputClass} placeholder="(615) 555-0123"
                  value={fields.phone} onChange={e => set('phone', e.target.value)} />
              </div>
              <div className="mb-4">
                <label className={labelClass} htmlFor={`${id}-email`}>Email</label>
                <input id={`${id}-email`} type="email" autoComplete="email" required className={inputClass} placeholder="jane@example.com"
                  value={fields.email} onChange={e => set('email', e.target.value)} />
              </div>

              {/* Honeypot: hidden from people, filled by bots. */}
              <div aria-hidden="true" className="absolute left-[-9999px] w-px h-px overflow-hidden">
                <label htmlFor={`${id}-company`}>Company</label>
                <input id={`${id}-company`} type="text" tabIndex={-1} autoComplete="off"
                  value={fields.company} onChange={e => setFields(prev => ({ ...prev, company: e.target.value }))} />
              </div>

              {error && (
                <div className="mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3" role="alert">
                  <p className="text-red-700 text-sm font-semibold">{error}</p>
                  <a href={`tel:${nashville.phoneRaw}`} onClick={() => track('phone_call_click', { click_location: 'form_error' })}
                    className="mt-2 inline-flex items-center gap-1.5 text-red-700 font-bold underline">
                    <Phone size={14} /> {nashville.phone}
                  </a>
                </div>
              )}

              {/* A2P 10DLC consent: optional, unchecked by default, never required to submit. */}
              <div className="mb-4 flex items-start gap-3">
                <input id={`${id}-sms`} type="checkbox" className="mt-1 h-5 w-5 flex-shrink-0 rounded border-2 border-slate-300 accent-primary"
                  checked={fields.smsConsent} onChange={e => set('smsConsent', e.target.checked)} />
                <label htmlFor={`${id}-sms`} className="text-xs leading-relaxed text-text-muted">
                  I agree to receive text messages from Stellar Roofing &amp; Restorations about my roofing inquiry, estimate, and appointment. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is not a condition of purchase. See our{' '}
                  <a href="https://www.thestellarroofing.com/privacy-policy" target="_blank" rel="noopener" className="underline">Privacy Policy</a> and{' '}
                  <a href="https://www.thestellarroofing.com/terms-and-conditions" target="_blank" rel="noopener" className="underline">Terms &amp; Conditions</a>.
                </label>
              </div>

              <button type="submit" disabled={submitting} className={buttonClass}>
                {submitting ? (<><Loader2 size={20} className="animate-spin" /> Sending…</>) : 'Book My Free Inspection'}
              </button>
            </form>
          )}
        </div>
      )}

      <div className="border-t border-slate-100 px-6 py-4 flex flex-col items-center gap-1.5 text-text-muted">
        <div className="flex items-center justify-center gap-2">
          <ShieldCheck size={15} className="text-primary flex-shrink-0" />
          <span className="text-xs">Your info stays with Stellar Roofing. No spam.</span>
        </div>
        <div className="text-xs">
          <a href="https://www.thestellarroofing.com/terms-and-conditions" target="_blank" rel="noopener" className="underline hover:text-primary">Terms</a>
          <span className="mx-2" aria-hidden="true">&middot;</span>
          <a href="https://www.thestellarroofing.com/privacy-policy" target="_blank" rel="noopener" className="underline hover:text-primary">Privacy Policy</a>
        </div>
      </div>
    </div>
  );
}
