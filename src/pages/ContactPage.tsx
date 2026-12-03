import { CLINIC, CLINIC_LOCATIONS } from '../data/siteContent';
import { AppointmentForm } from '../components/AppointmentForm';
import { ArrowUpRightIcon, ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from '../components/Icons';
import { PageHero, SectionEyebrow } from '../components/Layout';

export function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        eyebrow="Contact"
        title="Book Your Consultation."
        subtitle="Dr Gautam consults Monday to Saturday at three locations in Hyderabad: Apollo Hospitals – DRDO Kanchanbagh, Padma Nursing Home – Karmanghat, and Vaidyalaya Speciality Clinics – LB Nagar."
      />

      <section id="appointment" className="bg-cream py-14 md:py-20">
        <div className="mx-auto grid max-w-[90rem] items-start gap-10 px-5 md:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div>
            <SectionEyebrow>Appointments</SectionEyebrow>
            <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-navy md:text-4xl">
              Request an Appointment.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Send your details and the clinic will call you to confirm the clinic and time, or call the appointment line directly.
            </p>

            <ol className="mt-7 space-y-4">
              {[
                'Fill in the patient’s name, mobile number and preferred clinic.',
                'Add a reason, date and time if you like. These are preferences, not confirmed slots.',
                'The clinic team will call you to confirm the clinic and time.',
              ].map((stepText, idx) => (
                <li
                  key={stepText}
                  className="flex items-start gap-3.5 rounded-2xl border border-sand-200 bg-white p-4 text-sm text-ink"
                >
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-pine-700 font-display text-xs font-bold text-white">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{stepText}</span>
                </li>
              ))}
            </ol>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={CLINIC.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-pine-900"
              >
                <PhoneIcon className="size-4" />
                <span>Call for Appointments · {CLINIC.phoneDisplay}</span>
              </a>
              <a
                href={CLINIC.prescripUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-sand-200 bg-white px-5 py-3 text-sm font-bold text-navy transition-colors hover:border-pine-700"
              >
                <span>Book Online via Prescrip</span>
                <span className="text-xs font-normal text-muted">(opens prescrip.in)</span>
                <ArrowUpRightIcon className="size-4 text-pine-700" />
              </a>
            </div>

            <p className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium leading-relaxed text-red-800">
              This form is for routine appointments only. For emergencies, go to the nearest emergency department immediately.
            </p>
          </div>

          <AppointmentForm variant="full" />
        </div>
      </section>

      <section id="location" className="border-t border-sand-200 bg-white py-14 md:py-20">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <SectionEyebrow>Find us</SectionEyebrow>
          <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-navy md:text-4xl">
            Consultation Locations in Hyderabad.
          </h2>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {CLINIC_LOCATIONS.map((loc) => (
              <div
                key={loc.number}
                className="flex flex-col overflow-hidden rounded-2xl border border-sand-200 bg-cream/50 shadow-[0_14px_40px_-24px_rgba(13,59,79,0.28)]"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                      {loc.number} · {loc.areaTag}
                    </span>
                    <span className="rounded-full bg-pine-50 px-3 py-1 text-[11px] font-bold text-pine-700">
                      {loc.days}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-navy">{loc.name}</h3>
                  <p className="mt-1 text-sm text-muted">{loc.address}</p>

                  <div className="mt-4 space-y-1.5 border-t border-sand-200 pt-3 text-sm">
                    {loc.timings.map((slot) => (
                      <div key={slot.label} className="flex justify-between gap-2">
                        <span className="text-muted">{slot.label}</span>
                        <span className="font-bold text-navy">{slot.time}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href={loc.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-pine-700 hover:text-pine-900"
                  >
                    <MapPinIcon className="size-4" />
                    <span>Get directions</span>
                    <ArrowUpRightIcon className="size-3.5" />
                  </a>
                </div>

                <iframe
                  title={`Map for ${loc.name}`}
                  src={loc.mapEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="mt-auto h-56 w-full border-t border-sand-200"
                />
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-gold-200 bg-[#fdfaf4] px-6 py-5 text-sm md:flex-row md:items-center">
            <p className="text-ink">
              <ClockIcon className="mr-2 inline size-4 text-pine-700" />
              Sunday: by prior appointment only. Timings may vary, including on holidays. Please call{' '}
              <a href={CLINIC.phoneHref} className="font-bold text-navy underline underline-offset-2">
                {CLINIC.phoneDisplay}
              </a>{' '}
              before you come.
            </p>
            <div className="flex flex-wrap gap-4 font-bold text-navy">
              <a href={CLINIC.phoneHref} className="inline-flex items-center gap-1.5 hover:text-pine-700">
                <PhoneIcon className="size-4 text-pine-700" />
                <span>{CLINIC.phoneDisplay}</span>
              </a>
              <a href={CLINIC.emailHref} className="inline-flex items-center gap-1.5 hover:text-pine-700">
                <MailIcon className="size-4 text-pine-700" />
                <span>{CLINIC.email}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
