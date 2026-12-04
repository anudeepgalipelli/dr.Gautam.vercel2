import { CREDITS } from '../data/siteContent';
import { PageHero } from '../components/Layout';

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
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <ol className="divide-y divide-gold-200 border-y border-gold-200">
            {CREDITS.map((credit) => (
              <li
                key={credit.number}
                className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center"
              >
                <div className="flex items-baseline gap-6">
                  <span className="font-serif text-lg text-gold">{credit.number}</span>
                  <div>
                    <p className="font-serif text-xl font-medium text-pine-950">{credit.subject}</p>
                    <p className="mt-1 text-sm text-ink/75">
                      {credit.author} · {credit.license}
                    </p>
                  </div>
                </div>
                <a
                  href={credit.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start text-sm font-semibold text-pine-950 underline decoration-gold underline-offset-4 hover:text-pine-700 sm:self-center"
                >
                  Wikimedia Commons
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
