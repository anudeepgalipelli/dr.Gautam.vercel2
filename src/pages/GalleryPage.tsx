import { useState } from 'react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/siteContent';
import { CloseIcon } from '../components/Icons';
import { CtaBanner, PageHero } from '../components/Layout';

const CATEGORIES = ['All', 'Doctor', 'Announcements'] as const;

export function GalleryPage() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [active, setActive] = useState<GalleryItem | null>(null);

  const visibleItems = filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <>
      <PageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
        eyebrow="Gallery"
        title="Photos and announcements."
        subtitle="The doctor, the OPD and news for patients."
      />

      <section className="bg-cream py-14 md:py-20">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const selected = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  className={`rounded-full px-5 py-2 text-sm font-bold transition-colors ${
                    selected
                      ? 'bg-pine-700 text-white'
                      : 'border border-sand-200 bg-white text-navy hover:border-pine-500'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleItems.map((item) => (
              <button
                key={`${item.title}-${item.image}`}
                type="button"
                onClick={() => setActive(item)}
                className="group overflow-hidden rounded-2xl border border-sand-200 bg-white text-left shadow-[0_14px_40px_-24px_rgba(13,59,79,0.28)] transition-transform hover:-translate-y-0.5"
              >
                <div className="aspect-[4/4.3] overflow-hidden bg-pine-50">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-pine-700">{item.category}</p>
                  <p className="mt-1 font-display text-sm font-bold text-navy">{item.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActive(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close photo"
              className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-white/90 text-navy shadow"
            >
              <CloseIcon className="size-5" />
            </button>
            <img src={active.image} alt={active.title} className="max-h-[78vh] w-full object-contain bg-sand" />
            <p className="px-5 py-3 text-sm font-bold text-navy">{active.title}</p>
          </div>
        </div>
      )}

      <CtaBanner />
    </>
  );
}
