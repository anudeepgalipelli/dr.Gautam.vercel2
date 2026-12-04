import { Link } from 'react-router-dom';
import type { ServiceItem } from '../data/siteContent';
import {
  ArrowRightIcon,
  DropIcon,
  ElderlyIcon,
  HeartPulseIcon,
  LungsIcon,
  SearchPlusIcon,
  ThermometerIcon,
} from './Icons';

export function ServiceIcon({ slug, className = 'size-8' }: { slug: string; className?: string }) {
  switch (slug) {
    case 'diabetes-thyroid':
      return <DropIcon className={className} />;
    case 'bp-lifestyle':
      return <HeartPulseIcon className={className} />;
    case 'asthma-copd':
      return <LungsIcon className={className} />;
    case 'fever-infection':
      return <ThermometerIcon className={className} />;
    case 'complex-care':
      return <SearchPlusIcon className={className} />;
    case 'geriatric-care':
      return <ElderlyIcon className={className} />;
    default:
      return <DropIcon className={className} />;
  }
}

export function ServiceCard({ service, displayIndex }: { service: ServiceItem; displayIndex?: string }) {
  return (
    <Link
      to={`/services/${service.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold-200 bg-[#fffdf8] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(98,72,30,0.45)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          className="size-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b3a34]/60 to-transparent" />
        <span className="absolute bottom-4 right-5 font-telugu text-sm font-bold text-white">{service.telugu}</span>
      </div>

      <div className="relative flex flex-1 flex-col px-7 pb-7">
        <div className="-mt-8 flex items-end justify-between">
          <span className="grid size-16 place-items-center rounded-xl border border-gold-200 bg-[#f4ead8] text-gold">
            <ServiceIcon slug={service.slug} className="size-8" />
          </span>
          <span className="font-serif text-2xl text-gold">{displayIndex ?? service.number}</span>
        </div>

        <h3 className="mt-5 font-serif text-[1.65rem] font-medium leading-tight tracking-tight text-pine-950">
          {service.title}
        </h3>
        <p className="mt-3 flex-1 leading-relaxed text-ink/75">{service.summary}</p>
        <span className="mt-6 inline-flex items-center gap-2 self-start border-b-2 border-gold pb-0.5 font-semibold text-pine-950">
          <span>Learn more</span>
          <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
