import React from 'react';
import CalculatorCard from './CalculatorCard';

export default function CalculatorGrid({ title, subtitle, calculators }) {
  return (
    <section className="py-12 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-10">
        {/* Added dark:text-white and dark:text-slate-400 here */}
        <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-2 transition-colors">{title}</h2>
        {subtitle && <p className="text-slate-600 dark:text-slate-400 transition-colors">{subtitle}</p>}
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {calculators.map((calc, index) => (
          <CalculatorCard key={index} {...calc} />
        ))}
      </div>
    </section>
  );
}