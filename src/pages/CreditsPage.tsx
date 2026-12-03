import { CREDITS } from '../data/siteContent';
import { ArrowUpRightIcon } from '../components/Icons';
import { CtaBanner, PageHero } from '../components/Layout';

export function CreditsPage() {
  return (
    <>
      <PageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Image credits' }]}
        eyebrow="Image credits"
        title="Photographs on this site."
        subtitle="The photographs of Dr Gautam Gorityala are his own, from drgautamgorityala.com. The illustrative photographs below are from Wikimedia Commons and do not show the doctor’s patients."
      />

      <section className="bg-cream py-14 md:py-20">
        <div className="mx-auto grid max-w-[90rem] gap-4 px-5 md:grid-cols-2 md:px-8 lg:grid-cols-3">
          {CREDITS.map((credit) => (
            <a
              key={credit.number}
              href={credit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-sand-200 bg-white p-6 transition-colors hover:border-pine-500"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif text-lg font-medium text-gold">{credit.number}</span>
                  <span className="rounded-full bg-pine-50 px-2.5 py-0.5 text-[11px] font-bold text-pine-700">
                    {credit.license}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-base font-bold text-navy">{credit.subject}</h2>
                <p className="mt-1 text-sm text-muted">{credit.author}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-pine-700 group-hover:text-pine-900">
                <span>Wikimedia Commons</span>
                <ArrowUpRightIcon className="size-3.5" />
              </span>
            </a>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
