import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/catalog';

interface FaqSectionProps {
  onContactClick: () => void;
}

export function FaqSection({ onContactClick }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="preguntas" className="scroll-mt-20 border-b border-stone-200 bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-wide text-amber-700">
            Resolvemos tus dudas
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#1E110B] sm:text-4xl">
            Preguntas frecuentes sobre inversión y operación
          </h2>
        </div>

        <div className="mt-10 divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-sm font-semibold text-[#1E110B] transition-colors hover:bg-stone-50 sm:text-base cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-amber-700"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-amber-700 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm leading-relaxed text-stone-600">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={onContactClick}
            className="inline-flex items-center justify-center rounded-lg bg-[#2A1710] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#3F2318] cursor-pointer"
          >
            Hablar con un asesor comercial
          </button>
        </div>
      </div>
    </section>
  );
}
