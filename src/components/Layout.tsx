import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { CLINIC, FOOTER_LOGO_DATA_URI, SERVICES } from '../data/siteContent';
import {
  ArrowRightIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
  BrandMark,
  CalendarIcon,
  ChevronDownIcon,
  ClockIcon,
  CloseIcon,
  MailIcon,
  MapPinIcon,
  MenuIcon,
  PhoneIcon,
  WhatsAppIcon,
} from './Icons';

const DIABETES_DROPDOWN = [
  { label: 'Diabetes & Thyroid', to: '/services/diabetes-thyroid' },
  { label: 'Blood Pressure, Weight & Lifestyle', to: '/services/bp-lifestyle' },
];

const GENERAL_DROPDOWN = [
  { label: 'Asthma & COPD', to: '/services/asthma-copd' },
  { label: 'Infections, Fever & Anemia', to: '/services/fever-infection' },
  { label: 'Complex & Autoimmune Conditions', to: '/services/complex-care' },
  { label: 'Geriatric Care', to: '/services/geriatric-care' },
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

export function SectionEyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <div className="inline-flex items-center gap-3">
      <span className={`h-px w-8 ${light ? 'bg-gold/70' : 'bg-gold'}`} aria-hidden="true" />
      <span
        className={`text-xs font-bold uppercase tracking-[0.2em] ${light ? 'text-gold-200' : 'text-pine-700'}`}
      >
        {children}
      </span>
    </div>
  );
}

export function PageHero({
  breadcrumb,
  eyebrow,
  title,
  subtitle,
}: {
  breadcrumb: { label: string; to?: string }[];
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-sand-200 bg-gradient-to-b from-pine-50 via-white to-cream py-12 md:py-16">
      <div className="mx-auto max-w-[90rem] px-5 md:px-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted">
          {breadcrumb.map((item, idx) => (
            <span key={item.label} className="inline-flex items-center gap-2">
              {idx > 0 && <span aria-hidden="true">/</span>}
              {item.to ? (
                <Link to={item.to} className="font-medium transition-colors hover:text-pine-700">
                  {item.label}
                </Link>
              ) : (
                <span className="font-semibold text-navy">{item.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="mt-6 max-w-3xl">
          <SectionEyebrow>{eyebrow}</SectionEyebrow>
          <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-navy md:text-5xl">{title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{subtitle}</p>
        </div>
      </div>
    </section>
  );
}

export function CtaBanner() {
  return (
    <section className="bg-cream px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-[90rem]">
        <div className="relative overflow-hidden rounded-3xl bg-emerald-deep px-7 py-12 text-white shadow-[0_24px_60px_-28px_rgba(11,58,52,0.75)] md:px-14 md:py-16">
          <div className="pointer-events-none absolute -right-16 -top-16 size-72 rounded-full border border-white/10" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-6 -top-6 size-48 rounded-full border border-white/10" aria-hidden="true" />

          <div className="relative grid items-center gap-8 lg:grid-cols-[1.35fr_auto]">
            <div>
              <SectionEyebrow light>Book a consultation</SectionEyebrow>
              <h2 className="mt-4 font-serif text-3xl font-medium leading-tight tracking-tight text-white md:text-5xl">
                Experiencing Health Concerns? Schedule a Medical Consultation.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-pine-100 md:text-lg">
                Monday to Saturday at Karmanghat, LB Nagar and Apollo Hospitals, DRDO. Call {CLINIC.phoneDisplay}.
              </p>
              <p className="mt-5 border-l-2 border-gold pl-4 text-sm leading-relaxed text-pine-200">
                For chest pain, severe breathing difficulty or other emergencies, go to the nearest emergency department. Do not wait for an appointment.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                to="/contact#appointment"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-cream px-7 py-3.5 text-sm font-bold text-emerald-deep shadow-lg transition-colors hover:bg-white"
              >
                Book an appointment
                <ArrowUpRightIcon className="size-4" />
              </Link>
              <a
                href={CLINIC.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <PhoneIcon className="size-4 text-gold-200" />
                {CLINIC.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DesktopDropdown({
  label,
  to,
  items,
}: {
  label: string;
  to: string;
  items: { label: string; to: string }[];
}) {
  return (
    <div className="group relative">
      <NavLink
        to={to}
        className={({ isActive }) =>
          `inline-flex items-center gap-1 py-2 text-[14px] font-semibold transition-colors ${
            isActive ? 'text-pine-700' : 'text-ink hover:text-pine-700'
          }`
        }
      >
        {label}
        <ChevronDownIcon className="size-3.5 transition-transform duration-200 group-hover:rotate-180" />
      </NavLink>
      <div className="pointer-events-none absolute left-0 top-full z-50 w-72 pt-2 opacity-0 transition-all duration-150 group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100">
        <div className="rounded-2xl border border-sand-200 bg-white p-2 shadow-[0_24px_60px_-28px_rgba(13,59,79,0.45)]">
          {items.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-pine-50 hover:text-pine-900"
            >
              <span>{item.label}</span>
              <ArrowRightIcon className="size-3.5 text-pine-700" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Layout() {
  const { pathname, hash } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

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

  return (
    <div className="flex min-h-screen flex-col bg-cream text-ink">
      {/* Top Info Bar */}
      <div className="bg-navy text-[13px] text-white/90">
        <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-4 px-5 py-2 md:px-8">
          <div className="flex items-center gap-6">
            <a href={CLINIC.phoneHref} className="inline-flex items-center gap-1.5 font-medium hover:text-white">
              <PhoneIcon className="size-3.5 text-pine-200" />
              <span>{CLINIC.phoneDisplay}</span>
            </a>
            <a href={CLINIC.emailHref} className="hidden items-center gap-1.5 hover:text-white md:inline-flex">
              <MailIcon className="size-3.5 text-pine-200" />
              <span>{CLINIC.email}</span>
            </a>
            <span className="hidden items-center gap-1.5 text-white/80 xl:inline-flex">
              <MapPinIcon className="size-3.5 text-pine-200" />
              <span>{CLINIC.primaryLocationShort}</span>
            </span>
          </div>
          <Link to="/contact#location" className="inline-flex items-center gap-1.5 text-white/85 hover:text-white">
            <ClockIcon className="size-3.5 text-pine-200" />
            <span>Consultation timings vary by clinic</span>
          </Link>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-50 border-b border-sand-200 bg-white/95 shadow-[0_6px_24px_-18px_rgba(13,59,79,0.5)] backdrop-blur-lg">
        <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-4 px-5 py-3 md:px-8">
          <Link to="/" className="flex items-center gap-3">
            <BrandMark className="size-11 shrink-0 2xl:size-12" />
            <div className="leading-tight">
              <p className="font-display text-lg font-extrabold tracking-tight text-navy md:text-xl 2xl:text-[1.35rem]">
                {CLINIC.name}
              </p>
              <p className="text-[12px] font-semibold text-pine-700 2xl:text-[13px]">{CLINIC.role}</p>
            </div>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-6 xl:flex">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `py-2 text-[14px] font-semibold transition-colors ${
                  isActive ? 'text-pine-700 underline decoration-2 underline-offset-8' : 'text-ink hover:text-pine-700'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/doctor"
              className={({ isActive }) =>
                `py-2 text-[14px] font-semibold transition-colors ${
                  isActive ? 'text-pine-700 underline decoration-2 underline-offset-8' : 'text-ink hover:text-pine-700'
                }`
              }
            >
              About Doctor
            </NavLink>
            <DesktopDropdown label="Diabetes Care" to="/services/diabetes-thyroid" items={DIABETES_DROPDOWN} />
            <DesktopDropdown label="General Medicine" to="/services" items={GENERAL_DROPDOWN} />
            <NavLink
              to="/services"
              className={({ isActive }) =>
                `py-2 text-[14px] font-semibold transition-colors ${
                  isActive ? 'text-pine-700 underline decoration-2 underline-offset-8' : 'text-ink hover:text-pine-700'
                }`
              }
            >
              Treatments &amp; Services
            </NavLink>
            <NavLink
              to="/patient-guide"
              className={({ isActive }) =>
                `py-2 text-[14px] font-semibold transition-colors ${
                  isActive ? 'text-pine-700 underline decoration-2 underline-offset-8' : 'text-ink hover:text-pine-700'
                }`
              }
            >
              Patient Guide
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `py-2 text-[14px] font-semibold transition-colors ${
                  isActive ? 'text-pine-700 underline decoration-2 underline-offset-8' : 'text-ink hover:text-pine-700'
                }`
              }
            >
              Contact Us
            </NavLink>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              to="/contact#appointment"
              className="hidden items-center gap-2 rounded-lg bg-pine-700 px-4 py-2.5 text-sm font-bold text-white shadow-[0_14px_30px_-14px_rgba(17,105,107,0.9)] transition-colors hover:bg-pine-900 sm:inline-flex"
            >
              <CalendarIcon className="size-4" />
              <span>Book Appointment</span>
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex size-10 items-center justify-center rounded-lg border border-sand-200 bg-white text-navy transition-colors hover:bg-pine-50 xl:hidden"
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
              <Link to="/" className="inline-block rounded-2xl bg-white px-4 py-3 shadow-sm">
                <img src={FOOTER_LOGO_DATA_URI} alt="Dr Gautam Gorityala — Physician & Diabetologist" className="h-11 w-auto" />
              </Link>
              <p className="mt-5 max-w-xs font-telugu text-sm leading-relaxed text-pine-200">{CLINIC.teluguTagline}</p>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white">Services</h2>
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
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white">Clinic</h2>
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
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white">Visit</h2>
              <div className="mt-4 space-y-3 text-sm leading-relaxed">
                <div>
                  <p className="font-semibold text-white">Padma Nursing Home</p>
                  <p>Karmanghat, Hyderabad</p>
                </div>
                <div>
                  <p className="font-semibold text-white">Vaidyalaya Speciality Clinics</p>
                  <p>L.B. Nagar, Hyderabad</p>
                </div>
                <div>
                  <p className="font-semibold text-white">Apollo Hospitals</p>
                  <p>1st Floor, Apollo Hospitals, DRDO Kanchanbagh, Hyderabad, Telangana – 500058</p>
                </div>
                <p className="pt-1 text-pine-200/90">Mon – Sat · Sunday by prior appointment only</p>
                <p>
                  <a href={CLINIC.phoneHref} className="font-bold text-white hover:underline">
                    {CLINIC.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a href={CLINIC.emailHref} className="hover:text-white hover:underline">
                    {CLINIC.email}
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/15 pt-7 text-xs text-pine-200/90 md:flex-row md:items-center">
            <p>{CLINIC.copyright}</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 font-medium text-white/90">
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
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Quick Actions */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-2.5">
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="grid size-11 place-items-center rounded-full border border-sand-200 bg-white text-navy shadow-lg transition-transform hover:-translate-y-0.5"
          >
            <ArrowUpIcon className="size-4" />
          </button>
        )}
        <a
          href={CLINIC.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Dr Gautam Gorityala"
          className="grid size-12 place-items-center rounded-full bg-[#1fa855] text-white shadow-lg transition-colors hover:bg-[#178a45]"
        >
          <WhatsAppIcon className="size-6" />
        </a>
        <a
          href={CLINIC.phoneHref}
          aria-label={`Call ${CLINIC.phoneDisplay}`}
          className="grid size-12 place-items-center rounded-full bg-pine-700 text-white shadow-lg transition-colors hover:bg-pine-900"
        >
          <PhoneIcon className="size-5" />
        </a>
      </div>
    </div>
  );
}
