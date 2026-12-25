import React from 'react';
import { Ruler, Paintbrush, Grid, HardHat, Home, Trees } from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = [
  { name: 'Room & Measurement', icon: Ruler, count: 15 },
  { name: 'Paint & Wall', icon: Paintbrush, count: 12 },
  { name: 'Flooring & Tiles', icon: Grid, count: 12 },
  { name: 'Concrete & Masonry', icon: HardHat, count: 16 },
  { name: 'Roofing & Gutters', icon: Home, count: 12 },
  { name: 'Landscaping', icon: Trees, count: 16 },
];

export default function Categories() {
  return (
    <section className="py-16 px-4 bg-slate-50 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-4">Browse by Category</h2>
          <div className="w-16 h-1 bg-blue-500 mx-auto rounded"></div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, index) => {
            const Icon = cat.icon;
            return (
              <Link 
                key={index} 
                to={`/categories/${cat.name.toLowerCase().replace(/ /g, '-')}`}
                className="bg-white dark:bg-slate-800 p-6 rounded-xl text-center shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md hover:border-blue-300 dark:hover:border-blue-500 hover:-translate-y-1 transition-all group"
              >
                <div className="flex justify-center mb-4 text-slate-400 dark:text-slate-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  <Icon size={32} strokeWidth={1.5} />
                </div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 mb-1">{cat.name}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{cat.count} tools</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}