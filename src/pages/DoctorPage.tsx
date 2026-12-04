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

      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto grid max-w-[90rem] items-start gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Left Sticky Cutout Portrait Card */}
          <div className="lg:sticky lg:top-32">
            <div className="relative mx-auto w-full max-w-[28rem] pl-4 pt-3 lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute bottom-8 left-0 right-10 top-0 rounded-[2.75rem] border-[1.5px] border-gold/70 [mask-image:linear-gradient(135deg,#000_35%,transparent_70%)]"
              />
              <div className="relative aspect-[5/7] overflow-hidden rounded-[2.25rem] bg-[radial-gradient(circle_at_50%_32%,#2f958b_0%,#14655f_45%,#0b4544_100%)] shadow-[0_30px_60px_-30px_rgba(11,69,68,0.6)]">
                <img
                  src={ASSETS.doctorCutout}
                  alt="Dr Gautam Gorityala"
                  className="absolute bottom-0 left-1/2 w-[112%] max-w-none -translate-x-1/2 object-contain object-bottom"
                />
                <div className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-[#0b4544] via-[#0b4544]/85 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 text-white md:p-9">
                  <span className="block h-0.5 w-12 bg-gold" aria-hidden="true" />
                  <p className="mt-4 font-serif text-2xl font-medium tracking-tight md:text-3xl">{CLINIC.name}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
                    {CLINIC.credentials}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative & Credentials */}
          <div className="space-y-12">
            <div>
              <SectionEyebrow>Physician &amp; diabetologist</SectionEyebrow>
              <div className="mt-8 space-y-8">
                {DOCTOR_PROFILE.narrative.map((block, idx) => (
                  <div key={block.heading} className={idx > 0 ? 'border-t border-gold-200 pt-8' : ''}>
                    <h2 className="font-serif text-2xl font-medium text-pine-950 md:text-[1.75rem]">{block.heading}</h2>
                    <p className="mt-3 text-lg leading-relaxed text-ink/80">{block.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div id="qualifications" className="border-t border-gold-200 pt-10">
              <div className="flex items-center gap-6">
                <h2 className="font-serif text-3xl font-medium tracking-tight text-pine-950 sm:shrink-0 md:text-4xl">
                  Qualifications and practice
                </h2>
                <span className="hidden h-px flex-1 bg-gold/60 sm:block" aria-hidden="true" />
              </div>

              <ul className="relative mt-8 space-y-6 border-l border-gold-200 pl-7">
                {DOCTOR_PROFILE.qualifications.map((q) => (
                  <li key={q.title} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[2.2rem] top-1.5 size-3 rotate-45 border border-gold bg-cream"
                    />
                    <h3 className="font-serif text-xl font-medium text-pine-950">{q.title}</h3>
                    <p className="mt-1 text-ink/75">{q.text}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-gold-200 bg-[#fffdf8] p-7">
                <h3 className="font-serif text-xl font-medium text-pine-950">Current consulting locations</h3>
                <ul className="mt-4 space-y-3 text-sm text-ink/80">
                  {CLINIC_LOCATIONS.map((loc) => (
                    <li key={loc.name} className="flex items-start gap-2.5">
                      <MapPinIcon className="mt-0.5 size-4 shrink-0 text-gold" />
                      <span>
                        <strong className="text-pine-950">{loc.name}</strong> — {loc.address}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-gold-200 bg-[#fffdf8] p-7">
                <h3 className="font-serif text-xl font-medium text-pine-950">Previous hospitals</h3>
                <ul className="mt-4 space-y-2 text-sm text-ink/80">
                  {PREVIOUS_HOSPITALS.map((hospital) => (
                    <li key={hospital.name}>
                      <span className="font-semibold text-pine-950">{hospital.name}</span>{' '}
                      <span className="text-ink/65">· {hospital.area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0b3a34] p-7 text-white md:p-9">
              <SectionEyebrow light>Focus &amp; activities</SectionEyebrow>
              <h3 className="mt-4 font-serif text-2xl font-medium">Professional activities</h3>
              <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
                {DOCTOR_PROFILE.activities.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-white/90">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-[#d6b475] text-[#d6b475]">
                      <CheckIcon className="size-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
