import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppointmentForm } from '../components/AppointmentForm';
import { FaqAccordion, NeedAssistanceCard } from '../components/FaqAccordion';
import {
  ArrowRightIcon,
  CalendarIcon,
  ChevronDownIcon,
  ClinicBuildingIllustration,
  HospitalBuildingIcon,
  MapPinIcon,
  MoonIcon,
  PhoneIcon,
  SunIcon,
  WhatsAppIcon,
} from '../components/Icons';
import { CtaBanner, SectionEyebrow } from '../components/Layout';
import { ServiceIcon } from '../components/ServiceCard';
import {
  ASSETS,
  CLINIC,
  CLINIC_LOCATIONS,
  CONDITION_GROUPS,
  DOCTOR_PROFILE,
  FAQS,
  PREVIOUS_HOSPITALS,
  STATS,
  TESTIMONIALS,
} from '../data/siteContent';

export function HomePage() {
  const [showPreviousHospitals, setShowPreviousHospitals] = useState(false);
  const homeFaqs = FAQS.slice(0, 6);
  const extraQualifications = DOCTOR_PROFILE.qualifications.slice(2);

  return (
    <>
      {/* 1. Hero: Name, Qualifications & Appointment Number */}
      <section className="relative isolate overflow-hidden border-b border-sand-200">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 600"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 -z-10 size-full"
        >
          <defs>
            <linearGradient id="hb-bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f4fafa" />
              <stop offset="55%" stopColor="#e3f1f0" />
              <stop offset="100%" stopColor="#cfe6e5" />
            </linearGradient>
            <radialGradient id="hb-glow" cx="55%" cy="48%" r="48%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="65%" stopColor="#eff8f6" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#cfe6e5" stopOpacity="0" />
            </radialGradient>
            <pattern id="hb-dots" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.3" fill="#11696b" fillOpacity="0.1" />
            </pattern>
          </defs>
          <rect width="1440" height="600" fill="url(#hb-bg)" />
          <ellipse cx="780" cy="300" rx="520" ry="300" fill="url(#hb-glow)" />
          <rect x="0" y="0" width="1440" height="600" fill="url(#hb-dots)" opacity="0.55" />
        </svg>

        <div className="mx-auto grid max-w-[90rem] items-center gap-2 px-5 pt-8 md:px-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8 lg:pt-6">
          <div className="pb-2 lg:py-10">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-pine-700 md:text-sm">
              {CLINIC.role} · Hyderabad
            </p>

            {/* Name */}
            <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.06] tracking-tight text-navy sm:text-5xl xl:text-[3.85rem]">
              {CLINIC.name}
            </h1>

            {/* Qualifications */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-gold/80 bg-[#f8eedd] px-4 py-1.5 font-serif text-base font-medium text-pine-950">
                {CLINIC.credentials}
              </span>
              {extraQualifications.map((q) => (
                <span
                  key={q.title}
                  className="rounded-full border border-pine-200 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-navy"
                  title={q.text}
                >
                  {q.title}
                </span>
              ))}
            </div>

            <p className="mt-4 text-sm font-medium text-ink/75 md:text-base">
              MBBS (RIMS Adilabad) · DNB General Medicine (Yashoda Hospital, Malakpet) · {CLINIC.experience}
            </p>

            {/* Quick Actions */}
            <div className="mt-7 rounded-2xl border border-white bg-white/85 p-5 shadow-[0_18px_40px_-24px_rgba(13,59,79,0.35)] backdrop-blur-md">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={CLINIC.prescripUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-pine-700 px-6 py-3.5 text-base font-bold text-white shadow-[0_14px_30px_-14px_rgba(17,105,107,0.9)] transition-colors hover:bg-pine-900"
                >
                  <CalendarIcon className="size-5" />
                  <span>Book Appointment</span>
                </a>
                <a
                  href={CLINIC.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1fa855] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#178a45]"
                >
                  <WhatsAppIcon className="size-5" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="#locations"
                  className="inline-flex items-center gap-2 rounded-xl border border-pine-700/35 bg-white px-5 py-3.5 text-sm font-bold text-navy transition-colors hover:border-pine-700 hover:bg-pine-50"
                >
                  <CalendarIcon className="size-4 text-pine-700" />
                  <span>Timings &amp; Booking Form</span>
                </a>
              </div>
              <p className="mt-3 text-xs text-ink/70">
                Consulting at Padma Nursing Home (Karmanghat), Vaidyalaya Clinics (L.B. Nagar) &amp; Apollo Hospitals (DRDO Kanchanbagh).
              </p>
            </div>
          </div>

          {/* Right Doctor Portrait Cutout */}
          <div className="relative left-1/2 w-[108%] max-w-[460px] -translate-x-1/2 self-end sm:left-auto sm:mx-auto sm:w-full sm:max-w-[500px] sm:translate-x-0 lg:max-w-[580px]">
            <svg aria-hidden="true" viewBox="0 0 400 400" className="absolute inset-x-0 bottom-0 mx-auto w-full">
              <defs>
                <radialGradient id="dh-disc" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                  <stop offset="65%" stopColor="#dff1ee" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#bfe3de" stopOpacity="0.35" />
                </radialGradient>
              </defs>
              <circle cx="200" cy="210" r="172" fill="url(#dh-disc)" />
              <circle cx="200" cy="210" r="188" fill="none" stroke="#11696b" strokeOpacity="0.16" strokeDasharray="4 8" strokeWidth="1.5" />
              <circle cx="200" cy="210" r="198" fill="none" stroke="#11696b" strokeOpacity="0.12" strokeWidth="1" />
            </svg>
            <img
              src={ASSETS.doctorCutout}
              alt="Dr Gautam Gorityala"
              width={1125}
              height={1343}
              className="relative -mt-4 mx-auto block w-full drop-shadow-[0_20px_30px_rgba(13,59,79,0.18)] lg:mt-0"
            />
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-cream pt-14 md:pt-16">
        <div className="mx-auto grid max-w-[90rem] grid-cols-2 gap-y-8 px-5 md:px-8 lg:grid-cols-4">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`px-4 text-center ${
                idx === 1 || idx === 3 ? 'border-l border-gold-200' : idx === 2 ? 'lg:border-l lg:border-gold-200' : ''
              }`}
            >
              <p className="font-serif text-5xl font-medium text-pine-950 md:text-6xl">
                <span>{stat.figure}</span>
                {stat.accent && <span className="text-gold">{stat.accent}</span>}
              </p>
              <p className="mx-auto mt-3 max-w-[14rem] text-xs font-semibold uppercase tracking-[0.18em] text-ink/70">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-14 max-w-[90rem] px-5 md:mt-16 md:px-8">
          <span className="block h-px bg-gold/60" />
        </div>
      </section>

      {/* 2. Practice Locations & Timings + Compact Booking Form */}
      <section id="locations" className="bg-cream py-14 md:py-16">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <SectionEyebrow>Our practice locations</SectionEyebrow>
              <h2 className="mt-4 font-serif text-3xl font-semibold leading-[1.08] tracking-tight text-pine-950 md:text-5xl">
                Expert care. Closer to you.
              </h2>
              <p className="mt-3 text-base text-ink/75 md:text-lg">
                Three convenient locations across Hyderabad. Consultations Monday–Saturday.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-gold/70 bg-white px-5 py-2.5 text-sm font-semibold text-pine-950">
              <MapPinIcon className="size-4 text-gold" />
              <span>Hyderabad, India</span>
            </span>
          </div>

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1fr_22rem] xl:grid-cols-[1fr_24.5rem]">
            {/* Left: 3 Locations + Sunday Call Notice */}
            <div className="space-y-4">
              {CLINIC_LOCATIONS.map((loc, idx) => (
                <article
                  key={loc.number}
                  className="grid gap-5 rounded-2xl border border-gold-200 border-l-4 border-l-gold bg-[#fffdf8] p-5 shadow-[0_14px_34px_-26px_rgba(98,72,30,0.45)] sm:p-6 xl:grid-cols-[1.5fr_0.9fr_auto] xl:items-center"
                >
                  <div className="flex items-center justify-between gap-3 sm:gap-5">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8a6a2f]">
                        {loc.number} · {loc.areaTag}
                      </p>
                      <h3 className="mt-1.5 font-serif text-xl font-medium leading-snug text-pine-950 sm:text-2xl">
                        {loc.name}
                      </h3>
                      <p className="mt-1.5 flex items-start gap-2 text-sm text-ink/75">
                        <MapPinIcon className="mt-0.5 size-4 shrink-0 text-gold" />
                        <span>{loc.address}</span>
                      </p>
                    </div>

                    <div className="w-36 shrink-0 rounded-xl border border-gold-200/80 bg-cream/80 px-2 py-1.5 sm:w-48 xl:w-44">
                      <ClinicBuildingIllustration variant={idx as 0 | 1 | 2} animated />
                    </div>
                  </div>

                  <div className="border-t border-gold-200 pt-3.5 xl:border-l xl:border-t-0 xl:pl-5 xl:pt-0">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-pine-950">{loc.days}</p>
                    <ul className="mt-2 space-y-1.5 text-sm">
                      {loc.timings.map((slot) => (
                        <li key={slot.label} className="flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-2 text-ink/75">
                            {slot.label === 'Evening' ? (
                              <MoonIcon className="size-4 text-gold" />
                            ) : (
                              <SunIcon className="size-4 text-gold" />
                            )}
                            <span>{slot.label}</span>
                          </span>
                          <span className="font-semibold text-ink">{slot.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={loc.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 rounded-xl bg-pine-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-pine-700 xl:justify-self-end"
                  >
                    <span>Get directions</span>
                    <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </article>
              ))}

              <div className="flex flex-col gap-3 rounded-2xl bg-[#e6efe9] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex items-center gap-3 text-sm font-semibold text-pine-950 md:text-base">
                  <PhoneIcon className="size-5 shrink-0 text-pine-900" />
                  <span>Sunday: by prior appointment only. Holiday timings may vary.</span>
                </p>
                <a href={CLINIC.phoneHref} className="shrink-0 text-base font-bold text-pine-950 hover:text-pine-700 md:text-lg">
                  Call {CLINIC.phoneDisplay}
                </a>
              </div>

              {/* Collapsible Previously Worked Hospitals */}
              <div className="rounded-2xl border border-gold-200 bg-[#fffdf8] p-4 shadow-[0_14px_34px_-26px_rgba(98,72,30,0.4)] sm:p-5">
                <button
                  type="button"
                  onClick={() => setShowPreviousHospitals((prev) => !prev)}
                  aria-expanded={showPreviousHospitals}
                  aria-controls="previous-hospitals-list"
                  className="flex w-full items-center justify-between gap-2.5 rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-pine-700/50"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-gold-200 bg-[#f4ead8] text-gold">
                      <HospitalBuildingIcon className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-serif text-base font-medium leading-tight text-pine-950 sm:text-lg">
                        Previously Worked
                      </span>
                      <span className="mt-0.5 block text-xs text-ink/65">
                        {PREVIOUS_HOSPITALS.length} hospitals<span className="hidden sm:inline"> across Hyderabad</span>
                      </span>
                    </span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-gold-200 bg-cream/80 px-3 py-1.5 text-xs font-semibold text-[#8a6a2f] transition-colors hover:border-gold hover:bg-[#f4ead8] sm:gap-1.5 sm:px-3.5 sm:py-2">
                    <span>{showPreviousHospitals ? 'Show fewer' : 'View all'}</span>
                    <ChevronDownIcon
                      className={`size-4 transition-transform duration-200 ${showPreviousHospitals ? 'rotate-180' : ''}`}
                    />
                  </span>
                </button>

                {showPreviousHospitals && (
                  <div id="previous-hospitals-list" className="mt-4 space-y-2.5 border-t border-gold-200 pt-4">
                    <ul className="space-y-2">
                      {PREVIOUS_HOSPITALS.map((hospital) => (
                        <li
                          key={hospital.name}
                          className="flex items-center gap-3 rounded-xl border border-gold-200/80 bg-cream/70 px-4 py-2.5 text-sm text-ink/85"
                        >
                          <MapPinIcon className="size-4 shrink-0 text-gold" />
                          <span>
                            {hospital.name}, {hospital.area}
                            {hospital.area.includes('Mall') ? '' : ', Hyderabad'}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => setShowPreviousHospitals(false)}
                      className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-gold-200 bg-cream/60 px-4 py-2.5 text-xs font-semibold text-[#8a6a2f] transition-colors hover:border-gold hover:bg-[#f4ead8]"
                    >
                      <span>Show fewer locations</span>
                      <ChevronDownIcon className="size-4 rotate-180" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Sticky Compact Appointment Form */}
            <aside>
              <div className="lg:sticky lg:top-28">
                <AppointmentForm variant="compact" />
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 3. Conditions We Treat */}
      <section id="ailments" className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <div className="grid items-center gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            <div>
              <SectionEyebrow>Areas of expertise</SectionEyebrow>
              <h2 className="mt-4 font-serif text-3xl font-semibold leading-[1.08] tracking-tight text-pine-950 md:text-5xl">
                Conditions <span className="italic font-medium">We Treat.</span>
              </h2>
            </div>
            <div className="lg:border-l lg:border-gold lg:py-2 lg:pl-10">
              <p className="max-w-lg text-base text-ink/80 md:text-lg">
                Choose a condition to see how it is evaluated and treated.
              </p>
            </div>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CONDITION_GROUPS.map((group) => (
              <article
                key={group.number}
                className="flex flex-col rounded-2xl border border-gold-200 bg-[#fffdf8] p-5 transition-shadow duration-300 hover:shadow-[0_18px_40px_-28px_rgba(98,72,30,0.4)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="grid size-11 place-items-center rounded-xl bg-[#f4ead8] text-gold">
                    <ServiceIcon slug={group.slug} className="size-6" />
                  </span>
                  <span className="font-serif text-xl text-gold">{group.number}</span>
                </div>

                <h3 className="mt-3.5 font-serif text-xl font-medium leading-snug tracking-tight text-pine-950">
                  {group.title}
                </h3>

                <ul className="mt-3 flex flex-1 flex-wrap content-start gap-1.5">
                  {group.conditions.map((condition) => (
                    <li key={condition}>
                      <Link
                        to={`/services/${group.slug}`}
                        className="inline-block rounded-full border border-gold-200/90 bg-cream/80 px-3 py-1 text-xs font-medium text-ink/85 transition-colors hover:border-pine-500 hover:bg-pine-50 hover:text-pine-900"
                      >
                        {condition}
                      </Link>
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/services/${group.slug}`}
                  className="group mt-4 inline-flex items-center gap-1.5 self-start border-b-2 border-gold pb-0.5 text-sm font-semibold text-pine-950"
                >
                  <span>View care</span>
                  <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Patient Stories */}
      <section className="bg-[#0b3a34] py-16 text-white md:py-24">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
            <div>
              <SectionEyebrow light>Patient stories</SectionEyebrow>
              <h2 className="mt-5 font-serif text-[2.6rem] font-medium leading-[1.05] tracking-tight md:text-6xl xl:text-[4rem]">
                In their <span className="block italic text-[#d6b475]">own words.</span>
              </h2>
            </div>
            <div className="lg:border-l lg:border-[#d6b475]/60 lg:py-4 lg:pl-10">
              <p className="max-w-lg text-lg text-white/80">
                Real experiences from patients who have trusted Dr. Gorityala with their healthcare.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((story) => (
              <figure
                key={story.name}
                className="relative flex flex-col justify-between rounded-2xl border border-[#d6b475]/35 bg-white/[0.04] p-7 md:p-8"
              >
                <span aria-hidden="true" className="absolute right-7 top-4 font-serif text-7xl text-[#d6b475] opacity-40">
                  ❞
                </span>

                <div>
                  <p className="text-sm tracking-[0.2em] text-[#d6b475]" aria-label={`${story.rating} out of 5 stars`}>
                    {'★'.repeat(story.rating)}
                  </p>
                  <blockquote className="mt-5 font-serif text-xl leading-relaxed text-white/95">
                    “{story.text}”
                  </blockquote>
                </div>

                <figcaption className="mt-7 flex items-center gap-3.5 border-t border-[#d6b475]/30 pt-5">
                  <span className="grid size-11 place-items-center rounded-full border border-[#d6b475] font-serif text-base text-[#d6b475]">
                    {story.initial}
                  </span>
                  <div>
                    <p className="font-semibold text-white">{story.name}</p>
                    <p className="text-xs text-white/65">{story.note}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQs */}
      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto grid max-w-[90rem] gap-12 px-5 md:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionEyebrow>Questions</SectionEyebrow>
            <h2 className="mt-5 font-serif text-[2.6rem] font-medium leading-[1.05] tracking-tight text-pine-950 md:text-6xl">
              Frequently Asked Questions.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-pine-950/85 md:text-xl">
              Quick answers about timings, booking and what to bring.
            </p>
            <NeedAssistanceCard />
          </div>

          <FaqAccordion items={homeFaqs} />
        </div>
      </section>

      {/* 6. Bottom CTA */}
      <CtaBanner />
    </>
  );
}
