import React, { useState } from 'react';
import { Search, Compass } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

export default function Hero() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/calculators?search=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <section className="bg-slate-900 dark:bg-slate-950 text-white py-20 px-4 text-center transition-colors">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
          Free Online Home & <span className="text-blue-400">DIY Calculators</span>
        </h1>
        <p className="text-lg md:text-xl mb-8 text-slate-300 dark:text-slate-400 max-w-2xl mx-auto">
          Calculate materials, estimate project costs and plan your home improvement projects with our free and easy-to-use calculators.
        </p>

        <div className="mb-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/calculators"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-3.5 rounded-lg shadow-lg transition-colors text-lg"
          >
            <Compass size={22} /> Explore Calculators
          </Link>
        </div>

        <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto flex items-center">
          <Search className="absolute left-4 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search for a calculator (e.g., Paint, Concrete)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-12 pr-32 py-4 rounded-lg text-slate-900 dark:text-white bg-white dark:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-amber-500/50 shadow-lg text-lg transition-colors border border-transparent dark:border-slate-700"
          />
          <button
            type="submit"
            className="absolute right-2 bg-blue-500 hover:bg-blue-600 cursor-pointer text-white font-semibold px-6 py-2 rounded-md transition-colors"
          >
            Search
          </button>
        </form>
      </div>
    </section>
  );
}