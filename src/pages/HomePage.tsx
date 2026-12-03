import { Link } from 'react-router-dom';
import { AppointmentForm } from '../components/AppointmentForm';
import { FaqAccordion, NeedAssistanceCard } from '../components/FaqAccordion';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CalendarIcon,
  CheckIcon,
  ChevronRightIcon,
  ClockIcon,
  DropIcon,
  ElderlyIcon,
  GlucometerIcon,
  HeartPulseIcon,
  LungsIcon,
  MapPinIcon,
  PhoneIcon,
  ScaleIcon,
  ShieldIcon,
  StarIcon,
  StethoscopeIcon,
  ThermometerIcon,
  ThyroidIcon,
  UsersIcon,
} from '../components/Icons';
import { CtaBanner, SectionEyebrow } from '../components/Layout';
import {
  APPROACH_CARDS,
  ASSETS,
  CLINIC,
  CLINIC_LOCATIONS,
  COMMON_CONDITION_TILES,
  COMMUNITY,
  CONDITION_GROUPS,
  FAQS,
  HEALTH_TIPS,
  JOURNEY_FIGURES,
  JOURNEY_STEPS,
  PREVIOUS_HOSPITALS,
  STATS,
  TESTIMONIALS,
} from '../data/siteContent';

function ConditionTileIcon({ kind }: { kind: (typeof COMMON_CONDITION_TILES)[number]['icon'] }) {
  const cls = 'size-6 text-pine-700';
  switch (kind) {
    case 'diabetes':
      return <GlucometerIcon className={cls} />;
    case 'thyroid':
      return <ThyroidIcon className={cls} />;
    case 'heart':
      return <HeartPulseIcon className={cls} />;
    case 'lungs':
      return <LungsIcon className={cls} />;
    case 'fever':
      return <ThermometerIcon className={cls} />;
    case 'weight':
      return <ScaleIcon className={cls} />;
    case 'elderly':
      return <ElderlyIcon className={cls} />;
  }
}

export function HomePage() {
  const homeFaqs = FAQS.slice(0, 6);

  return (
    <>
      {/* 1. Hero */}
      <section className="relative isolate overflow-hidden bg-white bg-hero-glow">
        <div className="bg-dots pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[90rem] items-end gap-8 px-5 pt-10 md:px-8 lg:grid-cols-[1.1fr_0.95fr_0.85fr] lg:pt-14">
          <div className="pb-10 lg:pb-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-pine-700">
              Expert care for diabetes &amp; general medicine
            </p>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-navy sm:text-5xl">
              Expert General Medicine &amp; Diabetes Care
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              Diagnosis and treatment for common and complex illnesses, and personalised diabetes management for a healthier life.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/contact#appointment"
                className="inline-flex items-center gap-2 rounded-lg bg-pine-700 px-5 py-3 text-sm font-bold text-white shadow-[0_14px_30px_-14px_rgba(17,105,107,0.9)] transition-colors hover:bg-pine-900"
              >
                <CalendarIcon className="size-4" />
                <span>Book Appointment</span>
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-lg border border-pine-700/35 bg-white px-5 py-3 text-sm font-bold text-navy transition-colors hover:border-pine-700 hover:bg-pine-50"
              >
                <span>Explore Treatments</span>
                <ArrowRightIcon className="size-4" />
              </Link>
            </div>
          </div>

          {/* Center Cutout Portrait */}
          <div className="relative flex items-end justify-center self-end">
            <div
              className="pointer-events-none absolute bottom-4 size-64 rounded-full bg-pine-100/80 ring-1 ring-pine-200/70 sm:size-72"
              aria-hidden="true"
            />
            <img
              src={ASSETS.doctorCutout}
              alt="Dr Gautam Gorityala, Consultant Physician and Diabetologist"
              className="relative z-10 max-h-[340px] w-auto object-contain object-bottom md:max-h-[390px]"
            />
          </div>

          {/* Right Quick Speciality Cards */}
          <div className="grid gap-4 pb-10 sm:grid-cols-2 lg:grid-cols-1 lg:self-center lg:pb-14">
            <Link
              to="/services"
              className="group flex items-center gap-4 rounded-2xl border border-sand-200 bg-white/95 p-5 shadow-[0_14px_40px_-24px_rgba(13,59,79,0.45)] transition-all hover:-translate-y-0.5 hover:border-pine-500"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-pine-50 text-pine-700 ring-1 ring-pine-100">
                <StethoscopeIcon className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-base font-bold text-navy">General Medicine</h2>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Fever, infections, BP, asthma and complex illnesses
                </p>
              </div>
              <ChevronRightIcon className="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-pine-700" />
            </Link>

            <Link
              to="/services/diabetes-thyroid"
              className="group flex items-center gap-4 rounded-2xl border border-sand-200 bg-white/95 p-5 shadow-[0_14px_40px_-24px_rgba(13,59,79,0.45)] transition-all hover:-translate-y-0.5 hover:border-pine-500"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-pine-50 text-pine-700 ring-1 ring-pine-100">
                <DropIcon className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-base font-bold text-navy">Diabetes Care</h2>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Comprehensive diabetes management and prevention
                </p>
              </div>
              <ChevronRightIcon className="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-pine-700" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Dark Feature Strip */}
      <section className="bg-gradient-to-r from-navy via-pine-900 to-navy text-white">
        <div className="mx-auto grid max-w-[90rem] grid-cols-1 divide-y divide-white/10 px-5 md:grid-cols-2 md:divide-x md:divide-y-0 md:px-8 lg:grid-cols-4">
          {[
            { icon: UsersIcon, label: 'Personalised Consultation' },
            { icon: GlucometerIcon, label: 'Holistic Diabetes Management' },
            { icon: ElderlyIcon, label: 'Geriatric & Chronic Care' },
            { icon: ShieldIcon, label: 'Safe & Evidence-based Treatment' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-3.5 px-4 py-4 md:justify-center">
              <Icon className="size-5 shrink-0 text-pine-200" />
              <span className="text-sm font-medium text-white/95">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Specialities, Common Conditions & Sticky Form */}
      <section className="bg-gradient-to-b from-white to-cream py-14 md:py-16">
        <div className="mx-auto grid max-w-[90rem] items-start gap-10 px-5 md:px-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-12">
            {/* Our Specialities */}
            <div>
              <div className="flex items-center gap-4">
                <span className="h-px flex-1 bg-pine-200/80" aria-hidden="true" />
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-navy md:text-3xl">
                  Our Specialities
                </h2>
                <span className="h-px flex-1 bg-pine-200/80" aria-hidden="true" />
              </div>

              <div className="mt-7 grid gap-5 md:grid-cols-2">
                <div className="grid overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-[0_14px_40px_-24px_rgba(13,59,79,0.28)] sm:grid-cols-[0.42fr_0.58fr]">
                  <img
                    src={ASSETS.stockConsult}
                    alt="General medicine consultation"
                    loading="lazy"
                    className="h-44 w-full object-cover sm:h-full"
                  />
                  <div className="flex flex-col justify-between p-5">
                    <div>
                      <h3 className="font-display text-lg font-bold text-navy">General Medicine</h3>
                      <p className="mt-2 text-xs leading-relaxed text-muted">
                        Consultation, diagnosis and follow-up for fever, infections, BP, asthma and complex illnesses.
                      </p>
                    </div>
                    <Link
                      to="/services"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-pine-700 hover:text-pine-900"
                    >
                      <span>View Treatments</span>
                      <ArrowRightIcon className="size-3.5" />
                    </Link>
                  </div>
                </div>

                <div className="grid overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-[0_14px_40px_-24px_rgba(13,59,79,0.28)] sm:grid-cols-[0.42fr_0.58fr]">
                  <img
                    src={ASSETS.stockDiabetes}
                    alt="Blood glucose check for diabetes care"
                    loading="lazy"
                    className="h-44 w-full object-cover sm:h-full"
                  />
                  <div className="flex flex-col justify-between p-5">
                    <div>
                      <h3 className="font-display text-lg font-bold text-navy">Diabetes Care</h3>
                      <p className="mt-2 text-xs leading-relaxed text-muted">
                        Diagnosis, treatment and long-term management of diabetes and its complications.
                      </p>
                    </div>
                    <Link
                      to="/services/diabetes-thyroid"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-pine-700 hover:text-pine-900"
                    >
                      <span>View Treatments</span>
                      <ArrowRightIcon className="size-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Common Conditions */}
            <div>
              <div className="flex items-center gap-4">
                <span className="h-px flex-1 bg-pine-200/80" aria-hidden="true" />
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-navy md:text-3xl">
                  Common Conditions
                </h2>
                <span className="h-px flex-1 bg-pine-200/80" aria-hidden="true" />
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4">
                {COMMON_CONDITION_TILES.map((item) => (
                  <Link
                    key={item.label}
                    to={`/services/${item.slug}`}
                    className="group flex flex-col items-center justify-center gap-2.5 rounded-2xl border border-sand-200 bg-white px-4 py-5 text-center shadow-[0_10px_30px_-22px_rgba(13,59,79,0.35)] transition-all hover:-translate-y-0.5 hover:border-pine-500"
                  >
                    <span className="grid size-11 place-items-center rounded-xl bg-pine-50 ring-1 ring-pine-100 transition-colors group-hover:bg-pine-100">
                      <ConditionTileIcon kind={item.icon} />
                    </span>
                    <span className="text-xs font-bold text-navy">{item.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24">
            <AppointmentForm variant="compact" />
          </aside>
        </div>
      </section>

      {/* 4. Stats Bar */}
      <section className="bg-cream pt-14 md:pt-20">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <div className="grid grid-cols-2 gap-8 border-y border-gold-200/80 py-10 md:grid-cols-4 md:divide-x md:divide-gold-200/70">
            {STATS.map((stat) => (
              <div key={stat.label} className="px-2 text-center">
                <p className="font-serif text-5xl font-medium tracking-tight text-navy md:text-6xl">
                  {stat.figure}
                  {stat.accent && <span className="text-gold">{stat.accent}</span>}
                </p>
                <p className="mx-auto mt-3 max-w-[18ch] text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. About Your Doctor */}
      <section className="bg-cream py-14 md:py-20">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <SectionEyebrow>About your doctor</SectionEyebrow>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl border border-gold-200 bg-pine-900 shadow-[0_30px_60px_-30px_rgba(11,69,68,0.6)]">
                <img
                  src={ASSETS.doctorPortrait}
                  alt="Dr Gautam Gorityala portrait"
                  loading="lazy"
                  className="aspect-[4/4.6] w-full object-cover object-top"
                />
                <div className="border-t border-white/10 bg-emerald-deep px-6 py-5 text-white">
                  <p className="font-serif text-xl font-medium">{CLINIC.name}</p>
                  <p className="mt-0.5 text-sm text-pine-200">{CLINIC.role}</p>
                  <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-gold-200">
                    {CLINIC.experience}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">
                Personal care. Clinical expertise.
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-navy md:text-5xl">
                {CLINIC.name}
              </h2>
              <p className="mt-2 text-base font-semibold text-pine-700">
                {CLINIC.role} · {CLINIC.credentials}
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
                Thoughtful, personalised care for diabetes, thyroid conditions and complex medical concerns, with time to listen and explain.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  'Diabetes & thyroid care',
                  'Blood pressure management',
                  'Complex medical concerns',
                  'Care for older adults',
                ].map((bullet) => (
                  <div
                    key={bullet}
                    className="flex items-center gap-2.5 rounded-xl border border-sand-200 bg-white px-4 py-3 text-sm font-semibold text-navy"
                  >
                    <CheckIcon className="size-4 shrink-0 text-pine-700" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-gold-200/80 bg-[#fdfaf4] p-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Consulting in Hyderabad</p>
                <p className="mt-2 text-sm font-semibold text-navy">
                  Apollo Hospitals, DRDO Kanchanbagh · Padma Nursing Home · Vaidyalaya Speciality Clinics
                </p>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/doctor"
                  className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-pine-900"
                >
                  <span>Meet the Doctor</span>
                  <ArrowRightIcon className="size-4" />
                </Link>
                <Link
                  to="/doctor#qualifications"
                  className="inline-flex items-center gap-2 rounded-full border border-sand-200 bg-white px-6 py-3 text-sm font-bold text-navy transition-colors hover:border-pine-700"
                >
                  <span>View qualifications</span>
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 border-t border-gold-200/70 pt-5 text-xs font-semibold text-muted">
                <span>Patient-first approach</span>
                <span>•</span>
                <span>In-person consultations</span>
                <span>•</span>
                <span>Video follow-ups</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Practice Locations & Previous Hospitals */}
      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionEyebrow>Our practice locations</SectionEyebrow>
              <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-navy md:text-5xl">
                Expert care. Closer to you.
              </h2>
              <p className="mt-3 max-w-2xl text-base text-muted">
                Three convenient locations across Hyderabad. Consultations Monday–Saturday.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-200 bg-white px-4 py-2 text-xs font-bold text-navy">
              <MapPinIcon className="size-4 text-pine-700" />
              <span>Hyderabad, India</span>
            </span>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {CLINIC_LOCATIONS.map((loc) => (
              <div
                key={loc.number}
                className="flex flex-col justify-between rounded-2xl border border-sand-200 bg-white p-6 shadow-[0_14px_40px_-24px_rgba(13,59,79,0.28)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                      {loc.number} · {loc.areaTag}
                    </span>
                    <span className="rounded-full bg-pine-50 px-3 py-1 text-[11px] font-bold text-pine-700">
                      {loc.days}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-navy">{loc.name}</h3>
                  <p className="mt-1 text-sm text-muted">{loc.address}</p>

                  <div className="mt-5 space-y-2 border-t border-sand-200/80 pt-4">
                    {loc.timings.map((slot) => (
                      <div key={slot.label} className="flex items-center justify-between gap-3 text-sm">
                        <span className="font-medium text-muted">{slot.label}</span>
                        <span className="font-bold text-navy">{slot.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href={loc.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-sand-200 bg-sand px-4 py-2.5 text-xs font-bold text-navy transition-colors hover:border-pine-700 hover:bg-pine-50"
                >
                  <MapPinIcon className="size-4 text-pine-700" />
                  <span>Get directions</span>
                  <ArrowUpRightIcon className="size-3.5" />
                </a>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col justify-between gap-3 rounded-2xl border border-gold-200 bg-[#fdfaf4] px-6 py-4 text-sm md:flex-row md:items-center">
            <p className="font-semibold text-navy">
              <ClockIcon className="mr-2 inline size-4 text-pine-700" />
              Sunday: by prior appointment only. Call{' '}
              <a href={CLINIC.phoneHref} className="text-pine-700 underline underline-offset-2">
                {CLINIC.phoneDisplay}
              </a>
            </p>
            <p className="text-xs text-muted">Holiday timings may vary. Please call to confirm.</p>
          </div>

          <div className="mt-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">Previous hospital experience</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {PREVIOUS_HOSPITALS.map((hospital) => (
                <div
                  key={hospital.name}
                  className="rounded-xl border border-sand-200 bg-white px-4 py-3 text-sm"
                >
                  <p className="font-semibold text-navy">{hospital.name}</p>
                  <p className="mt-0.5 text-xs text-muted">{hospital.area}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Our Approach to Patient Care */}
      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <SectionEyebrow>Why Dr Gautam</SectionEyebrow>
          <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-navy md:text-5xl">
            Our Approach to Patient Care.
          </h2>
          <p className="mt-3 max-w-2xl text-base text-muted">
            Thoughtful care for long-term conditions, with one physician who takes time to understand you.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {APPROACH_CARDS.map((card) => (
              <div
                key={card.number}
                className="rounded-2xl border border-sand-200 bg-white p-6 shadow-[0_14px_40px_-24px_rgba(13,59,79,0.22)]"
              >
                <span className="font-serif text-2xl font-medium text-gold">{card.number}</span>
                <h3 className="mt-3 font-display text-lg font-bold text-navy">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{card.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gold-200 bg-white px-6 py-5">
            <p className="font-serif text-xl font-medium text-navy">Personal care. A clearer path forward.</p>
            <Link
              to="/doctor"
              className="inline-flex items-center gap-2 rounded-full bg-pine-700 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-pine-900"
            >
              <span>Meet Dr Gautam</span>
              <ArrowRightIcon className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Your Consultation Journey */}
      <section className="bg-emerald-deep py-16 text-white md:py-24">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionEyebrow light>Your visit</SectionEyebrow>
              <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-white md:text-5xl">
                Your Consultation Journey.
              </h2>
              <p className="mt-3 max-w-2xl text-base text-pine-100">
                From your first call to your follow-up, know what to expect at every step.
              </p>
            </div>
            <Link
              to="/contact#appointment"
              className="inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3 text-sm font-bold text-emerald-deep transition-colors hover:bg-white"
            >
              <span>Book an appointment</span>
              <ArrowUpRightIcon className="size-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STEPS.map((step) => (
              <div key={step.number} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <span className="font-serif text-2xl font-medium text-gold-200">{step.number}</span>
                <h3 className="mt-3 font-display text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-pine-200">{step.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_FIGURES.map((fig) => (
              <figure key={fig.label} className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                <img
                  src={fig.image}
                  alt={fig.label}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <figcaption className="px-4 py-3 text-xs font-semibold text-pine-100">{fig.label}</figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm">
            <a href={CLINIC.phoneHref} className="inline-flex items-center gap-2 font-bold text-gold-200 hover:text-white">
              <PhoneIcon className="size-4" />
              <span>Appointments: {CLINIC.phoneDisplay}</span>
            </a>
            <Link to="/facilities" className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-gold-200">
              <span>Explore our approach</span>
              <ArrowRightIcon className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Conditions We Treat */}
      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <SectionEyebrow>Areas of expertise</SectionEyebrow>
          <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-navy md:text-5xl">
            Conditions We Treat.
          </h2>
          <p className="mt-3 max-w-2xl text-base text-muted">
            Choose a condition to see how it is evaluated and treated.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CONDITION_GROUPS.map((group) => (
              <div
                key={group.number}
                className="flex flex-col justify-between rounded-2xl border border-sand-200 bg-white p-6 shadow-[0_14px_40px_-24px_rgba(13,59,79,0.22)]"
              >
                <div>
                  <span className="font-serif text-xl font-medium text-gold">{group.number}</span>
                  <h3 className="mt-2 font-display text-lg font-bold text-navy">{group.title}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.conditions.map((condition) => (
                      <Link
                        key={condition}
                        to={`/services/${group.slug}`}
                        className="rounded-full border border-sand-200 bg-sand px-3 py-1 text-xs font-semibold text-ink transition-colors hover:border-pine-500 hover:bg-pine-50"
                      >
                        {condition}
                      </Link>
                    ))}
                  </div>
                </div>

                <Link
                  to={`/services/${group.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-pine-700 hover:text-pine-900"
                >
                  <span>View care</span>
                  <ArrowRightIcon className="size-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Health Tips */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionEyebrow>Health tips</SectionEyebrow>
              <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-navy md:text-5xl">
                Health Tips from Your Physician.
              </h2>
              <p className="mt-3 max-w-2xl text-base text-muted">
                Small, practical habits that make long-term conditions easier to manage.
              </p>
            </div>
            <Link
              to="/patient-guide"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-pine-700 hover:text-pine-900"
            >
              <span>View Patient Guide</span>
              <ArrowRightIcon className="size-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {HEALTH_TIPS.map((tip) => (
              <div
                key={tip.number}
                className="flex flex-col justify-between rounded-2xl border border-sand-200 bg-cream/70 p-6"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-pine-700">
                    {tip.tag} · {tip.number}
                  </p>
                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-navy">{tip.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{tip.text}</p>
                </div>
                <Link
                  to={`/services/${tip.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-pine-700 hover:text-pine-900"
                >
                  <span>{tip.linkLabel}</span>
                  <ArrowRightIcon className="size-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Community Service */}
      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <SectionEyebrow>Community service</SectionEyebrow>
          <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-navy md:text-5xl">
            Beyond the clinic, serving the community.
          </h2>
          <p className="mt-3 max-w-2xl text-base text-muted">
            During the COVID-19 pandemic and since, Dr. Gorityala has supported patients and families well beyond his consulting rooms.
          </p>

          <blockquote className="mt-8 rounded-2xl border border-gold-200 bg-[#fdfaf4] p-7 md:p-9">
            <p className="font-serif text-xl font-medium italic leading-relaxed text-navy md:text-2xl">
              “{COMMUNITY.quote}”
            </p>
            <footer className="mt-3 text-sm font-bold text-pine-700">— {COMMUNITY.quoteBy}</footer>
          </blockquote>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMMUNITY.items.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-sand-200 bg-white p-6 shadow-[0_14px_40px_-24px_rgba(13,59,79,0.2)]"
              >
                {item.figure && <p className="font-serif text-3xl font-medium text-gold">{item.figure}</p>}
                <h3 className="mt-2 font-display text-base font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Patient Stories */}
      <section className="bg-emerald-deep py-16 text-white md:py-24">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <SectionEyebrow light>Patient stories</SectionEyebrow>
          <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-white md:text-5xl">
            In their own words.
          </h2>
          <p className="mt-3 max-w-2xl text-base text-pine-100">
            Real experiences from patients who have trusted Dr. Gorityala with their healthcare.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((story) => (
              <article key={story.name} className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-6">
                <div>
                  <div className="flex items-center gap-1 text-gold" aria-label={`${story.rating} out of 5 stars`}>
                    {Array.from({ length: story.rating }).map((_, idx) => (
                      <StarIcon key={idx} className="size-4" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-pine-100">“{story.text}”</p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                  <span className="grid size-10 place-items-center rounded-full bg-gold/20 font-serif text-base font-semibold text-gold-200">
                    {story.initial}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-white">{story.name}</p>
                    <p className="text-xs text-pine-200">{story.note}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 13. FAQs */}
      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <SectionEyebrow>Questions</SectionEyebrow>
          <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-navy md:text-5xl">
            Frequently Asked Questions.
          </h2>
          <p className="mt-3 max-w-2xl text-base text-muted">
            Quick answers about timings, booking and what to bring.
          </p>

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[0.42fr_0.58fr]">
            <NeedAssistanceCard />
            <FaqAccordion items={homeFaqs} />
          </div>
        </div>
      </section>

      {/* 14. Bottom CTA */}
      <CtaBanner />
    </>
  );
}
