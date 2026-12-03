import { Link } from 'react-router-dom';
import { FAQS, HEALTH_TIPS } from '../data/siteContent';
import { FaqAccordion, NeedAssistanceCard } from '../components/FaqAccordion';
import { ArrowRightIcon } from '../components/Icons';
import { CtaBanner, PageHero, SectionEyebrow } from '../components/Layout';

export function PatientGuidePage() {
  return (
    <>
      <PageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Patient guide' }]}
        eyebrow="Patient guide"
        title="Your Guide to Better Health."
        subtitle="General health advice and answers to the questions patients ask most. This is general information and does not replace a consultation."
      />

      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <SectionEyebrow>Health tips</SectionEyebrow>
          <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-navy md:text-4xl">
            Essential Health Tips for Diabetes, Blood Pressure and Respiratory Health
          </h2>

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

      <section className="bg-cream py-14 md:py-20">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <SectionEyebrow>Questions</SectionEyebrow>
          <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-navy md:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-3 max-w-2xl text-base text-muted">
            Quick answers about timings, booking and what to bring.
          </p>

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[0.42fr_0.58fr]">
            <NeedAssistanceCard />
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
