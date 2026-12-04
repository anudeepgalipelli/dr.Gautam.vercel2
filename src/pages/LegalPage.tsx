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
        titleItalic={doc.titleItalic}
        subtitle={doc.heroSubtitle}
      />

      <section className="bg-cream py-14 md:py-20">
        <div className="mx-auto max-w-3xl space-y-9 px-5 md:px-8">
          <p className="text-sm font-medium text-ink/60">{doc.updated}</p>

          {doc.sections.map((section) => (
            <div key={section.heading} className="border-t border-gold-200 pt-8">
              <h2 className="font-serif text-2xl font-medium text-pine-950">{section.heading}</h2>
              <div className="mt-3 space-y-3 leading-relaxed text-ink/80">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}

          <div className="rounded-2xl border border-gold-200 bg-[#fffdf8] p-6 text-sm leading-relaxed text-ink/80">
            {doc.contactPrompt}
          </div>
        </div>
      </section>
    </>
  );
}
