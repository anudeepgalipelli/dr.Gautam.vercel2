import { ASSETS, SERVICES } from '../data/siteContent';
import { CtaBanner, PageHero } from '../components/Layout';
import { ServiceCard } from '../components/ServiceCard';

export function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        eyebrow="Services"
        title="Treatments & Clinical Services."
        subtitle="Diagnosis and long-term medical management for adults, from everyday conditions to complex cases."
        image={ASSETS.stockBp}
        imageAlt="Blood pressure assessment"
      />

      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto grid max-w-[90rem] gap-6 px-5 sm:grid-cols-2 md:px-8 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
