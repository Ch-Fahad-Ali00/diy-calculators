import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Filter, ArrowUpDown, Calculator, ArrowRight } from 'lucide-react';
import { masterCategories } from '../data/inventory';
import { createSlug } from '../data/engine';

export default function AllCalculators() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular'); // 'popular' | 'az' | 'za'
  const [dbCalculators, setDbCalculators] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/calculators')
      .then(res => res.ok ? res.json() : [])
      .then(data => { if (Array.isArray(data)) setDbCalculators(data); })
      .catch(() => {});
  }, []);

  const allCalculatorsList = useMemo(() => {
    const map = new Map();

    masterCategories.forEach((category, catIndex) => {
      category.calculators.forEach((calc, index) => {
        const title = typeof calc === 'string' ? calc : calc.title;
        const slug = createSlug(title);
        if (!map.has(slug)) {
          map.set(slug, {
            name: title,
            slug,
            category: category.name,
            categorySlug: category.slug,
            popularity: (masterCategories.length - catIndex) * 100 - index
          });
        }
      });
    });

    dbCalculators.forEach((dbCalc) => {
      const slug = dbCalc.slug || createSlug(dbCalc.title);
      const existing = map.get(slug);
      map.set(slug, {
        name: dbCalc.title,
        slug,
        category: dbCalc.category || 'General DIY & Geometry',
        categorySlug: createSlug(dbCalc.category || 'general-diy-geometry'),
        popularity: existing ? existing.popularity + 500 : 500
      });
    });

    return Array.from(map.values());
  }, [dbCalculators]);

  useEffect(() => {
    setSearchTerm(searchParams.get('search') || '');
  }, [searchParams]);

  const filteredAndSortedCalculators = useMemo(() => {
    const filtered = allCalculatorsList.filter(calc => {
      const matchesSearch =
        calc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        calc.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === 'all' || calc.categorySlug === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'az') return a.name.localeCompare(b.name);
      if (sortBy === 'za') return b.name.localeCompare(a.name);
      return b.popularity - a.popularity;
    });
  }, [allCalculatorsList, searchTerm, selectedCategory, sortBy]);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (value.trim()) setSearchParams({ search: value });
    else setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">All Calculators</h1>
          <p className="text-slate-600 dark:text-slate-400">
            Browse our complete directory of {allCalculatorsList.length} free DIY tools.
          </p>
        </div>

        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-3 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search 250+ calculators..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-2.5 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 mb-8 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
          <Filter size={16} /> Category:
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="text-sm border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-1.5 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Categories ({allCalculatorsList.length})</option>
          {masterCategories.map(cat => (
            <option key={cat.id} value={cat.slug}>
              {cat.name} ({cat.calculators.length})
            </option>
          ))}
        </select>

        <div className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 ml-0 sm:ml-4">
          <ArrowUpDown size={16} /> Sort:
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="text-sm border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-1.5 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="popular">Most Popular</option>
          <option value="az">Alphabetical (A–Z)</option>
          <option value="za">Alphabetical (Z–A)</option>
        </select>

        <span className="text-sm text-slate-500 dark:text-slate-400 ml-auto">
          Showing <strong>{filteredAndSortedCalculators.length}</strong> tools
        </span>
      </div>

      {filteredAndSortedCalculators.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredAndSortedCalculators.map((calc) => (
            <Link
              key={calc.slug}
              to={`/calculators/${calc.slug}`}
              className="bg-white dark:bg-slate-900 p-4 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-md hover:border-blue-300 dark:hover:border-blue-500 transition-all group flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="w-8 h-8 rounded-md bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors flex-shrink-0">
                  <Calculator size={16} />
                </div>
                <ArrowRight size={16} className="text-slate-300 dark:text-slate-600 group-hover:text-blue-500 transition-colors mt-2" />
              </div>
              <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 mb-1 leading-snug">
                {calc.name}
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400 mt-auto pt-2">
                {calc.category}
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-4">No calculators found matching your search.</p>
          <button
            onClick={() => { setSearchTerm(''); setSelectedCategory('all'); setSortBy('popular'); setSearchParams({}); }}
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}