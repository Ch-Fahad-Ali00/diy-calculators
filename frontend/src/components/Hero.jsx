import React from 'react';
import { Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import SearchDropdown from './SearchDropdown';

export default function Hero() {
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

        <SearchDropdown
          variant="hero"
          placeholder="Search for a calculator (e.g., Paint, Concrete)..."
        />
      </div>
    </section>
  );
}