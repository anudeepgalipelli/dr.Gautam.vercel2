import { LEGAL_DOCUMENTS } from '../data/siteContent';
import { CtaBanner, PageHero } from '../components/Layout';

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
        <div className="mx-auto max-w-4xl space-y-5 px-5 md:px-8">
          {doc.sections.map((section) => (
            <div key={section.heading} className="rounded-2xl border border-sand-200 bg-white p-6 md:p-8">
              <h2 className="font-display text-lg font-bold text-navy">{section.heading}</h2>
              <div className="mt-2.5 space-y-3 text-sm leading-relaxed text-muted md:text-base">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
