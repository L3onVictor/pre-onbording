import React, { useState } from 'react';
import { FAQItem } from '../types';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

interface FAQSectionProps {
  faqItems: FAQItem[];
}

const FAQSection: React.FC<FAQSectionProps> = ({ faqItems }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-5xl mx-auto pb-20 animate-in fade-in duration-500">
      <div className="mb-8">
        <h2 className="text-2xl sm:text-4xl font-extrabold text-brand-dark dark:text-white mb-2 tracking-tight">
          Dúvidas Frequentes (FAQ)
        </h2>
        <p className="text-sm sm:text-base text-brand-slate-600 dark:text-brand-slate-300">
          Encontre respostas rápidas para as principais dúvidas dos novos colaboradores.
        </p>
      </div>

      <div className="space-y-4">
        {faqItems.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={item.id}
              className="bg-white dark:bg-brand-slate-800 rounded-2xl border border-slate-100 dark:border-brand-slate-700 overflow-hidden shadow-sm"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-5 text-left flex justify-between items-center hover:bg-slate-50 dark:hover:bg-brand-slate-700/50 transition-colors focus:outline-none"
              >
                <div className="flex items-center space-x-3 pr-4">
                  <HelpCircle className="text-brand-dark dark:text-brand-accent flex-shrink-0" size={20} />
                  <span className="font-bold text-sm sm:text-base text-slate-800 dark:text-white">
                    {item.question}
                  </span>
                </div>
                {isOpen ? (
                  <ChevronUp className="text-slate-400 flex-shrink-0" size={20} />
                ) : (
                  <ChevronDown className="text-slate-400 flex-shrink-0" size={20} />
                )}
              </button>

              {isOpen && (
                <div className="p-5 border-t border-slate-100 dark:border-brand-slate-700 bg-slate-50 dark:bg-brand-slate-900/50">
                  <p className="text-xs sm:text-sm text-brand-slate-600 dark:text-brand-slate-300 leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FAQSection;