import { Link, useParams } from 'react-router-dom';
import { SERVICES, SHARED_URGENT_NOTE } from '../data/siteContent';
import { ArrowRightIcon, CheckIcon } from '../components/Icons';
import { CtaBanner, PageHero, SectionEyebrow } from '../components/Layout';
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
        eyebrow={service.telugu}
        title={service.title}
        subtitle={service.summary}
      />

      <section className="bg-cream py-14 md:py-20">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="overflow-hidden rounded-3xl border border-sand-200 bg-white shadow-[0_24px_60px_-28px_rgba(13,59,79,0.35)]">
              <img src={service.image} alt={service.title} className="aspect-[16/11] w-full object-cover" />
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl border border-sand-200 bg-white p-6 md:p-8">
                <SectionEyebrow>Overview</SectionEyebrow>
                <p className="mt-4 text-base leading-relaxed text-ink">{service.overview}</p>
              </div>

              {(service.urgentExtra || service.includeUrgentNote) && (
                <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-6 text-sm leading-relaxed text-amber-950">
                  <p className="font-bold uppercase tracking-[0.14em] text-amber-900">When to seek urgent care</p>
                  {service.urgentExtra && <p className="mt-2">{service.urgentExtra}</p>}
                  {service.includeUrgentNote && <p className="mt-2">{SHARED_URGENT_NOTE}</p>}
                </div>
              )}

              {service.items.length > 0 && (
                <div className="rounded-2xl border border-sand-200 bg-white p-6 md:p-8">
                  <h2 className="font-display text-xl font-bold text-navy">Common concerns</h2>
                  <ul className="mt-4 space-y-2.5">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
                        <CheckIcon className="mt-0.5 size-4 shrink-0 text-pine-700" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="rounded-2xl border border-sand-200 bg-white p-6 md:p-8">
                <h2 className="font-display text-xl font-bold text-navy">Assessment and management</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {service.care.map((step, idx) => (
                    <div key={step} className="rounded-xl border border-sand-200 bg-cream/60 p-4">
                      <span className="font-serif text-sm font-semibold text-gold">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <p className="mt-1 text-sm font-semibold text-navy">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 border-t border-sand-200 pt-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <SectionEyebrow>More care</SectionEyebrow>
                <h2 className="mt-3 font-serif text-3xl font-medium text-navy">Other services</h2>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-pine-700 hover:text-pine-900"
              >
                <span>View all</span>
                <ArrowRightIcon className="size-4" />
              </Link>
            </div>

            <div className="mt-7 grid gap-5 md:grid-cols-3">
              {others.map((other) => (
                <Link
                  key={other.slug}
                  to={`/services/${other.slug}`}
                  className="rounded-2xl border border-sand-200 bg-white p-6 transition-colors hover:border-pine-500"
                >
                  <p className="font-telugu text-xs font-bold text-pine-700">{other.telugu}</p>
                  <h3 className="mt-1 font-display text-lg font-bold text-navy">{other.title}</h3>
                  <p className="mt-2 text-sm text-muted">{other.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
