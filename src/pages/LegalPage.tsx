import { LEGAL_DOCUMENTS } from '../data/siteContent';
import { PageHero } from '../components/Layout';

export function LegalPage({ kind }: { kind: 'privacy' | 'terms' | 'disclaimer' }) {
  const doc = LEGAL_DOCUMENTS[kind];

  return (
    <>
      <PageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: doc.breadcrumb }]}
        eyebrow={doc.eyebrow}
        title={doc.title}
        subtitle={doc.updated}
      />

      <section className="bg-cream py-14 md:py-20">
        <div className="mx-auto max-w-3xl space-y-9 px-5 md:px-8">
          {doc.sections.map((section, idx) => (
            <div key={section.heading} className={idx > 0 ? 'border-t border-gold-200 pt-8' : ''}>
              <h2 className="font-serif text-2xl font-medium text-pine-950">{section.heading}</h2>
              <div className="mt-3 space-y-3 leading-relaxed text-ink/80">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
