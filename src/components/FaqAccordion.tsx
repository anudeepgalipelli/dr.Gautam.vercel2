import { useState } from 'react';
import { CLINIC, type FaqItem } from '../data/siteContent';
import { ChevronDownIcon, PhoneIcon, WhatsAppIcon } from './Icons';

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.number}
            className="overflow-hidden rounded-2xl border border-sand-200 bg-white transition-colors"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left md:px-6 md:py-5"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-serif text-sm font-semibold text-gold">{item.number}</span>
                <span className="font-display text-base font-bold text-navy md:text-lg">{item.q}</span>
              </div>
              <ChevronDownIcon
                className={`size-5 shrink-0 text-pine-700 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-sand-200/70 px-5 pb-5 pt-4 text-sm leading-relaxed text-muted md:px-6 md:pl-14 md:text-base">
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
    <div className="rounded-2xl border border-sand-200 bg-white p-6 shadow-[0_14px_40px_-24px_rgba(13,59,79,0.28)]">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-pine-700">Support</p>
      <h3 className="mt-2 font-display text-2xl font-bold text-navy">Need Assistance?</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        For routine enquiries, call the appointment line or send a message on WhatsApp. In an emergency, go to the nearest emergency department.
      </p>
      <div className="mt-5 flex flex-col gap-2.5">
        <a
          href={CLINIC.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-pine-700 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-pine-900"
        >
          <PhoneIcon className="size-4" />
          <span>{CLINIC.phoneDisplay}</span>
        </a>
        <a
          href={CLINIC.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1fa855] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#178a45]"
        >
          <WhatsAppIcon className="size-5" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
