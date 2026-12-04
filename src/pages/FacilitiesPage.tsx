import { ASSETS, CARE_APPROACH_ITEMS } from '../data/siteContent';
import { CtaBanner, PageHero, SectionEyebrow } from '../components/Layout';

export function FacilitiesPage() {
  return (
    <>
      <PageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Care approach' }]}
        eyebrow="Care approach"
        title="Careful diagnosis, then a plan you can follow."
        subtitle="How a visit works, from the first consultation to long-term follow-up."
        image={ASSETS.stockCheckup}
        imageAlt="Clinical check-up"
      />

      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <div className="max-w-3xl">
            <SectionEyebrow>How care works</SectionEyebrow>
            <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-pine-950 md:text-5xl xl:text-6xl">
              What to expect when you see Dr Gautam Gorityala.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CARE_APPROACH_ITEMS.map((item) => (
              <figure
                key={item.number}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold-200 bg-[#fffdf8] transition-shadow duration-300 hover:shadow-[0_24px_50px_-30px_rgba(98,72,30,0.45)]"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                </div>
                <figcaption className="flex flex-1 flex-col p-7">
                  <span className="font-serif text-lg text-gold">{item.number}</span>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-pine-950">{item.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-ink/75">{item.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
