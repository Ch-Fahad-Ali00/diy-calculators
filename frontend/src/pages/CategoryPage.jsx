import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, Calculator, ArrowRight } from 'lucide-react';
import { masterCategories } from '../data/inventory';
import { createSlug } from '../data/engine';
import { API_URL } from '../config/api';

const SLUG_ALIASES = {
  construction: 'concrete-cement-masonry',
  painting: 'paint-wall',
  flooring: 'flooring-tiles',
  roofing: 'roofing-gutters',
  landscaping: 'landscaping-gardening',
  'solar-energy': 'solar-energy',
  electrical: 'electrical-lighting',
  plumbing: 'plumbing-water',
};

export default function CategoryPage() {
  const { categorySlug } = useParams();
  const [dbCalculators, setDbCalculators] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/calculators`)
      .then(res => res.ok ? res.json() : [])
      .then(data => { if (Array.isArray(data)) setDbCalculators(data); })
      .catch(() => {});
  }, []);

  const resolvedSlug = SLUG_ALIASES[categorySlug] || categorySlug;
  const category = masterCategories.find(c => c.slug === resolvedSlug);

  if (!category) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-4">Category Not Found</h1>
        <p className="text-slate-600 dark:text-slate-400 mb-6">
          The category "{categorySlug}" does not exist.
        </p>
        <Link to="/categories" className="inline-block bg-blue-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-blue-700">
          Return to Categories
        </Link>
      </div>
    );
  }

  const map = new Map();
  category.calculators.forEach(c => {
    const title = typeof c === 'string' ? c : c.title;
    const slug = createSlug(title);
    map.set(slug, { title, slug });
  });

  dbCalculators
    .filter(c => (c.category || '').toLowerCase() === category.name.toLowerCase())
    .forEach(c => {
      const slug = c.slug || createSlug(c.title);
      map.set(slug, { title: c.title, slug });
    });

  const uniqueCalculators = Array.from(map.values());

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav className="flex items-center text-sm text-slate-500 dark:text-slate-400 mb-6">
        <Link to="/" className="hover:text-blue-600 dark:hover:text-blue-400">Home</Link>
        <ChevronRight size={16} className="mx-1" />
        <Link to="/categories" className="hover:text-blue-600 dark:hover:text-blue-400">Categories</Link>
        <ChevronRight size={16} className="mx-1" />
        <span className="font-semibold text-slate-800 dark:text-slate-200">{category.name}</span>
      </nav>

      <div className="mb-12 max-w-3xl">
        <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-4">{category.name} Calculators</h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          Browse our collection of free online {category.name.toLowerCase()} calculators. Whether you are a professional contractor or a DIY enthusiast, these tools will help you estimate materials, calculate costs, and plan your project accurately. No login required.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-16">
        {uniqueCalculators.map((calc) => (
          <Link
            key={calc.slug}
            to={`/calculators/${calc.slug}`}
            className="bg-white dark:bg-slate-900 p-4 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-md hover:border-blue-300 dark:hover:border-blue-500 transition-all group flex justify-between items-center"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-md bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors flex-shrink-0">
                <Calculator size={16} />
              </div>
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                {calc.title}
              </span>
            </div>
            <ArrowRight size={16} className="text-slate-300 dark:text-slate-600 group-hover:text-blue-500 transition-colors" />
          </Link>
        ))}
      </div>

      <div className="max-w-3xl border-t border-slate-200 dark:border-slate-800 pt-12">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-lg border border-slate-200 dark:border-slate-800">
            <h3 className="font-bold text-slate-800 dark:text-white mb-2">How accurate are these {category.name.toLowerCase()} calculators?</h3>
            <p className="text-slate-600 dark:text-slate-400">Our calculators use standard industry formulas to provide highly accurate estimates. However, we always recommend adding a 10% waste margin for materials.</p>
          </div>
          <div className="bg-white dark:bg-slate-900 p-6 rounded-lg border border-slate-200 dark:border-slate-800">
            <h3 className="font-bold text-slate-800 dark:text-white mb-2">Do I need to create an account to use these tools?</h3>
            <p className="text-slate-600 dark:text-slate-400">No. All our calculators are 100% free and accessible without registration or providing personal information.</p>
          </div>
        </div>
      </div>
    </div>
  );
}