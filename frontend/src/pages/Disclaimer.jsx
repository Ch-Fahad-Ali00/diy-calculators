import React from 'react';

export default function Disclaimer() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-8">Disclaimer</h1>
      
      <div className="prose prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 space-y-6">
        <p>
          The information provided by DIY Calculators ("we," "us," or "our") on our website is for general informational and educational purposes only. All information on the site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, reliability, or completeness of any information on the site.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mt-8 mb-4">1. Professional Advice Disclaimer</h2>
        <p>
          The calculators and guides on this website do not constitute professional construction, engineering, electrical, or plumbing advice. Always consult with a qualified professional before beginning any construction or renovation project. Building codes and regulations vary by location.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mt-8 mb-4">2. Accuracy of Calculations</h2>
        <p>
          While our calculators use industry-standard formulas, actual material requirements can vary due to site conditions, product variations, waste factors, and human error. We always recommend purchasing 10–15% extra material and verifying critical measurements with a professional.
        </p>

        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mt-8 mb-4">3. External Links Disclaimer</h2>
        <p>
          The site may contain links to other websites or content belonging to or originating from third parties. Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, availability, or completeness by us.
        </p>
      </div>
    </div>
  );
}