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
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  UserIcon,
  WhatsAppIcon,
} from './Icons';

interface AppointmentFormProps {
  variant?: 'compact' | 'full';
}

const INPUT_CLASS =
  'w-full rounded-xl border border-sand-200 bg-white py-3 pl-11 pr-4 text-sm text-ink placeholder:text-muted/75 focus:border-pine-700 focus:outline-none focus:ring-2 focus:ring-pine-100';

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
      <div className="overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-[0_24px_60px_-28px_rgba(13,59,79,0.45)]">
        <div className="bg-pine-900 px-6 py-5 text-white">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-full bg-[#1fa855] text-white">
              <CheckIcon className="size-5" />
            </span>
            <h3 className="font-display text-lg font-bold">Appointment Request Prepared</h3>
          </div>
        </div>
        <div className="space-y-4 p-6 text-sm text-ink">
          <p className="leading-relaxed text-muted">
            Your appointment details have been prepared for <strong className="text-navy">{clinic}</strong>. Send the pre-filled WhatsApp message or use email/phone below so the clinic team can call you to confirm.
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
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-sand-200 bg-sand px-4 py-3 font-semibold text-navy transition-colors hover:bg-pine-50"
            >
              <MailIcon className="size-4 text-pine-700" />
              <span>Send via Email Instead</span>
            </a>
            <a
              href={CLINIC.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-sand-200 bg-white px-4 py-3 font-semibold text-navy transition-colors hover:bg-pine-50"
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

  return (
    <div className="overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-[0_24px_60px_-28px_rgba(13,59,79,0.45)]">
      <div className="flex items-center gap-3 bg-pine-900 px-6 py-5 text-white">
        <CalendarIcon className="size-5 shrink-0 text-pine-200" />
        <h3 className="font-display text-lg font-bold leading-snug">
          {variant === 'compact' ? 'Schedule Your Consultation' : 'Appointment Request Form'}
        </h3>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-3.5 p-6">
        <div className="relative">
          <UserIcon className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <label className="sr-only" htmlFor={`appt-name-${variant}`}>
            Patient name (required)
          </label>
          <input
            id={`appt-name-${variant}`}
            name="name"
            type="text"
            required
            placeholder={variant === 'compact' ? 'Patient name (required)' : 'Full name'}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>

        <div className="relative">
          <PhoneIcon className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <label className="sr-only" htmlFor={`appt-phone-${variant}`}>
            Mobile number (required)
          </label>
          <input
            id={`appt-phone-${variant}`}
            name="phone"
            type="tel"
            inputMode="tel"
            required
            placeholder={variant === 'compact' ? 'Mobile number (required)' : '10-digit mobile number'}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>

        {variant === 'full' && (
          <fieldset className="rounded-xl border border-sand-200 bg-sand/50 px-4 py-3">
            <legend className="px-1 text-xs font-semibold text-muted">Patient type (optional)</legend>
            <div className="mt-1 flex flex-wrap gap-5 text-sm font-medium text-ink">
              {['New Patient', 'Follow-up Patient'].map((typeOption) => (
                <label key={typeOption} className="inline-flex cursor-pointer items-center gap-2">
                  <input
                    type="radio"
                    name="patientType"
                    value={typeOption}
                    checked={patientType === typeOption}
                    onChange={(e) => setPatientType(e.target.value)}
                    className="accent-pine-700"
                  />
                  <span>{typeOption}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        <div className="relative">
          <MapPinIcon className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <label className="sr-only" htmlFor={`appt-clinic-${variant}`}>
            Preferred clinic (required)
          </label>
          <select
            id={`appt-clinic-${variant}`}
            name="clinic"
            required
            value={clinic}
            onChange={(e) => setClinic(e.target.value)}
            className={INPUT_CLASS}
          >
            <option value="">{variant === 'compact' ? 'Preferred clinic (required)' : 'Select a clinic'}</option>
            {CLINIC_SELECT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="relative">
          <BriefcaseMedicalIcon className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <label className="sr-only" htmlFor={`appt-concern-${variant}`}>
            Reason (optional)
          </label>
          <select
            id={`appt-concern-${variant}`}
            name="concern"
            value={concern}
            onChange={(e) => setConcern(e.target.value)}
            className={INPUT_CLASS}
          >
            <option value="">
              {variant === 'compact' ? 'Reason (optional)' : 'Select reason for consultation (optional)'}
            </option>
            {REASON_SELECT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="relative">
          <CalendarIcon className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <label className="sr-only" htmlFor={`appt-date-${variant}`}>
            Preferred date (optional)
          </label>
          <input
            id={`appt-date-${variant}`}
            name="date"
            type="date"
            min={today}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            aria-label="Preferred date (optional)"
            className={INPUT_CLASS}
          />
        </div>

        {variant === 'full' && (
          <div>
            <div className="relative">
              <ClockIcon className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
              <label className="sr-only" htmlFor="appt-time-full">
                Preferred time (optional)
              </label>
              <select
                id="appt-time-full"
                name="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className={INPUT_CLASS}
              >
                <option value="Any time">Any time</option>
                <option value="Morning">Morning</option>
                <option value="Afternoon">Afternoon</option>
                <option value="Evening">Evening</option>
              </select>
            </div>
            <p className="mt-1.5 text-xs text-muted">The date and time are preferences, not a confirmed slot.</p>
          </div>
        )}

        <label className="flex cursor-pointer items-start gap-2.5 pt-1 text-xs leading-relaxed text-muted">
          <input
            type="checkbox"
            name="consent"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 size-4 shrink-0 rounded border-sand-200 accent-pine-700"
          />
          <span>
            I agree to be contacted about this appointment request, and I have read the{' '}
            <Link to="/privacy" className="font-semibold text-navy underline underline-offset-2">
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
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-pine-700 px-5 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-14px_rgba(17,105,107,0.9)] transition-colors hover:bg-pine-900"
        >
          <span>Request Appointment</span>
          <ArrowRightIcon className="size-4" />
        </button>

        <p className="text-center text-xs leading-relaxed text-muted">
          A request is not a confirmed appointment. The clinic will call you to confirm.
        </p>
        {variant === 'compact' && (
          <p className="text-center text-xs font-medium leading-relaxed text-red-700">
            This form is for routine appointments only. For emergencies, go to the nearest emergency department immediately.
          </p>
        )}
      </form>
    </div>
  );
}
