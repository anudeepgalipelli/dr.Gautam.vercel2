import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  buildMailtoAppointmentUrl,
  buildWhatsAppAppointmentUrl,
  CLINIC,
  CLINIC_SELECT_OPTIONS,
  REASON_SELECT_OPTIONS,
} from '../data/siteContent';
import {
  ArrowRightIcon,
  BriefcaseMedicalIcon,
  CalendarIcon,
  CheckIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  UserIcon,
  WhatsAppIcon,
} from './Icons';

interface AppointmentFormProps {
  variant?: 'compact' | 'full';
}

const COMPACT_INPUT_CLASS =
  'w-full rounded-lg border border-gold-200 bg-white py-3 pl-12 pr-4 text-[15px] text-ink placeholder:text-muted/75 focus:border-pine-700 focus:outline-none focus:ring-2 focus:ring-pine-100';

const FULL_INPUT_CLASS =
  'mt-2 w-full rounded-xl border border-gold-200 bg-cream/60 px-4 py-3 text-[15px] text-ink placeholder:text-muted/75 focus:border-pine-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pine-100';

export function AppointmentForm({ variant = 'compact' }: AppointmentFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [patientType, setPatientType] = useState('New Patient');
  const [clinic, setClinic] = useState('');
  const [concern, setConcern] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('Any time');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const today = new Date().toLocaleDateString('en-CA');

  const payload = {
    name,
    phone,
    clinic,
    concern: concern || undefined,
    date: date || undefined,
    patientType: variant === 'full' ? patientType : undefined,
    time: variant === 'full' ? time : undefined,
  };

  const whatsappUrl = buildWhatsAppAppointmentUrl(payload);
  const mailtoUrl = buildMailtoAppointmentUrl(payload);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '').slice(-10);
    if (!name.trim()) {
      setError('Please enter the patient’s name.');
      return;
    }
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!clinic) {
      setError('Please select a preferred clinic.');
      return;
    }
    if (!consent) {
      setError('Please accept the Privacy Policy consent checkbox to continue.');
      return;
    }

    setError('');
    setSubmitted(true);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const reset = () => {
    setName('');
    setPhone('');
    setPatientType('New Patient');
    setClinic('');
    setConcern('');
    setDate('');
    setTime('Any time');
    setConsent(false);
    setError('');
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div
        className={`overflow-hidden rounded-2xl ${
          variant === 'compact'
            ? 'bg-white shadow-[0_24px_60px_-28px_rgba(13,59,79,0.45)] ring-1 ring-sand-200'
            : 'border border-gold-200 bg-[#fffdf8] p-7 md:p-9'
        }`}
      >
        <div className={variant === 'compact' ? 'bg-gradient-to-r from-pine-900 to-pine-700 px-6 py-5 text-white' : 'pb-4'}>
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-full bg-[#1fa855] text-white">
              <CheckIcon className="size-5" />
            </span>
            <h3 className={`font-display text-lg font-bold ${variant === 'full' ? 'text-pine-950' : ''}`}>
              Appointment Request Prepared
            </h3>
          </div>
        </div>
        <div className={`space-y-4 text-sm text-ink ${variant === 'compact' ? 'p-6' : ''}`}>
          <p className="leading-relaxed text-ink/80">
            Your appointment details are ready for <strong className="text-pine-950">{clinic}</strong>. Send the pre-filled WhatsApp message or use email/phone below so the clinic team can call you to confirm.
          </p>
          <div className="flex flex-col gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1fa855] px-4 py-3 font-bold text-white transition-colors hover:bg-[#178a45]"
            >
              <WhatsAppIcon className="size-5" />
              <span>Send Request on WhatsApp</span>
            </a>
            <a
              href={mailtoUrl}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gold-200 bg-cream px-4 py-3 font-semibold text-pine-950 transition-colors hover:bg-pine-50"
            >
              <MailIcon className="size-4 text-pine-700" />
              <span>Send via Email Instead</span>
            </a>
            <a
              href={CLINIC.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gold-200 bg-white px-4 py-3 font-semibold text-pine-950 transition-colors hover:bg-pine-50"
            >
              <PhoneIcon className="size-4 text-pine-700" />
              <span>Call {CLINIC.phoneDisplay}</span>
            </a>
          </div>
          <button
            type="button"
            onClick={reset}
            className="w-full pt-1 text-center text-xs font-semibold text-pine-700 underline underline-offset-4 hover:text-pine-900"
          >
            Submit another request
          </button>
        </div>
      </div>
    );
  }

  if (variant === 'full') {
    return (
      <div className="rounded-2xl border border-gold-200 bg-[#fffdf8] p-7 shadow-[0_18px_40px_-28px_rgba(98,72,30,0.4)] md:p-9">
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label htmlFor="appt-name-full" className="block text-xs font-bold uppercase tracking-[0.14em] text-pine-950">
              Patient Name <span className="font-semibold lowercase text-red-700">(required)</span>
            </label>
            <input
              id="appt-name-full"
              name="name"
              type="text"
              required
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={FULL_INPUT_CLASS}
            />
          </div>

          <div>
            <label htmlFor="appt-phone-full" className="block text-xs font-bold uppercase tracking-[0.14em] text-pine-950">
              Mobile Number <span className="font-semibold lowercase text-red-700">(required)</span>
            </label>
            <input
              id="appt-phone-full"
              name="phone"
              type="tel"
              inputMode="tel"
              required
              placeholder="10-digit mobile number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={FULL_INPUT_CLASS}
            />
          </div>

          <fieldset>
            <legend className="block text-xs font-bold uppercase tracking-[0.14em] text-pine-950">
              Patient Type <span className="font-normal lowercase text-ink/60">(optional)</span>
            </legend>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              {['New Patient', 'Follow-up Patient'].map((typeOption) => {
                const selected = patientType === typeOption;
                return (
                  <label
                    key={typeOption}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
                      selected
                        ? 'border-[#0b3a34] bg-cream text-pine-950'
                        : 'border-gold-200 bg-white text-ink/80 hover:border-gold'
                    }`}
                  >
                    <input
                      type="radio"
                      name="patientType"
                      value={typeOption}
                      checked={selected}
                      onChange={(e) => setPatientType(e.target.value)}
                      className="accent-[#0b3a34]"
                    />
                    <span>{typeOption}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div>
            <label htmlFor="appt-clinic-full" className="block text-xs font-bold uppercase tracking-[0.14em] text-pine-950">
              Preferred Clinic <span className="font-semibold lowercase text-red-700">(required)</span>
            </label>
            <select
              id="appt-clinic-full"
              name="clinic"
              required
              value={clinic}
              onChange={(e) => setClinic(e.target.value)}
              className={FULL_INPUT_CLASS}
            >
              <option value="">Select a clinic</option>
              {CLINIC_SELECT_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="appt-concern-full" className="block text-xs font-bold uppercase tracking-[0.14em] text-pine-950">
              Reason for Consultation <span className="font-normal lowercase text-ink/60">(optional)</span>
            </label>
            <select
              id="appt-concern-full"
              name="concern"
              value={concern}
              onChange={(e) => setConcern(e.target.value)}
              className={FULL_INPUT_CLASS}
            >
              <option value="">Select reason for consultation (optional)</option>
              {REASON_SELECT_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="appt-date-full" className="block text-xs font-bold uppercase tracking-[0.14em] text-pine-950">
                  Preferred Date <span className="font-normal lowercase text-ink/60">(optional)</span>
                </label>
                <input
                  id="appt-date-full"
                  name="date"
                  type="date"
                  min={today}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={FULL_INPUT_CLASS}
                />
              </div>

              <div>
                <label htmlFor="appt-time-full" className="block text-xs font-bold uppercase tracking-[0.14em] text-pine-950">
                  Preferred Time <span className="font-normal lowercase text-ink/60">(optional)</span>
                </label>
                <div className="relative">
                  <select
                    id="appt-time-full"
                    name="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className={FULL_INPUT_CLASS}
                  >
                    <option value="Any time">Any time</option>
                    <option value="Morning">Morning</option>
                    <option value="Afternoon">Afternoon</option>
                    <option value="Evening">Evening</option>
                  </select>
                </div>
              </div>
            </div>
            <p className="mt-2 text-xs text-ink/65">The date and time are preferences, not a confirmed slot.</p>
          </div>

          <label className="flex cursor-pointer items-start gap-3 pt-1 text-xs leading-relaxed text-ink/75">
            <input
              type="checkbox"
              name="consent"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 size-4 shrink-0 rounded border-gold-200 accent-[#0b3a34]"
            />
            <span>
              I agree to be contacted about this appointment request, and I have read the{' '}
              <Link to="/privacy" className="font-semibold text-pine-950 underline underline-offset-2">
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          {error && (
            <p role="alert" className="rounded-lg bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0b3a34] px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-pine-900"
          >
            <span>Request Appointment</span>
            <ArrowRightIcon className="size-4" />
          </button>

          <p className="text-center text-xs text-ink/65">
            A request is not a confirmed appointment. The clinic will call you to confirm.
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-28px_rgba(13,59,79,0.45)] ring-1 ring-sand-200">
      <div className="flex items-center gap-3 bg-gradient-to-r from-pine-900 to-pine-700 px-6 py-5 text-white">
        <CalendarIcon className="size-6 shrink-0 text-pine-200" />
        <h3 className="font-display text-lg font-bold leading-snug">Schedule Your Consultation</h3>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-3.5 p-6">
        <div className="relative">
          <UserIcon className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <label className="sr-only" htmlFor="appt-name-compact">
            Patient name (required)
          </label>
          <input
            id="appt-name-compact"
            name="name"
            type="text"
            required
            placeholder="Patient name (required)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={COMPACT_INPUT_CLASS}
          />
        </div>

        <div className="relative">
          <PhoneIcon className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <label className="sr-only" htmlFor="appt-phone-compact">
            Mobile number (required)
          </label>
          <input
            id="appt-phone-compact"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            placeholder="Mobile number (required)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={COMPACT_INPUT_CLASS}
          />
        </div>

        <div className="relative">
          <MapPinIcon className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <label className="sr-only" htmlFor="appt-clinic-compact">
            Preferred clinic (required)
          </label>
          <select
            id="appt-clinic-compact"
            name="clinic"
            required
            value={clinic}
            onChange={(e) => setClinic(e.target.value)}
            className={COMPACT_INPUT_CLASS}
          >
            <option value="">Preferred clinic (required)</option>
            {CLINIC_SELECT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="relative">
          <BriefcaseMedicalIcon className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <label className="sr-only" htmlFor="appt-concern-compact">
            Reason (optional)
          </label>
          <select
            id="appt-concern-compact"
            name="concern"
            value={concern}
            onChange={(e) => setConcern(e.target.value)}
            className={COMPACT_INPUT_CLASS}
          >
            <option value="">Reason (optional)</option>
            {REASON_SELECT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="relative">
          <CalendarIcon className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <label className="sr-only" htmlFor="appt-date-compact">
            Preferred date (optional)
          </label>
          <input
            id="appt-date-compact"
            name="date"
            type="date"
            min={today}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            aria-label="Preferred date (optional)"
            className={COMPACT_INPUT_CLASS}
          />
        </div>

        <label className="flex cursor-pointer items-start gap-2.5 pt-1 text-xs leading-relaxed text-ink/75">
          <input
            type="checkbox"
            name="consent"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 size-4 shrink-0 rounded border-gold-200 accent-[#0b3a34]"
          />
          <span>
            I agree to be contacted about this appointment request, and I have read the{' '}
            <Link to="/privacy" className="font-semibold text-pine-950 underline underline-offset-2">
              Privacy Policy
            </Link>
            .
          </span>
        </label>

        {error && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-pine-700 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-pine-900"
        >
          <span>Request Appointment</span>
          <ArrowRightIcon className="size-4" />
        </button>

        <p className="text-center text-xs leading-relaxed text-ink/65">
          A request is not a confirmed appointment. The clinic will call you to confirm.
        </p>
        <p className="text-center text-xs font-medium leading-relaxed text-red-800">
          This form is for routine appointments only. For emergencies, go to the nearest emergency department immediately.
        </p>
      </form>
    </div>
  );
}
