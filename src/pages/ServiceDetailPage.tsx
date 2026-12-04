import { Link, useParams } from 'react-router-dom';
import { SERVICES, SHARED_URGENT_NOTE } from '../data/siteContent';
import { ArrowRightIcon, CheckIcon } from '../components/Icons';
import { CtaBanner, PageHero, SectionEyebrow } from '../components/Layout';
import { ServiceCard } from '../components/ServiceCard';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return <NotFoundPage />;
  }

  const others = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHero
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.title },
        ]}
        eyebrow="Service"
        eyebrowNote={service.telugu}
        title={service.title}
        subtitle={service.summary}
        image={service.image}
        imageAlt={service.title}
      />

      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto grid max-w-[90rem] gap-12 px-5 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <SectionEyebrow>Overview</SectionEyebrow>
            <p className="mt-6 font-serif text-2xl leading-relaxed text-pine-950 md:text-[1.75rem] md:leading-snug">
              {service.overview}
            </p>

            {(service.urgentExtra || service.includeUrgentNote) && (
              <div className="mt-10 rounded-2xl border border-red-200 bg-red-50/60 p-6 md:p-7">
                <h2 className="flex items-center gap-3 font-serif text-xl font-medium text-red-900">
                  <span
                    aria-hidden="true"
                    className="grid size-8 shrink-0 place-items-center rounded-full bg-red-700 font-sans text-base font-bold text-white"
                  >
                    !
                  </span>
                  <span>When to seek urgent care</span>
                </h2>
                {service.urgentExtra && (
                  <p className="mt-3 leading-relaxed text-red-950/85">{service.urgentExtra}</p>
                )}
                {service.includeUrgentNote && (
                  <p className="mt-3 leading-relaxed text-red-950/85">{SHARED_URGENT_NOTE}</p>
                )}
              </div>
            )}

            <Link
              to="/contact#appointment"
              className="group mt-10 inline-flex items-center gap-3 rounded-full bg-[#0b3a34] px-7 py-4 font-semibold text-white transition-colors hover:bg-pine-900"
            >
              <span>Request an appointment</span>
              <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="space-y-6">
            {service.items.length > 0 && (
              <div className="rounded-2xl border border-gold-200 bg-[#fffdf8] p-7 md:p-9">
                <SectionEyebrow>Common concerns</SectionEyebrow>
                <ul className="mt-6 divide-y divide-gold-200/80 border-t border-gold-200/80">
                  {service.items.map((item) => (
                    <li key={item} className="flex gap-4 py-3.5 text-lg text-ink/85">
                      <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full border border-gold text-gold">
                        <CheckIcon className="size-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-2xl bg-[#0b3a34] p-7 text-white md:p-9">
              <SectionEyebrow light>Assessment and management</SectionEyebrow>
              <ol className="mt-6 space-y-5">
                {service.care.map((step, idx) => (
                  <li key={step} className="flex items-baseline gap-5 text-lg text-white/90">
                    <span className="w-8 shrink-0 font-serif text-xl text-[#d6b475]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionEyebrow>Services</SectionEyebrow>
              <h2 className="mt-5 font-serif text-4xl font-medium tracking-tight text-pine-950 md:text-5xl">
                Other services
              </h2>
            </div>
            <Link
              to="/services"
              className="group inline-flex items-center gap-3 border-b-2 border-gold pb-1 text-lg font-semibold text-pine-950"
            >
              <span>View all</span>
              <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((other, idx) => (
              <ServiceCard
                key={other.slug}
                service={other}
                displayIndex={String(idx + 1).padStart(2, '0')}
              />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
