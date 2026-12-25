import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  { q: 'Are these DIY calculators free to use?', a: 'Yes, all of our home improvement and construction calculators are 100% free. No login or registration is required.' },
  { q: 'How accurate are the material estimates?', a: 'Our calculators use standard industry formulas. We always recommend purchasing 10-15% extra material to account for waste and mistakes.' },
  { q: 'Can I use these calculators on my mobile phone?', a: 'Absolutely. Our entire platform is fully responsive and designed to work seamlessly on mobile phones, tablets, and desktops.' },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-16 px-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-4">Frequently Asked Questions</h2>
          <div className="w-16 h-1 bg-blue-500 mx-auto rounded"></div>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden shadow-sm">
              <button 
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left px-6 py-5 font-semibold text-slate-800 dark:text-slate-100 flex justify-between items-center focus:outline-none hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
              >
                {faq.q}
                {openIndex === index ? (
                  <ChevronUp className="text-blue-600 dark:text-blue-400" size={20} />
                ) : (
                  <ChevronDown className="text-slate-400 dark:text-slate-500" size={20} />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5 text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-700 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}