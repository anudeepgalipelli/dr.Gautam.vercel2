import { useState } from 'react';
import { ASSETS, GALLERY_ITEMS, type GalleryItem } from '../data/siteContent';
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
        image={ASSETS.stockLifestyle}
        imageAlt="Healthy lifestyle and clinical care"
      />

      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto max-w-[90rem] px-5 md:px-8">
          <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter photographs">
            {CATEGORIES.map((category) => {
              const selected = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(category)}
                  className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                    selected
                      ? 'border-[#0b3a34] bg-[#0b3a34] text-white'
                      : 'border-gold-200 bg-[#fffdf8] text-pine-950 hover:border-gold'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            {visibleItems.map((item) => (
              <button
                key={`${item.title}-${item.image}`}
                type="button"
                onClick={() => setActive(item)}
                className="group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-gold-200 bg-[#fffdf8] text-left transition-shadow hover:shadow-[0_24px_50px_-30px_rgba(98,72,30,0.45)]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8a6a2f]">{item.category}</p>
                  <p className="mt-1 font-serif text-lg font-medium text-pine-950">{item.title}</p>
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
            className="relative max-h-[90vh] max-w-3xl overflow-hidden rounded-2xl bg-[#fffdf8] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close photo"
              className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-white/95 text-pine-950 shadow"
            >
              <CloseIcon className="size-5" />
            </button>
            <img src={active.image} alt={active.title} className="max-h-[78vh] w-full bg-cream object-contain" />
            <p className="px-6 py-4 font-serif text-lg font-medium text-pine-950">{active.title}</p>
          </div>
        </div>
      )}

      <CtaBanner />
    </>
  );
}
