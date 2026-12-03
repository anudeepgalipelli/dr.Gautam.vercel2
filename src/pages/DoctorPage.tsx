import { ASSETS, CLINIC, CLINIC_LOCATIONS, DOCTOR_PROFILE, PREVIOUS_HOSPITALS } from '../data/siteContent';
import { CheckIcon, MapPinIcon } from '../components/Icons';
import { CtaBanner, PageHero, SectionEyebrow } from '../components/Layout';

export function DoctorPage() {
  return (
    <>
      <PageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Your doctor' }]}
        eyebrow="Your doctor"
        title={CLINIC.name}
        subtitle={`${CLINIC.role} · ${CLINIC.credentials}`}
      />

      <section className="bg-cream py-14 md:py-20">
        <div className="mx-auto grid max-w-[90rem] items-start gap-10 px-5 md:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div className="overflow-hidden rounded-3xl border border-gold-200 bg-white shadow-[0_24px_60px_-28px_rgba(13,59,79,0.4)]">
            <img
              src={ASSETS.doctorPortrait}
              alt="Dr Gautam Gorityala"
              className="aspect-[4/4.5] w-full object-cover object-top"
            />
            <div className="bg-emerald-deep px-6 py-5 text-white">
              <p className="font-serif text-xl font-medium">{CLINIC.name}</p>
              <p className="mt-1 text-sm text-pine-200">{CLINIC.credentials}</p>
              <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-200">
                Physician &amp; diabetologist
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {DOCTOR_PROFILE.narrative.map((block) => (
              <div key={block.heading} className="rounded-2xl border border-sand-200 bg-white p-6 md:p-7">
                <h2 className="font-display text-lg font-bold text-navy">{block.heading}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted md:text-base">{block.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="qualifications" className="border-t border-sand-200 bg-white py-14 md:py-20">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <SectionEyebrow>Credentials</SectionEyebrow>
          <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-navy md:text-4xl">
            Qualifications and practice
          </h2>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {DOCTOR_PROFILE.qualifications.map((q) => (
              <div key={q.title} className="rounded-2xl border border-sand-200 bg-cream/60 p-6">
                <h3 className="font-display text-lg font-bold text-navy">{q.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{q.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-sand-200 bg-cream/60 p-6 md:p-7">
              <h3 className="font-display text-xl font-bold text-navy">Current consulting locations</h3>
              <ul className="mt-4 space-y-3">
                {CLINIC_LOCATIONS.map((loc) => (
                  <li key={loc.name} className="flex items-start gap-2.5 text-sm text-ink">
                    <MapPinIcon className="mt-0.5 size-4 shrink-0 text-pine-700" />
                    <span>
                      <strong className="text-navy">{loc.name}</strong> — {loc.address}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-sand-200 bg-cream/60 p-6 md:p-7">
              <h3 className="font-display text-xl font-bold text-navy">Professional activities &amp; focus</h3>
              <ul className="mt-4 space-y-3">
                {DOCTOR_PROFILE.activities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-pine-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-muted">Previous hospitals</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {PREVIOUS_HOSPITALS.map((hospital) => (
                <div key={hospital.name} className="rounded-xl border border-sand-200 bg-white px-4 py-3 text-sm">
                  <p className="font-semibold text-navy">{hospital.name}</p>
                  <p className="mt-0.5 text-xs text-muted">{hospital.area}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
