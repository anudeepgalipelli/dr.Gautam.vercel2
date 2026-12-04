import { ASSETS, CLINIC, CLINIC_LOCATIONS } from '../data/siteContent';
import { AppointmentForm } from '../components/AppointmentForm';
import { ArrowRightIcon, ClockIcon, MapPinIcon, PhoneIcon } from '../components/Icons';
import { PageHero, SectionEyebrow } from '../components/Layout';

export function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        eyebrow="Contact"
        title="Book Your Consultation."
        subtitle="Dr Gautam consults Monday to Saturday at three locations in Hyderabad: Apollo Hospitals – DRDO Kanchanbagh, Padma Nursing Home – Karmanghat, and Vaidyalaya Speciality Clinics – LB Nagar."
        image={ASSETS.doctorScrubs}
        imageTop
      />

      <section id="appointment" className="bg-cream py-16 md:py-24">
        <div className="mx-auto grid max-w-[90rem] items-start gap-10 px-5 md:px-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionEyebrow>Appointments</SectionEyebrow>
            <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-pine-950 md:text-5xl xl:text-6xl">
              Request an Appointment.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/75">
              Send your details and the clinic will call you to confirm the clinic and time, or call the appointment line directly.
            </p>

            <ol className="mt-8 space-y-5">
              {[
                'Fill in the patient’s name, mobile number and preferred clinic.',
                'Add a reason, date and time if you like. These are preferences, not confirmed slots.',
                'The clinic team will call you to confirm the clinic and time.',
              ].map((stepText, idx) => (
                <li key={stepText} className="flex items-start gap-4 text-ink/85">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-gold font-serif text-sm text-[#8a6a2f]">
                    {idx + 1}
                  </span>
                  <span className="pt-0.5 leading-relaxed">{stepText}</span>
                </li>
              ))}
            </ol>

            <a
              href={CLINIC.phoneHref}
              className="group mt-8 flex items-center justify-between gap-4 rounded-2xl bg-[#0b3a34] px-6 py-5 text-white transition-colors hover:bg-pine-900"
            >
              <div className="flex items-center gap-4">
                <span className="grid size-14 shrink-0 place-items-center rounded-full border border-[#d6b475]/50 text-[#d6b475]">
                  <PhoneIcon className="size-6" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#d6b475]">
                    Call for appointments
                  </p>
                  <p className="mt-0.5 font-serif text-2xl font-medium text-white md:text-3xl">
                    {CLINIC.phoneDisplay}
                  </p>
                </div>
              </div>
              <ArrowRightIcon className="size-5 text-[#d6b475] transition-transform group-hover:translate-x-1" />
            </a>

            <div className="mt-6">
              <a
                href={CLINIC.prescripUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 border-b-2 border-gold pb-1 text-sm font-bold text-pine-950 transition-colors hover:text-pine-700"
              >
                <span>Book Online via Prescrip</span>
                <span className="font-normal text-ink/60">(opens prescrip.in)</span>
                <ArrowRightIcon className="size-4 -rotate-45 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50/70 px-5 py-4 text-sm leading-relaxed text-red-900">
              <span
                aria-hidden="true"
                className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-red-700 text-xs font-bold text-white"
              >
                !
              </span>
              <span>
                This form is for routine appointments only. For emergencies, go to the nearest emergency department immediately.
              </span>
            </div>
          </div>

          <AppointmentForm variant="full" />
        </div>
      </section>

      <section id="location" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <SectionEyebrow>Find us</SectionEyebrow>
          <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-pine-950 md:text-5xl">
            Consultation Locations in Hyderabad.
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CLINIC_LOCATIONS.map((loc, idx) => (
              <div
                key={loc.number}
                className="flex flex-col overflow-hidden rounded-2xl border border-gold-200 bg-[#fffdf8]"
              >
                <div className="h-44 border-b border-gold-200 bg-navy">
                  <iframe
                    title={`Map for ${loc.name}`}
                    src={loc.mapEmbed}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="size-full border-0"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8a6a2f]">{loc.areaTag}</p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-pine-950">{loc.name}</h3>
                  <p className="mt-2 flex items-start gap-2 text-sm text-ink/75">
                    <MapPinIcon className="mt-0.5 size-4 shrink-0 text-gold" />
                    <span>
                      {idx === 2 ? '1st Floor, Apollo Hospitals, DRDO Kanchanbagh, Hyderabad, Telangana – 500058' : loc.address}
                    </span>
                  </p>

                  <div className="mt-5 flex-1 border-t border-gold-200 pt-4 text-sm">
                    <p className="font-semibold text-pine-950">Mon – Sat</p>
                    <ul className="mt-1 space-y-0.5 text-ink/75">
                      {loc.timings.map((slot) => (
                        <li key={slot.label}>{slot.time}</li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={loc.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#0b3a34] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-pine-900"
                  >
                    <span>Get directions</span>
                    <ArrowRightIcon className="size-4 text-[#d6b475] transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-gold-200 bg-cream px-6 py-5 text-sm md:flex-row md:items-center">
            <p className="text-ink/85">
              <strong className="text-pine-950">Sunday: by prior appointment only.</strong> Timings may vary, including on holidays. Please call{' '}
              <a href={CLINIC.phoneHref} className="font-semibold text-pine-950 underline decoration-gold decoration-2 underline-offset-4">
                {CLINIC.phoneDisplay}
              </a>{' '}
              before you come.
            </p>
            <div className="flex flex-wrap gap-5 font-semibold text-pine-950">
              <a href={CLINIC.phoneHref} className="underline decoration-gold decoration-2 underline-offset-4 hover:text-pine-700">
                {CLINIC.phoneDisplay}
              </a>
              <a href={CLINIC.emailHref} className="underline decoration-gold decoration-2 underline-offset-4 hover:text-pine-700">
                {CLINIC.email}
              </a>
            </div>
          </div>
          <p className="mt-3 flex items-center gap-2 text-xs text-ink/60">
            <ClockIcon className="size-3.5 text-gold" />
            <span>Apollo DRDO appointment desk: {CLINIC.apolloPhone}</span>
          </p>
        </div>
      </section>
    </>
  );
}
