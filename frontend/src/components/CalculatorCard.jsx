// src/components/CalculatorCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Paintbrush, Truck, LayoutGrid, Ruler, Sun, Hammer, Home, Trees, Calculator } from 'lucide-react';

// Map the icon names from our data to the actual Lucide components
const iconMap = {
  Paintbrush: Paintbrush,
  Truck: Truck,
  LayoutGrid: LayoutGrid,
  Ruler: Ruler,
  Sun: Sun,
  Hammer: Hammer,
  Home: Home,
  Trees: Trees,
};

export default function CalculatorCard({ title, description, category, icon }) {
  // Fallback to a generic calculator if the icon isn't found
  const IconComponent = iconMap[icon] || Calculator;

  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm hover:shadow-md transition-all border border-slate-200 dark:border-slate-800 flex flex-col h-full group">
      
      <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 dark:group-hover:bg-blue-500 group-hover:text-white transition-colors">
        {/* Render the dynamic icon here */}
        <IconComponent size={24} strokeWidth={1.5} />
      </div>
      
      <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">{title}</h3>
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 flex-grow leading-relaxed">{description}</p>
      
      <div className="flex justify-between items-center mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
        <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-full">
          {category}
        </span>
        <Link 
          to={`/calculators/${title.toLowerCase().replace(/ /g, '-')}`} 
          className="text-sm font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1 hover:text-blue-700 dark:hover:text-blue-300"
        >
          Open Tool <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}