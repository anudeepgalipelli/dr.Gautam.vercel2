import { Link } from 'react-router-dom';
import { SERVICES } from '../data/siteContent';
import { ArrowRightIcon } from '../components/Icons';
import { CtaBanner, PageHero } from '../components/Layout';

export function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        eyebrow="Treatments & services"
        title="Treatments & Clinical Services."
        subtitle="Diagnosis and long-term medical management for adults, from everyday conditions to complex cases."
      />

      <section className="bg-cream py-14 md:py-20">
        <div className="mx-auto grid max-w-[90rem] gap-6 px-5 md:grid-cols-2 md:px-8 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-[0_14px_40px_-24px_rgba(13,59,79,0.28)] transition-all hover:-translate-y-0.5 hover:border-pine-500"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 font-serif text-xs font-semibold text-navy shadow-sm">
                  {service.number}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="font-telugu text-xs font-bold text-pine-700">{service.telugu}</p>
                  <h2 className="mt-1.5 font-display text-xl font-bold text-navy">{service.title}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{service.summary}</p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-pine-700 group-hover:text-pine-900">
                  <span>Learn more</span>
                  <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
