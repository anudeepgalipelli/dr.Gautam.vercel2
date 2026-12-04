import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { CLINIC, FOOTER_LOGO_DATA_URI, SERVICES } from '../data/siteContent';
import {
  ArrowRightIcon,
  ArrowUpIcon,
  BrandMark,
  CalendarIcon,
  ChevronDownIcon,
  ClockIcon,
  CloseIcon,
  DropIcon,
  ElderlyIcon,
  HeartPulseIcon,
  LungsIcon,
  MailIcon,
  MapPinIcon,
  MenuIcon,
  PhoneIcon,
  SearchPlusIcon,
  ThermometerIcon,
  WhatsAppIcon,
} from './Icons';

const DIABETES_DROPDOWN = [
  { label: 'Diabetes & Thyroid', to: '/services/diabetes-thyroid', icon: DropIcon },
  { label: 'Blood Pressure, Weight & Lifestyle', to: '/services/bp-lifestyle', icon: HeartPulseIcon },
];

const GENERAL_DROPDOWN = [
  { label: 'Asthma & COPD', to: '/services/asthma-copd', icon: LungsIcon },
  { label: 'Infections, Fever & Anemia', to: '/services/fever-infection', icon: ThermometerIcon },
  { label: 'Complex & Autoimmune Conditions', to: '/services/complex-care', icon: SearchPlusIcon },
  { label: 'Geriatric Care', to: '/services/geriatric-care', icon: ElderlyIcon },
];

const MOBILE_NAV = [
  { label: 'Home', to: '/' },
  { label: 'About Doctor', to: '/doctor' },
  { label: 'Treatments & Services', to: '/services' },
  { label: 'Care approach', to: '/facilities' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Patient Guide', to: '/patient-guide' },
  { label: 'Health tools', to: '/health-tools' },
  { label: 'Contact Us', to: '/contact' },
];

const FOOTER_CLINIC_LINKS = [
  { label: 'About Doctor', to: '/doctor' },
  { label: 'Treatments & Services', to: '/services' },
  { label: 'Care approach', to: '/facilities' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Patient Guide', to: '/patient-guide' },
  { label: 'Health tools', to: '/health-tools' },
  { label: 'Contact Us', to: '/contact' },
];

export function SectionEyebrow({
  children,
  light = false,
  className = '',
}: {
  children: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <span className={`h-0.5 w-10 shrink-0 ${light ? 'bg-[#d6b475]' : 'bg-gold'}`} aria-hidden="true" />
      <p
        className={`text-sm font-semibold uppercase tracking-[0.22em] ${
          light ? 'text-[#d6b475]' : 'text-pine-950'
        }`}
      >
        {children}
      </p>
    </div>
  );
}

export function PageHero({
  breadcrumb,
  eyebrow,
  eyebrowNote,
  title,
  titleItalic,
  subtitle,
  image,
  imageTop = false,
}: {
  breadcrumb: { label: string; to?: string }[];
  eyebrow: string;
  eyebrowNote?: string;
  title: string;
  titleItalic?: string;
  subtitle: string;
  image?: string;
  imageTop?: boolean;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-cream">
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="absolute -left-40 -top-40 -z-10 size-[30rem] text-gold opacity-20"
      >
        <g fill="none" stroke="currentColor">
          <circle cx="200" cy="200" r="120" strokeWidth="1" />
          <circle cx="200" cy="200" r="160" strokeDasharray="2 8" strokeWidth="1" />
          <circle cx="200" cy="200" r="198" strokeWidth="1.2" />
        </g>
      </svg>

      <div
        className={`mx-auto grid max-w-[90rem] items-center gap-10 px-5 pb-14 pt-8 md:px-8 md:pb-20 md:pt-12 ${
          image ? 'lg:grid-cols-[1.15fr_0.85fr] lg:gap-16' : ''
        }`}
      >
        <div>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2.5 text-sm text-ink/60">
            {breadcrumb.map((item, idx) => (
              <span key={item.label} className="inline-flex items-center gap-2.5">
                {idx > 0 && (
                  <span className="text-gold" aria-hidden="true">
                    /
                  </span>
                )}
                {item.to ? (
                  <Link to={item.to} className="transition-colors hover:text-pine-900">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-pine-950">{item.label}</span>
                )}
              </span>
            ))}
          </nav>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
            <SectionEyebrow>{eyebrow}</SectionEyebrow>
            {eyebrowNote && <span className="font-telugu text-sm font-bold text-gold">{eyebrowNote}</span>}
          </div>

          <h1 className="mt-5 max-w-[18ch] font-serif text-[2.6rem] font-medium leading-[1.05] tracking-tight text-pine-950 sm:text-5xl md:text-6xl xl:text-[4.25rem]">
            {title}
            {titleItalic && <span className="block italic">{titleItalic}</span>}
          </h1>

          <p className="mt-7 max-w-2xl border-l-2 border-gold pl-6 text-lg leading-relaxed text-pine-950/80 md:text-xl">
            {subtitle}
          </p>
        </div>

        {image && (
          <div className="relative pl-4 pt-4">
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-0 right-6 top-0 rounded-[2.25rem] border-[1.5px] border-gold/70"
            />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-30px_rgba(11,69,68,0.55)]">
              <img
                src={image}
                alt=""
                className={`size-full object-cover ${imageTop ? 'object-top' : 'object-center'}`}
              />
            </div>
          </div>
        )}
      </div>

      <div className="mx-auto max-w-[90rem] px-5 md:px-8">
        <span className="block h-px bg-gold/50" />
      </div>
    </section>
  );
}

export function CtaBanner() {
  return (
    <section className="bg-cream px-5 py-16 md:px-8 md:py-24">
      <div className="relative isolate mx-auto max-w-[90rem] overflow-hidden rounded-[2rem] bg-[#0b3a34] px-7 py-12 text-white md:px-14 md:py-16">
        <svg
          aria-hidden="true"
          viewBox="0 0 400 400"
          className="pointer-events-none absolute -right-24 -top-24 -z-10 size-[26rem] text-[#d6b475] opacity-25"
        >
          <circle cx="200" cy="200" r="180" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="200" cy="200" r="125" fill="none" stroke="currentColor" strokeDasharray="3 7" strokeWidth="1" />
        </svg>

        <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="flex items-center gap-5">
              <span className="h-0.5 w-14 bg-[#d6b475]" aria-hidden="true" />
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#d6b475]">
                Book a consultation
              </p>
            </div>
            <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.1] tracking-tight md:text-[3.4rem]">
              Experiencing Health Concerns? Schedule a Medical Consultation.
            </h2>
            <p className="mt-5 max-w-xl text-lg text-white/85">
              Monday to Saturday at Karmanghat, LB Nagar and Apollo Hospitals, DRDO. Call {CLINIC.phoneDisplay}.
            </p>
            <p className="mt-5 flex max-w-xl gap-3 border-l-2 border-[#d6b475] pl-4 text-sm leading-relaxed text-white/75">
              For chest pain, severe breathing difficulty or other emergencies, go to the nearest emergency department. Do not wait for an appointment.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <Link
              to="/contact#appointment"
              className="group inline-flex items-center gap-3 rounded-full bg-cream px-8 py-4 text-lg font-semibold text-pine-950 transition-colors hover:bg-white"
            >
              <span>Book an appointment</span>
              <ArrowRightIcon className="size-5 -rotate-45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a
              href={CLINIC.phoneHref}
              className="inline-flex items-center gap-3 rounded-full border border-[#d6b475]/70 px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-white/10"
            >
              <PhoneIcon className="size-5 text-[#d6b475]" />
              <span>{CLINIC.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const NAV_LINK_BASE =
  'relative flex items-center gap-0.5 whitespace-nowrap px-1.5 py-2 text-[14px] font-semibold transition-colors 2xl:gap-1 2xl:px-3 2xl:text-[15px]';
const NAV_LINK_ACTIVE =
  'text-pine-700 after:absolute after:inset-x-1.5 after:-bottom-[1.2rem] after:h-[3px] after:rounded-full after:bg-pine-700 2xl:after:inset-x-3';

function DesktopDropdown({
  label,
  to,
  items,
  activeMatch,
}: {
  label: string;
  to: string;
  items: { label: string; to: string; icon: typeof DropIcon }[];
  activeMatch: (pathname: string) => boolean;
}) {
  const { pathname } = useLocation();
  const isActive = activeMatch(pathname);

  return (
    <div className="group relative">
      <Link
        to={to}
        className={`${NAV_LINK_BASE} ${isActive ? NAV_LINK_ACTIVE : 'text-ink/80 hover:text-pine-700'}`}
      >
        <span>{label}</span>
        <ChevronDownIcon className="size-4 transition-transform group-hover:rotate-180" />
      </Link>
      <div className="invisible absolute left-0 top-full z-10 w-72 translate-y-2 pt-4 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
        <ul className="rounded-xl border border-sand-200 bg-white p-2 shadow-xl">
          {items.map(({ label: itemLabel, to: itemTo, icon: Icon }) => (
            <li key={itemTo}>
              <Link
                to={itemTo}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-ink/85 transition-colors hover:bg-pine-50 hover:text-pine-700"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-pine-50 text-pine-700">
                  <Icon className="size-4" />
                </span>
                <span>{itemLabel}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Layout() {
  const { pathname, hash } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [railHidden, setRailHidden] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll('[data-hide-rail="true"]'));
    if (!targets.length || typeof IntersectionObserver === 'undefined') {
      setRailHidden(false);
      return;
    }

    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        setRailHidden(visible.size > 0);
      },
      { threshold: 0.05 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-cream text-ink">
      {/* Top Utility Bar */}
      <div className="bg-navy text-[13px] text-white/90">
        <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-4 px-5 py-2.5 md:px-8">
          <div className="flex items-center gap-6 lg:gap-8">
            <a href={CLINIC.phoneHref} className="flex items-center gap-2 font-semibold hover:text-white">
              <PhoneIcon className="size-4" />
              <span>{CLINIC.phoneDisplay}</span>
            </a>
            <a href={CLINIC.emailHref} className="hidden items-center gap-2 hover:text-white md:flex">
              <MailIcon className="size-4" />
              <span>{CLINIC.email}</span>
            </a>
            <span className="hidden items-center gap-2 xl:flex">
              <MapPinIcon className="size-4" />
              <span>{CLINIC.primaryLocationShort}</span>
            </span>
          </div>
          <Link
            to="/contact#location"
            className="hidden items-center gap-2 whitespace-pre underline-offset-4 hover:text-white hover:underline sm:flex"
          >
            <ClockIcon className="size-4" />
            <span>Consultation timings vary by clinic</span>
          </Link>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-50 border-b border-sand-200 bg-white/95 shadow-[0_6px_24px_-18px_rgba(13,59,79,0.5)] backdrop-blur-lg">
        <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-3 px-5 py-3 md:px-8 xl:px-5 2xl:px-8">
          <Link
            to="/"
            aria-label="Dr Gautam Gorityala Consultant Physician & Diabetologist – home"
            className="flex shrink-0 items-center gap-3"
          >
            <BrandMark className="size-11 shrink-0 2xl:size-12" />
            <span className="leading-tight">
              <span className="block font-display text-lg font-extrabold tracking-tight text-navy md:text-xl 2xl:text-[1.35rem]">
                {CLINIC.name}
              </span>
              <span className="block text-[12px] font-semibold text-pine-700 2xl:text-[13px]">{CLINIC.role}</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center xl:flex">
            <NavLink
              to="/"
              end
              className={({ isActive }) => `${NAV_LINK_BASE} ${isActive ? NAV_LINK_ACTIVE : 'text-ink/80 hover:text-pine-700'}`}
            >
              Home
            </NavLink>
            <NavLink
              to="/doctor"
              className={({ isActive }) => `${NAV_LINK_BASE} ${isActive ? NAV_LINK_ACTIVE : 'text-ink/80 hover:text-pine-700'}`}
            >
              About Doctor
            </NavLink>
            <DesktopDropdown
              label="Diabetes Care"
              to="/services/diabetes-thyroid"
              items={DIABETES_DROPDOWN}
              activeMatch={(p) => p === '/services/diabetes-thyroid' || p === '/services/bp-lifestyle'}
            />
            <DesktopDropdown
              label="General Medicine"
              to="/services"
              items={GENERAL_DROPDOWN}
              activeMatch={(p) =>
                ['/services/asthma-copd', '/services/fever-infection', '/services/complex-care', '/services/geriatric-care'].includes(p)
              }
            />
            <NavLink
              to="/services"
              end
              className={({ isActive }) => `${NAV_LINK_BASE} ${isActive ? NAV_LINK_ACTIVE : 'text-ink/80 hover:text-pine-700'}`}
            >
              Treatments &amp; Services
            </NavLink>
            <NavLink
              to="/patient-guide"
              className={({ isActive }) => `${NAV_LINK_BASE} ${isActive ? NAV_LINK_ACTIVE : 'text-ink/80 hover:text-pine-700'}`}
            >
              Patient Guide
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) => `${NAV_LINK_BASE} ${isActive ? NAV_LINK_ACTIVE : 'text-ink/80 hover:text-pine-700'}`}
            >
              Contact Us
            </NavLink>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              to="/contact#appointment"
              className="hidden items-center gap-2 whitespace-nowrap rounded-lg bg-pine-700 px-4 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-pine-900 sm:flex 2xl:px-5"
            >
              <CalendarIcon className="size-4 xl:hidden 2xl:block" />
              <span>Book Appointment</span>
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="grid size-11 place-items-center rounded-lg bg-pine-50 text-pine-900 transition-colors hover:bg-pine-100 xl:hidden"
            >
              {menuOpen ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        {menuOpen && (
          <div className="border-t border-sand-200 bg-white px-5 py-5 xl:hidden">
            <nav aria-label="Mobile" className="grid gap-1 sm:grid-cols-2">
              {MOBILE_NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                      isActive ? 'bg-pine-50 text-pine-900' : 'text-ink hover:bg-sand'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-2.5 border-t border-sand-200 pt-4 sm:flex-row">
              <Link
                to="/contact#appointment"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-pine-700 px-4 py-3 text-sm font-bold text-white"
              >
                <CalendarIcon className="size-4" />
                <span>Book Appointment</span>
              </Link>
              <a
                href={CLINIC.phoneHref}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-sand-200 px-4 py-3 text-sm font-bold text-navy"
              >
                <PhoneIcon className="size-4 text-pine-700" />
                <span>Call {CLINIC.phoneDisplay}</span>
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-navy pb-12 pt-16 text-pine-200">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
            <div>
              <span className="inline-block rounded-2xl bg-white px-4 py-3">
                <img src={FOOTER_LOGO_DATA_URI} alt="Dr Gautam Gorityala — Physician & Diabetologist" className="h-12 w-auto" />
              </span>
              <p className="mt-5 max-w-xs font-telugu text-sm leading-relaxed text-pine-200">{CLINIC.teluguTagline}</p>
            </div>

            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-white">Services</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link to={`/services/${service.slug}`} className="transition-colors hover:text-white">
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-white">Clinic</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_CLINIC_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="transition-colors hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-white">Visit</p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed">
                <li>
                  <p className="font-semibold text-white">Padma Nursing Home</p>
                  <p>Karmanghat, Hyderabad</p>
                </li>
                <li>
                  <p className="font-semibold text-white">Vaidyalaya Speciality Clinics</p>
                  <p>L.B. Nagar, Hyderabad</p>
                </li>
                <li>
                  <p className="font-semibold text-white">Apollo Hospitals</p>
                  <p>1st Floor, Apollo Hospitals, DRDO Kanchanbagh, Hyderabad, Telangana – 500058</p>
                </li>
                <li className="pt-1 text-pine-200/90">Mon – Sat · Sunday by prior appointment only</li>
                <li>
                  <a href={CLINIC.phoneHref} className="text-lg font-bold text-white transition-colors hover:text-pine-200">
                    {CLINIC.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={CLINIC.emailHref} className="hover:text-white hover:underline">
                    {CLINIC.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div
            data-hide-rail="true"
            className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-pine-200/90 md:flex-row md:items-center"
          >
            <p>{CLINIC.copyright}</p>
            <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2 font-semibold text-white/90">
              <Link to="/privacy" className="hover:text-white hover:underline">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-white hover:underline">
                Terms of Use
              </Link>
              <Link to="/disclaimer" className="hover:text-white hover:underline">
                Medical Disclaimer
              </Link>
              <Link to="/credits" className="hover:text-white hover:underline">
                Image credits
              </Link>
            </nav>
          </div>
        </div>
      </footer>

      {/* Floating Action Rail */}
      <div
        className={`fixed bottom-5 right-4 z-40 flex flex-col items-center gap-3 transition-opacity duration-300 sm:bottom-6 sm:right-5 ${
          railHidden ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="grid size-10 place-items-center rounded-full bg-white text-pine-900 shadow-lg ring-1 ring-sand-200 transition-transform duration-300 hover:-translate-y-0.5"
          >
            <ArrowUpIcon className="size-4" />
          </button>
        )}
        <a
          href={CLINIC.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Dr Gautam Gorityala"
          className="relative grid size-12 place-items-center rounded-full bg-[#1fa855] text-white shadow-lg transition-transform duration-300 hover:scale-110"
        >
          <span className="ring-pulse pointer-events-none absolute inset-0 rounded-full border-2 border-[#1fa855]" aria-hidden="true" />
          <WhatsAppIcon className="relative size-6" />
        </a>
        <a
          href={CLINIC.phoneHref}
          aria-label={`Call ${CLINIC.phoneDisplay}`}
          className="hidden size-12 place-items-center rounded-full bg-flame text-white shadow-lg transition-transform duration-300 hover:scale-110 sm:grid"
        >
          <PhoneIcon className="size-5" />
        </a>
      </div>
    </div>
  );
}
