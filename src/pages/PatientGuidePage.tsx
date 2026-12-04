import { Link } from 'react-router-dom';
import { ASSETS, FAQS, HEALTH_TIPS } from '../data/siteContent';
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
        image={ASSETS.stockDiet}
        imageAlt="Healthy diet and lifestyle guidance"
      />

      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <div className="max-w-4xl">
            <SectionEyebrow>Health tips</SectionEyebrow>
            <h2 className="mt-5 max-w-4xl font-serif text-3xl font-medium leading-[1.08] tracking-tight text-pine-950 md:text-4xl xl:text-5xl">
              Essential Health Tips for Diabetes, Blood Pressure and Respiratory Health
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {HEALTH_TIPS.map((tip) => (
              <Link
                key={tip.number}
                to={`/services/${tip.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-gold-200 border-t-[3px] border-t-gold bg-[#fffdf8] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(98,72,30,0.45)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8a6a2f]">{tip.tag}</span>
                  <span className="font-serif text-lg text-gold/80">{tip.number}</span>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-medium leading-snug text-pine-950">{tip.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink/75">{tip.text}</p>
                <span className="mt-6 flex items-center justify-between border-t border-gold-200 pt-4 text-sm font-semibold text-pine-950">
                  <span>{tip.linkLabel}</span>
                  <ArrowRightIcon className="size-4 text-gold transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-[90rem] gap-12 px-5 md:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionEyebrow>Questions</SectionEyebrow>
            <h2 className="mt-5 font-serif text-[2.6rem] font-medium leading-[1.05] tracking-tight text-pine-950 md:text-6xl">
              Frequently asked questions
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-pine-950/85 md:text-xl">
              Quick answers about timings, booking and what to bring.
            </p>
            <NeedAssistanceCard />
          </div>

          <FaqAccordion items={FAQS} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
