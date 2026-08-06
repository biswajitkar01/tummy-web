'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FAQItem {
  question: string;
  answer: React.ReactNode;
}

interface FAQAccordionProps {
  items: FAQItem[];
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="space-y-4 max-w-3xl mx-auto">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className="rounded-2xl border border-tummy-card-border bg-white overflow-hidden shadow-sm transition-all duration-200"
          >
            <button
              onClick={() => toggle(idx)}
              className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none focus:bg-tummy-purple-subtle/50 transition-colors"
              aria-expanded={isOpen}
            >
              <span className="font-semibold text-tummy-dark text-base sm:text-lg pr-4">
                {item.question}
              </span>
              <div
                className={`w-8 h-8 rounded-full bg-tummy-purple-light flex items-center justify-center text-tummy-purple shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 bg-tummy-purple text-white' : ''
                }`}
              >
                <ChevronDown className="w-4 h-4" />
              </div>
            </button>

            {isOpen && (
              <div className="px-6 pb-6 pt-1 text-tummy-muted text-sm sm:text-base leading-relaxed border-t border-tummy-card-border/60">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
