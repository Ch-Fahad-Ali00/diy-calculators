import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Calculator, FolderOpen, ArrowRight } from 'lucide-react';
import { masterCategories } from '../data/inventory';
import { createSlug } from '../data/engine';
import { API_URL } from '../config/api';

export default function SearchDropdown({
  variant = 'navbar',
  placeholder = 'Search...',
  onClose,
}) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [dbCalculators, setDbCalculators] = useState([]);
  const wrapperRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${API_URL}/calculators`)
      .then(res => res.ok ? res.json() : [])
      .then(data => { if (Array.isArray(data)) setDbCalculators(data); })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const { allCalculators, allCategories } = useMemo(() => {
    const calcMap = new Map();

    masterCategories.forEach((category) => {
      category.calculators.forEach((calc) => {
        const title = typeof calc === 'string' ? calc : calc.title;
        const slug = createSlug(title);
        if (!calcMap.has(slug)) {
          calcMap.set(slug, {
            name: title,
            slug,
            category: category.name,
            categorySlug: category.slug,
          });
        }
      });
    });

    dbCalculators.forEach((dbCalc) => {
      const slug = dbCalc.slug || createSlug(dbCalc.title);
      calcMap.set(slug, {
        name: dbCalc.title,
        slug,
        category: dbCalc.category || 'General DIY & Geometry',
        categorySlug: createSlug(dbCalc.category || 'general-diy-geometry'),
      });
    });

    const cats = masterCategories.map((c) => ({
      name: c.name,
      slug: c.slug,
      count: c.calculators.length,
    }));

    return {
      allCalculators: Array.from(calcMap.values()),
      allCategories: cats,
    };
  }, [dbCalculators]);

  const filteredResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { calculators: [], categories: [] };

    const matchedCategories = allCategories
      .filter((c) => c.name.toLowerCase().includes(q))
      .slice(0, 4);

    const matchedCalculators = allCalculators
      .filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q)
      )
      .slice(0, 6);

    return { calculators: matchedCalculators, categories: matchedCategories };
  }, [query, allCalculators, allCategories]);

  const hasResults =
    filteredResults.calculators.length > 0 ||
    filteredResults.categories.length > 0;

  const handleSelect = (path) => {
    setIsOpen(false);
    setQuery('');
    if (onClose) onClose();
    navigate(path);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setIsOpen(false);
      if (onClose) onClose();
      navigate(`/calculators?search=${encodeURIComponent(query.trim())}`);
    }
  };

  const isHero = variant === 'hero';

  return (
    <div
      ref={wrapperRef}
      className={`relative ${isHero ? 'w-full max-w-2xl mx-auto' : 'w-full sm:w-64'}`}
    >
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <Search className={`absolute left-3 text-slate-400 ${isHero ? 'w-5 h-5 left-4' : 'w-4 h-4'}`} />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => { if (query.trim()) setIsOpen(true); }}
          placeholder={placeholder}
          className={
            isHero
              ? 'w-full pl-12 pr-24 py-4 rounded-lg text-slate-900 dark:text-white bg-white dark:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-amber-500/50 shadow-lg text-base sm:text-lg border border-transparent dark:border-slate-700'
              : 'w-full pl-9 pr-3 py-2 text-sm border border-slate-300 dark:border-slate-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-900 transition-colors'
          }
        />

        {isHero && (
          <button
            type="submit"
            className="absolute right-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 sm:px-6 py-2 rounded-md transition-colors text-sm sm:text-base"
          >
            Search
          </button>
        )}
      </form>

      {isOpen && query.trim() && (
        <div
          className={`absolute z-50 mt-2 w-full sm:w-[420px] md:w-[540px] max-w-[calc(100vw-2rem)] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-2xl overflow-hidden ${
            isHero ? 'left-0' : 'right-0 sm:right-0'
          }`}
        >
          {hasResults ? (
            <div className="max-h-[70vh] sm:max-h-96 overflow-y-auto p-3 space-y-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {/* Matching Categories */}
              {filteredResults.categories.length > 0 && (
                <div>
                  <p className="px-1 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Categories
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {filteredResults.categories.map((cat) => (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() => handleSelect(`/categories/${cat.slug}`)}
                        className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 hover:border-amber-400 dark:hover:border-amber-500 hover:shadow-sm text-left transition-all"
                      >
                        <div className="w-9 h-9 rounded-lg bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 flex items-center justify-center flex-shrink-0">
                          <FolderOpen size={18} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 line-clamp-2">
                            {cat.name}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{cat.count} tools</p>
                        </div>
                        <ArrowRight size={14} className="text-slate-400 flex-shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Matching Calculators */}
              {filteredResults.calculators.length > 0 && (
                <div>
                  <p className="px-1 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Calculators
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {filteredResults.calculators.map((calc) => (
                      <button
                        key={calc.slug}
                        type="button"
                        onClick={() => handleSelect(`/calculators/${calc.slug}`)}
                        className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-sm text-left transition-all"
                      >
                        <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center flex-shrink-0">
                          <Calculator size={18} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 line-clamp-2">
                            {calc.name}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{calc.category}</p>
                        </div>
                        <ArrowRight size={14} className="text-slate-400 flex-shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="p-6 text-center">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                No calculators or categories match "<strong>{query}</strong>".
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}