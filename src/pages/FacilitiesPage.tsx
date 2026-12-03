import { CARE_APPROACH_ITEMS } from '../data/siteContent';
import { CtaBanner, PageHero, SectionEyebrow } from '../components/Layout';

export function FacilitiesPage() {
  return (
    <>
      <PageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Care approach' }]}
        eyebrow="Care approach"
        title="Careful diagnosis, then a plan you can follow."
        subtitle="How a visit works, from the first consultation to long-term follow-up."
      />

      <section className="bg-cream py-14 md:py-20">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <SectionEyebrow>How care works</SectionEyebrow>
          <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-navy md:text-4xl">
            What to expect when you see Dr Gautam Gorityala.
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CARE_APPROACH_ITEMS.map((item) => (
              <div
                key={item.number}
                className="overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-[0_14px_40px_-24px_rgba(13,59,79,0.28)]"
              >
                <img src={item.image} alt={item.title} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                <div className="p-6">
                  <span className="font-serif text-lg font-medium text-gold">{item.number}</span>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
