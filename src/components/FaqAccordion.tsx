import { useState } from 'react';
import { CLINIC, type FaqItem } from '../data/siteContent';
import { PhoneIcon, WhatsAppIcon } from './Icons';

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="border-t border-gold/60">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.number} className="border-b border-gold/60">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full scroll-mt-32 items-center justify-between gap-4 py-5 text-left"
            >
              <div className="flex items-baseline gap-6">
                <span className="w-8 shrink-0 font-serif text-base text-[#8a6a2f]">{item.number}</span>
                <span className="font-serif text-xl font-medium leading-snug text-pine-950 md:text-2xl">{item.q}</span>
              </div>
              <span
                aria-hidden="true"
                className={`grid size-10 shrink-0 place-items-center rounded-full border text-2xl font-light transition-colors ${
                  isOpen
                    ? 'border-pine-900 bg-pine-900 text-white'
                    : 'border-gold text-[#8a6a2f] hover:bg-gold/10'
                }`}
              >
                {isOpen ? '−' : '+'}
              </span>
            </button>
            {isOpen && (
              <div className="whitespace-pre-line pb-6 pl-14 pr-2 text-lg leading-relaxed text-ink/80 md:pr-16">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function NeedAssistanceCard() {
  return (
    <div className="mt-10 rounded-2xl bg-[#0b3a34] p-7 text-white md:p-8">
      <p className="font-serif text-2xl md:text-[1.9rem]">Need Assistance?</p>
      <p className="mt-2 leading-relaxed text-white/80">
        For routine enquiries, call the appointment line or send a message on WhatsApp. In an emergency, go to the nearest emergency department.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={CLINIC.phoneHref}
          className="inline-flex items-center gap-2.5 rounded-full bg-cream px-6 py-3 text-sm font-semibold text-pine-950 transition-colors hover:bg-white"
        >
          <PhoneIcon className="size-4" />
          <span>{CLINIC.phoneDisplay}</span>
        </a>
        <a
          href={CLINIC.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 rounded-full border border-[#d6b475]/50 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
        >
          <WhatsAppIcon className="size-4 text-[#d6b475]" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
