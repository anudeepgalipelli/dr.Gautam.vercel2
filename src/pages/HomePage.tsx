import { Link } from 'react-router-dom';
import { AppointmentForm } from '../components/AppointmentForm';
import { FaqAccordion, NeedAssistanceCard } from '../components/FaqAccordion';
import {
  AppleIcon,
  ArrowRightIcon,
  BottleIcon,
  BriefcaseMedicalIcon,
  CalendarIcon,
  ChevronRightIcon,
  ClinicBuildingIllustration,
  ClipboardCheckIcon,
  ClipboardPlusIcon,
  DropIcon,
  ElderlyIcon,
  GlucometerIcon,
  HandHeartIcon,
  HeartOutlineIcon,
  HeartPulseIcon,
  HospitalBuildingIcon,
  LabFlaskIcon,
  LungsIcon,
  MapPinIcon,
  MoonIcon,
  PhoneIcon,
  ScaleIcon,
  SearchPlusIcon,
  ShieldIcon,
  StethoscopeIcon,
  SunIcon,
  ThermometerIcon,
  ThyroidIcon,
  UserIcon,
  UsersIcon,
  VideoLaptopIcon,
} from '../components/Icons';
import { CtaBanner, SectionEyebrow } from '../components/Layout';
import { ServiceIcon } from '../components/ServiceCard';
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
  const cls = 'size-11 text-pine-700 transition-transform group-hover:scale-110';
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

function ApproachCardIcon({ idx, featured }: { idx: number; featured: boolean }) {
  const cls = `text-gold ${featured ? 'size-14' : 'size-11'}`;
  switch (idx) {
    case 0:
      return <DropIcon className={cls} />;
    case 1:
      return <UserIcon className={cls} />;
    case 2:
      return <ShieldIcon className={cls} />;
    case 3:
      return <SearchPlusIcon className={cls} />;
    case 4:
      return <HeartOutlineIcon className={cls} />;
    default:
      return <MapPinIcon className={cls} />;
  }
}

function JourneyStepIcon({ idx }: { idx: number }) {
  const cls = 'text-[#d6b475] size-14';
  switch (idx) {
    case 0:
      return <CalendarIcon className={cls} />;
    case 1:
      return <ClipboardPlusIcon className={cls} />;
    case 2:
      return <StethoscopeIcon className={cls} />;
    default:
      return <ClipboardCheckIcon className={cls} />;
  }
}

function JourneyFigureIcon({ idx }: { idx: number }) {
  const cls = 'text-[#d6b475] size-7 shrink-0';
  switch (idx) {
    case 0:
      return <StethoscopeIcon className={cls} />;
    case 1:
      return <DropIcon className={cls} />;
    case 2:
      return <LabFlaskIcon className={cls} />;
    default:
      return <AppleIcon className={cls} />;
  }
}

function CommunityCardIcon({ kind }: { kind: (typeof COMMUNITY.items)[number]['icon'] }) {
  const cls = 'size-8 text-gold';
  switch (kind) {
    case 'phone':
      return <PhoneIcon className={cls} />;
    case 'kit':
      return <BriefcaseMedicalIcon className={cls} />;
    case 'oxygen':
      return <BottleIcon className={cls} />;
    case 'hands':
      return <HeartOutlineIcon className={cls} />;
  }
}

export function HomePage() {
  const homeFaqs = FAQS.slice(0, 6);

  return (
    <>
      {/* 0. Hero */}
      <section className="relative isolate overflow-hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 640"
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
            <filter id="hb-blur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="16" />
            </filter>
            <pattern id="hb-dots" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.3" fill="#11696b" fillOpacity="0.1" />
            </pattern>
          </defs>
          <rect width="1440" height="640" fill="url(#hb-bg)" />
          <g filter="url(#hb-blur)" opacity="0.55">
            <rect x="460" y="20" width="120" height="580" rx="10" fill="#ffffff" />
            <rect x="610" y="50" width="95" height="550" rx="10" fill="#eff8f6" />
            <rect x="740" y="10" width="140" height="600" rx="10" fill="#ffffff" />
            <rect x="910" y="40" width="110" height="560" rx="10" fill="#dff1ee" />
            <rect x="1060" y="20" width="150" height="590" rx="10" fill="#ffffff" />
          </g>
          <ellipse cx="780" cy="300" rx="520" ry="300" fill="url(#hb-glow)" />
          <rect x="0" y="0" width="1440" height="640" fill="url(#hb-dots)" opacity="0.55" />
          <g stroke="#11696b" strokeOpacity="0.14" strokeWidth="3" strokeLinecap="round">
            <path d="M90 110v22M79 121h22" />
            <path d="M585 450v26M572 463h26" />
          </g>
        </svg>

        <div className="mx-auto grid max-w-[90rem] items-end gap-8 px-5 pt-12 md:px-8 lg:grid-cols-[1.4fr_0.8fr_0.95fr] lg:gap-4 lg:pt-10">
          <div className="pb-2 lg:pb-14 lg:pt-4">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-pine-700 md:text-sm">
              Expert care for diabetes &amp; general medicine
            </p>
            <h1 className="mt-4 font-display text-[2.4rem] font-extrabold leading-[1.1] tracking-tight text-navy sm:text-5xl lg:text-[2.6rem] xl:text-5xl 2xl:text-[3.15rem]">
              Expert General Medicine &amp; Diabetes Care
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/80">
              Diagnosis and treatment for common and complex illnesses, and personalised diabetes management for a healthier life.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/contact#appointment"
                className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-lg bg-pine-700 px-7 py-3.5 font-bold text-white shadow-[0_14px_30px_-14px_rgba(17,105,107,0.9)] transition-colors hover:bg-pine-900"
              >
                <CalendarIcon className="size-5" />
                <span>Book Appointment</span>
              </Link>
              <Link
                to="/services"
                className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border-2 border-pine-700 bg-white/70 px-7 py-3 font-bold text-pine-700 transition-colors hover:bg-pine-700 hover:text-white"
              >
                <span>Explore Treatments</span>
                <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Center Cutout Portrait */}
          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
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
              className="relative mx-auto block w-full drop-shadow-[0_20px_30px_rgba(13,59,79,0.18)]"
            />
          </div>

          {/* Right Quick Speciality Cards */}
          <div className="flex flex-col gap-4 pb-10 lg:self-center lg:pb-6">
            <Link
              to="/services"
              className="group flex items-center gap-4 rounded-2xl border border-white bg-white/75 p-4 shadow-[0_14px_40px_-24px_rgba(13,59,79,0.45)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white xl:p-5"
            >
              <span className="grid size-16 shrink-0 place-items-center rounded-full bg-gradient-to-br from-pine-100 to-pine-200 text-pine-700 xl:size-[4.5rem]">
                <SearchPlusIcon className="size-8" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-lg font-bold text-navy xl:text-xl">General Medicine</span>
                <span className="mt-0.5 block text-sm leading-snug text-muted xl:text-[15px]">
                  Fever, infections, BP, asthma and complex illnesses
                </span>
              </span>
              <ChevronRightIcon className="size-5 shrink-0 text-navy/60 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              to="/services/diabetes-thyroid"
              className="group flex items-center gap-4 rounded-2xl border border-white bg-white/75 p-4 shadow-[0_14px_40px_-24px_rgba(13,59,79,0.45)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white xl:p-5"
            >
              <span className="grid size-16 shrink-0 place-items-center rounded-full bg-gradient-to-br from-pine-100 to-pine-200 text-pine-700 xl:size-[4.5rem]">
                <DropIcon className="size-8" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-lg font-bold text-navy xl:text-xl">Diabetes Care</span>
                <span className="mt-0.5 block text-sm leading-snug text-muted xl:text-[15px]">
                  Comprehensive diabetes management and prevention
                </span>
              </span>
              <ChevronRightIcon className="size-5 shrink-0 text-navy/60 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* 1. Dark Feature Strip */}
      <div className="bg-gradient-to-r from-navy via-pine-900 to-navy text-white">
        <ul className="mx-auto grid max-w-[90rem] grid-cols-2 gap-y-5 px-5 py-5 md:px-8 lg:grid-cols-4 lg:divide-x lg:divide-white/25">
          {[
            { icon: UsersIcon, label: 'Personalised Consultation' },
            { icon: GlucometerIcon, label: 'Holistic Diabetes Management' },
            { icon: ElderlyIcon, label: 'Geriatric & Chronic Care' },
            { icon: ShieldIcon, label: 'Safe & Evidence-based Treatment' },
          ].map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3 lg:justify-center lg:px-4">
              <Icon className="size-8 shrink-0 text-pine-200" />
              <span className="font-semibold leading-tight">{label}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 2. Specialities, Common Conditions & Sticky Form */}
      <section className="bg-gradient-to-b from-white to-cream py-14 md:py-16">
        <div className="mx-auto grid max-w-[90rem] items-start gap-10 px-5 md:px-8 lg:grid-cols-[1fr_22rem] xl:grid-cols-[1fr_25rem]">
          <div>
            <h2 className="rule-heading font-display text-2xl font-extrabold tracking-tight text-navy md:text-[2rem]">
              <span className="text-center">Our Specialities</span>
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <Link
                to="/services"
                className="group flex h-full overflow-hidden rounded-2xl bg-white ring-1 ring-sand-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-24px_rgba(13,59,79,0.45)]"
              >
                <div className="w-[45%] shrink-0 overflow-hidden">
                  <img
                    src={ASSETS.stockConsult}
                    alt="General medicine consultation"
                    loading="lazy"
                    className="size-full min-h-44 object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-xl font-bold text-navy md:text-[1.35rem]">General Medicine</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink/75">
                    Consultation, diagnosis and follow-up for fever, infections, BP, asthma and complex illnesses.
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 font-bold text-pine-700">
                    <span>View Treatments</span>
                    <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>

              <Link
                to="/services/diabetes-thyroid"
                className="group flex h-full overflow-hidden rounded-2xl bg-white ring-1 ring-sand-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-24px_rgba(13,59,79,0.45)]"
              >
                <div className="w-[45%] shrink-0 overflow-hidden">
                  <img
                    src={ASSETS.stockDiabetes}
                    alt="Blood glucose check for diabetes care"
                    loading="lazy"
                    className="size-full min-h-44 object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-xl font-bold text-navy md:text-[1.35rem]">Diabetes Care</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink/75">
                    Diagnosis, treatment and long-term management of diabetes and its complications.
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 font-bold text-pine-700">
                    <span>View Treatments</span>
                    <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </div>

            <h2 className="rule-heading mt-14 font-display text-2xl font-extrabold tracking-tight text-navy md:text-[2rem]">
              <span className="text-center">Common Conditions</span>
            </h2>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-7">
              {COMMON_CONDITION_TILES.map((item) => (
                <Link
                  key={item.label}
                  to={`/services/${item.slug}`}
                  className="group flex h-full flex-col items-center justify-center gap-3 rounded-xl bg-white px-2 py-5 text-center ring-1 ring-pine-200/70 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-20px_rgba(13,59,79,0.45)] hover:ring-pine-500"
                >
                  <ConditionTileIcon kind={item.icon} />
                  <span className="text-[15px] font-bold leading-tight text-navy">{item.label}</span>
                </Link>
              ))}
            </div>
          </div>

          <aside>
            <div className="lg:sticky lg:top-28">
              <AppointmentForm variant="compact" />
            </div>
          </aside>
        </div>
      </section>

      {/* 3. Stats Strip */}
      <section className="bg-cream pt-14 md:pt-20">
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
        <div className="mx-auto mt-14 max-w-[90rem] px-5 md:mt-20 md:px-8">
          <span className="block h-px bg-gold/60" />
        </div>
      </section>

      {/* 4. About Your Doctor */}
      <section className="bg-cream py-14 md:py-20">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <div className="flex items-center gap-6">
            <span className="h-px w-16 bg-gold" aria-hidden="true" />
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-ink md:text-base">
              About your doctor
            </p>
          </div>

          <div className="mt-10 grid items-center gap-14 lg:grid-cols-[0.78fr_1fr] lg:gap-16 xl:gap-20">
            {/* Left Portrait Stack */}
            <div className="relative mx-auto w-full max-w-[34rem] pl-4 pt-3 lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute bottom-8 left-0 right-10 top-0 rounded-[2.75rem] border-[1.5px] border-gold/70 [mask-image:linear-gradient(135deg,#000_35%,transparent_70%)]"
              />
              <div className="relative aspect-[5/7] overflow-hidden rounded-[2.25rem] bg-[radial-gradient(circle_at_50%_32%,#2f958b_0%,#14655f_45%,#0b4544_100%)] shadow-[0_30px_60px_-30px_rgba(11,69,68,0.6)]">
                <img
                  src={ASSETS.doctorCutout}
                  alt="Dr Gautam Gorityala"
                  loading="lazy"
                  className="absolute bottom-0 left-1/2 w-[112%] max-w-none -translate-x-1/2 object-contain object-bottom"
                />
                <div className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-[#0b4544] via-[#0b4544]/85 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 pr-32 text-white md:p-9 md:pr-44">
                  <span className="block h-0.5 w-12 bg-gold" aria-hidden="true" />
                  <p className="mt-4 font-serif text-2xl font-medium tracking-tight md:text-3xl">{CLINIC.name}</p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80">
                    {CLINIC.role}
                  </p>
                </div>
              </div>

              <div className="absolute -right-3 bottom-6 rounded-2xl border border-gold-200 bg-[#fdfaf4] px-6 py-4 text-center shadow-[0_18px_40px_-20px_rgba(11,69,68,0.45)] md:-right-6 md:bottom-8 md:px-8 md:py-5">
                <p className="font-serif text-3xl font-medium text-pine-950 md:text-[2.6rem] md:leading-tight">
                  9+ Years
                </p>
                <p className="mt-0.5 font-serif text-sm italic text-ink/80 md:text-base">of medical practice</p>
              </div>
            </div>

            {/* Right Doctor Details */}
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-pine-950 md:text-base">
                Personal care. Clinical expertise.
              </p>
              <h2 className="mt-3 max-w-[10ch] font-serif text-5xl font-semibold leading-[0.95] tracking-tight text-pine-950 sm:text-6xl xl:text-[5.4rem]">
                {CLINIC.name}
              </h2>
              <p className="mt-4 text-xl text-ink/80 md:text-2xl">{CLINIC.role}</p>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <span className="h-px w-14 bg-gold" aria-hidden="true" />
                <span className="rounded-full border border-gold/70 bg-[#f8eedd] px-6 py-1.5 font-serif text-lg text-pine-950">
                  {CLINIC.credentials}
                </span>
              </div>

              <p className="mt-7 max-w-xl font-serif text-xl leading-snug text-ink md:text-2xl">
                Thoughtful, personalised care for diabetes, thyroid conditions and complex medical concerns, with time to listen and explain.
              </p>

              <ul className="mt-7 grid gap-4 sm:grid-cols-2">
                {[
                  { icon: DropIcon, label: 'Diabetes & thyroid care' },
                  { icon: HeartPulseIcon, label: 'Blood pressure management' },
                  { icon: ClipboardCheckIcon, label: 'Complex medical concerns' },
                  { icon: UsersIcon, label: 'Care for older adults' },
                ].map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-4 rounded-xl border border-gold-200 bg-white/40 px-6 py-4"
                  >
                    <Icon className="size-12 shrink-0 text-gold" />
                    <span className="h-12 w-px shrink-0 bg-gold-200" aria-hidden="true" />
                    <span className="font-serif text-xl leading-tight text-pine-950">{label}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <p className="flex items-center gap-2 text-lg font-medium text-pine-950">
                  <MapPinIcon className="size-5 text-gold" />
                  <span>Consulting in Hyderabad</span>
                </p>
                <p className="mt-1.5 text-sm text-ink/75 md:text-base">
                  Apollo Hospitals, DRDO Kanchanbagh <span className="mx-2.5 text-gold">•</span> Padma Nursing Home{' '}
                  <span className="mx-2.5 text-gold">•</span> Vaidyalaya Speciality Clinics
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-7">
                <Link
                  to="/doctor"
                  className="group inline-flex items-center gap-3 rounded-full bg-pine-900 px-10 py-4 text-lg font-semibold text-white transition-colors hover:bg-pine-700"
                >
                  <span>Meet the Doctor</span>
                  <ArrowRightIcon className="size-6 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/doctor#qualifications"
                  className="border-b-2 border-gold pb-1 text-lg font-medium text-pine-950 transition-colors hover:text-pine-700"
                >
                  View qualifications
                </Link>
              </div>
            </div>
          </div>

          <ul className="mt-14 grid gap-6 border-t border-gold/60 pt-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-gold-200">
            {[
              { icon: HandHeartIcon, label: 'Patient-first approach' },
              { icon: HospitalBuildingIcon, label: 'In-person consultations' },
              { icon: VideoLaptopIcon, label: 'Video follow-ups' },
            ].map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-6 sm:justify-center sm:px-4">
                <Icon className="size-14 shrink-0 text-gold" />
                <span className="font-serif text-xl text-pine-950 md:text-2xl">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Practice Locations & Previous Hospitals */}
      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
            <div>
              <div className="flex items-center gap-5">
                <span className="h-[3px] w-14 rounded-full bg-gold" aria-hidden="true" />
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-pine-950">
                  Our practice locations
                </p>
              </div>
              <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-pine-950 md:text-6xl xl:text-[4.2rem]">
                Expert care. Closer to you.
              </h2>
              <p className="mt-4 text-lg text-ink/75 md:text-xl">
                Three convenient locations across Hyderabad. Consultations Monday–Saturday.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2.5 self-start rounded-full border border-gold/70 px-6 py-3 text-lg text-pine-950 md:mt-6">
              <MapPinIcon className="size-6 text-gold" />
              <span>Hyderabad, India</span>
            </span>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {CLINIC_LOCATIONS.map((loc, idx) => (
              <article
                key={loc.number}
                className="flex h-full flex-col rounded-[1.75rem] border-t-[3px] border-gold bg-[#fffdf8] px-6 pb-6 pt-5 shadow-[0_18px_40px_-28px_rgba(98,72,30,0.45)] ring-1 ring-gold-200"
              >
                <span className="self-start border-b-2 border-gold pb-1 font-serif text-2xl text-gold">
                  {loc.number}
                </span>

                <div className="-mt-4 px-2 sm:px-6">
                  <ClinicBuildingIllustration variant={idx as 0 | 1 | 2} />
                </div>

                <p className="mt-3 text-sm font-bold uppercase tracking-[0.2em] text-pine-950">{loc.areaTag}</p>
                <h3 className="mt-2 font-serif text-[1.9rem] font-medium leading-tight tracking-tight text-pine-950">
                  {loc.name}
                </h3>
                <p className="mt-2 flex items-start gap-2.5 text-ink/80">
                  <MapPinIcon className="mt-0.5 size-5 shrink-0 text-gold" />
                  <span>{loc.address}</span>
                </p>

                <div className="mt-5 flex-1 border-t border-gold-200 pt-4">
                  <p className="text-sm font-bold uppercase tracking-[0.2em] text-pine-950">{loc.days}</p>
                  <ul className="mt-3 space-y-2.5">
                    {loc.timings.map((slot) => (
                      <li key={slot.label} className="grid grid-cols-[1.75rem_1fr_auto] items-center gap-2">
                        {slot.label === 'Evening' ? (
                          <MoonIcon className="size-5 text-gold" />
                        ) : (
                          <SunIcon className="size-6 text-gold" />
                        )}
                        <span className="text-ink/75">{slot.label}</span>
                        <span className="font-semibold text-ink">{slot.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={loc.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-6 flex items-center justify-center gap-3 rounded-xl bg-pine-900 px-6 py-3.5 text-lg font-semibold text-white shadow-[0_10px_20px_-12px_rgba(11,74,77,0.9)] transition-colors hover:bg-pine-700"
                >
                  <span>Get directions</span>
                  <ArrowRightIcon className="size-6 transition-transform group-hover:translate-x-1" />
                </a>
              </article>
            ))}
          </div>

          <div className="mt-6">
            <div className="flex flex-col gap-3 rounded-2xl bg-[#e6efe9] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-5 text-lg font-semibold text-pine-950">
                <PhoneIcon className="size-7 shrink-0 text-pine-900" />
                <span className="hidden h-8 w-px bg-pine-900/30 sm:block" aria-hidden="true" />
                <span>Sunday: by prior appointment only.</span>
              </p>
              <a href={CLINIC.phoneHref} className="text-xl font-bold text-pine-950 hover:text-pine-700">
                Call {CLINIC.phoneDisplay}
              </a>
            </div>
            <p className="mt-2 px-4 text-sm text-ink/70">Holiday timings may vary. Please call to confirm.</p>
          </div>

          <div className="mt-14">
            <div className="flex items-center gap-6">
              <h3 className="font-serif text-3xl font-medium tracking-tight text-pine-950 sm:shrink-0 md:text-[2.4rem]">
                Previous hospital experience
              </h3>
              <span className="hidden h-0.5 flex-1 bg-gold/80 sm:block" aria-hidden="true" />
            </div>

            <ul className="mt-7 grid gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
              {PREVIOUS_HOSPITALS.map((hospital, idx) => (
                <li
                  key={hospital.name}
                  className={`px-1 sm:px-4 lg:px-6 ${
                    idx % 4 !== 0 ? 'lg:border-l lg:border-gold-200' : ''
                  } ${idx % 2 !== 0 ? 'sm:border-l sm:border-gold-200' : ''}`}
                >
                  <span className="block text-lg font-medium text-pine-950">{hospital.name}</span>
                  <span className="text-ink/70">{hospital.area}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. Our Approach to Patient Care */}
      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <div className="flex items-center gap-5">
                <span className="h-0.5 w-16 bg-gold" aria-hidden="true" />
                <p className="font-serif text-sm font-semibold uppercase tracking-[0.25em] text-pine-950 md:text-base">
                  Why Dr Gautam
                </p>
              </div>
              <h2 className="mt-5 font-serif text-5xl font-semibold leading-[1.02] tracking-tight text-pine-950 md:text-7xl xl:text-[5rem]">
                Our Approach to
                <span className="block font-medium italic">Patient Care.</span>
              </h2>
            </div>

            <div className="lg:border-l lg:border-gold lg:pl-12">
              <p className="max-w-xl text-xl leading-relaxed text-pine-950/90 md:text-2xl">
                Thoughtful care for long-term conditions, with one physician who takes time to understand you.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {APPROACH_CARDS.map((card, idx) => {
              const featured = idx === 0;
              return (
                <article
                  key={card.number}
                  className={`group relative flex h-full flex-col rounded-2xl p-7 transition-all duration-300 md:p-8 ${
                    featured
                      ? 'bg-pine-900 text-white shadow-[0_24px_50px_-28px_rgba(11,74,77,0.8)]'
                      : 'border border-gold-200 bg-[#fffdf8] hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(98,72,30,0.45)]'
                  }`}
                >
                  <span className="absolute right-7 top-6 font-serif text-2xl text-gold">{card.number}</span>
                  <span
                    className={`grid size-[4.5rem] place-items-center rounded-xl ${
                      featured ? '' : 'bg-[#f4ead8]'
                    }`}
                  >
                    <ApproachCardIcon idx={idx} featured={featured} />
                  </span>
                  <h3
                    className={`mt-5 font-serif text-[1.75rem] font-semibold leading-tight tracking-tight ${
                      featured ? 'text-white' : 'text-pine-950'
                    }`}
                  >
                    {card.title}
                  </h3>
                  <p className={`mt-3 text-lg leading-relaxed ${featured ? 'text-white/90' : 'text-ink/80'}`}>
                    {card.text}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-14 flex flex-col gap-6 border-t border-gold/70 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-serif text-3xl font-medium text-pine-950 md:text-[2.6rem]">
              Personal care. A clearer path forward.
            </p>
            <Link
              to="/doctor"
              className="group inline-flex items-center justify-center gap-3 rounded-xl bg-pine-900 px-10 py-4 font-serif text-2xl text-white shadow-[0_14px_30px_-14px_rgba(11,74,77,0.8)] transition-colors hover:bg-pine-700"
            >
              <span>Meet Dr Gautam</span>
              <ArrowRightIcon className="size-7 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Your Consultation Journey */}
      <section className="bg-[#0b3a34] py-16 text-white md:py-24">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_1fr_auto] lg:gap-12">
            <div>
              <SectionEyebrow light>Your visit</SectionEyebrow>
              <h2 className="mt-5 font-serif text-5xl font-medium leading-[1.05] tracking-tight md:text-6xl xl:text-[4.2rem]">
                Your Consultation{' '}
                <span className="block italic text-[#d6b475]">Journey.</span>
              </h2>
            </div>

            <div className="lg:border-l lg:border-[#d6b475]/60 lg:py-6 lg:pl-10">
              <p className="max-w-md text-lg leading-relaxed text-white/85">
                From your first call to your follow-up, know what to expect at every step.
              </p>
            </div>

            <Link
              to="/contact#appointment"
              className="group inline-flex items-center gap-2.5 self-start rounded-full bg-cream px-7 py-3.5 text-lg font-semibold text-pine-950 transition-colors hover:bg-white lg:self-end"
            >
              <span>Book an appointment</span>
              <ArrowRightIcon className="size-5 -rotate-45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-0">
            <div className="pointer-events-none absolute inset-x-0 top-6 hidden h-px bg-[#d6b475]/80 lg:block" aria-hidden="true" />
            {JOURNEY_STEPS.map((step, idx) => (
              <li key={step.number} className="relative">
                <div className="relative z-10 grid size-12 place-items-center rounded-full border border-[#d6b475] bg-[#0b3a34] font-serif text-xl text-white lg:mx-auto">
                  {step.number}
                </div>
                <div
                  className={`mt-8 lg:pr-6 ${idx > 0 ? 'lg:border-l lg:border-[#d6b475]/50 lg:pl-8' : 'lg:pl-2'}`}
                >
                  <JourneyStepIcon idx={idx} />
                  <h3 className="mt-5 font-serif text-[1.9rem] font-medium leading-tight tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-white/85">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
            {JOURNEY_FIGURES.map((fig, idx) => (
              <figure key={fig.label}>
                <img
                  src={fig.image}
                  alt={fig.label}
                  loading="lazy"
                  className="aspect-[16/11] w-full rounded-2xl object-cover"
                />
                <figcaption className="mt-4 flex items-center gap-3 text-lg text-white/95 md:text-xl">
                  <JourneyFigureIcon idx={idx} />
                  <span>{fig.label}</span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-[#d6b475]/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <a href={CLINIC.phoneHref} className="flex items-center gap-4 text-lg text-white/95 hover:text-white">
              <PhoneIcon className="size-6 text-[#d6b475]" />
              <span>Appointments: {CLINIC.phoneDisplay}</span>
            </a>
            <Link to="/facilities" className="group inline-flex items-center gap-3 text-lg text-white/95 hover:text-white">
              <span>Explore our approach</span>
              <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Conditions We Treat */}
      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            <div>
              <SectionEyebrow>Areas of expertise</SectionEyebrow>
              <h2 className="mt-5 font-serif text-[2.6rem] font-medium leading-[1.05] tracking-tight text-pine-950 md:text-6xl xl:text-[4rem]">
                Conditions <span className="italic">We Treat.</span>
              </h2>
            </div>
            <div className="lg:border-l lg:border-gold lg:py-4 lg:pl-10">
              <p className="max-w-lg text-lg text-ink/80">
                Choose a condition to see how it is evaluated and treated.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CONDITION_GROUPS.map((group) => (
              <article
                key={group.number}
                className="flex flex-col rounded-2xl border border-gold-200 bg-[#fffdf8] p-7 transition-shadow duration-300 hover:shadow-[0_24px_50px_-30px_rgba(98,72,30,0.4)]"
              >
                <div className="flex items-start justify-between">
                  <span className="grid size-16 place-items-center rounded-xl bg-[#f4ead8] text-gold">
                    <ServiceIcon slug={group.slug} className="size-9" />
                  </span>
                  <span className="font-serif text-2xl text-gold">{group.number}</span>
                </div>

                <h3 className="mt-5 font-serif text-[1.75rem] font-medium leading-tight tracking-tight text-pine-950">
                  {group.title}
                </h3>

                <ul className="mt-5 flex-1 divide-y divide-gold-200/70 border-t border-gold-200/70">
                  {group.conditions.map((condition) => (
                    <li key={condition}>
                      <Link
                        to={`/services/${group.slug}`}
                        className="block py-2.5 text-[17px] text-ink/85 transition-colors hover:text-pine-900"
                      >
                        {condition}
                      </Link>
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/services/${group.slug}`}
                  className="group mt-6 inline-flex items-center gap-2 self-start border-b-2 border-gold pb-0.5 font-semibold text-pine-950"
                >
                  <span>View care</span>
                  <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Health Tips */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
            <div>
              <SectionEyebrow>Health tips</SectionEyebrow>
              <h2 className="mt-5 font-serif text-[2.6rem] font-medium leading-[1.05] tracking-tight text-pine-950 md:text-6xl xl:text-[4rem]">
                Health Tips from{' '}
                <span className="block italic">Your Physician.</span>
              </h2>
            </div>

            <div className="lg:border-l lg:border-gold lg:py-4 lg:pl-10">
              <p className="max-w-lg text-lg text-ink/80">
                Small, practical habits that make long-term conditions easier to manage.
              </p>
              <Link
                to="/patient-guide"
                className="group mt-5 inline-flex items-center gap-2 border-b-2 border-gold pb-1 text-lg font-semibold text-pine-950"
              >
                <span>View Patient Guide</span>
                <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {HEALTH_TIPS.map((tip) => (
              <Link
                key={tip.number}
                to={`/services/${tip.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-gold-200 border-t-[3px] border-t-gold bg-[#fffdf8] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(98,72,30,0.45)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8a6a2f]">{tip.tag}</span>
                  <span className="font-serif text-xl text-gold/80">{tip.number}</span>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-medium leading-snug text-pine-950">{tip.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink/75">{tip.text}</p>
                <span className="mt-6 flex items-center justify-between border-t border-gold-200 pt-4 font-semibold text-pine-950">
                  <span>{tip.linkLabel}</span>
                  <ArrowRightIcon className="size-5 text-gold transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Community Service */}
      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            <div>
              <SectionEyebrow>Community service</SectionEyebrow>
              <h2 className="mt-5 font-serif text-[2.6rem] font-medium leading-[1.05] tracking-tight text-pine-950 md:text-6xl xl:text-[4rem]">
                Beyond the clinic, <span className="italic">serving the community.</span>
              </h2>
            </div>
            <div className="lg:border-l lg:border-gold lg:py-4 lg:pl-10">
              <p className="max-w-lg text-lg text-ink/80">
                During the COVID-19 pandemic and since, Dr. Gorityala has supported patients and families well beyond his consulting rooms.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="flex flex-col justify-between rounded-2xl bg-[#0b3a34] p-8 text-white md:p-10">
              <div>
                <span aria-hidden="true" className="block font-serif text-[7rem] leading-none text-[#d6b475]">
                  “
                </span>
                <blockquote className="-mt-8 font-serif text-2xl italic leading-relaxed text-white md:text-[1.9rem]">
                  {COMMUNITY.quote}
                </blockquote>
              </div>
              <p className="mt-10 flex items-center gap-4 text-xs font-bold uppercase tracking-[0.22em] text-[#d6b475]">
                <span className="h-0.5 w-10 bg-[#d6b475]" aria-hidden="true" />
                <span>{COMMUNITY.quoteBy}</span>
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {COMMUNITY.items.map((item) => (
                <div key={item.title} className="rounded-2xl border border-gold-200 bg-[#fffdf8] p-7">
                  <span className="grid size-14 place-items-center rounded-xl bg-[#f4ead8]">
                    <CommunityCardIcon kind={item.icon} />
                  </span>
                  {item.figure && <p className="mt-5 font-serif text-4xl font-medium text-gold">{item.figure}</p>}
                  <h3 className="mt-4 font-serif text-2xl font-medium text-pine-950">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink/75">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. Patient Stories */}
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

      {/* 12. FAQs */}
      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto grid max-w-[90rem] gap-12 px-5 md:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionEyebrow>Questions</SectionEyebrow>
            <h2 className="mt-5 font-serif text-[2.6rem] font-medium leading-[1.05] tracking-tight text-pine-950 md:text-6xl">
              Frequently Asked <span className="block italic">Questions.</span>
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-pine-950/85 md:text-xl">
              Quick answers about timings, booking and what to bring.
            </p>
            <NeedAssistanceCard />
          </div>

          <FaqAccordion items={homeFaqs} />
        </div>
      </section>

      {/* 13. Bottom CTA */}
      <CtaBanner />
    </>
  );
}
