import React from 'react';
import { Link } from 'react-router-dom';
import { masterCategories } from '../data/inventory';

export default function Sitemap() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-8">Sitemap</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        
        {/* Main Pages */}
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-800 pb-2">Main Pages</h2>
          <ul className="space-y-2 text-slate-600 dark:text-slate-400">
            <li><Link to="/" className="hover:text-blue-600">Home</Link></li>
            <li><Link to="/calculators" className="hover:text-blue-600">All Calculators</Link></li>
            <li><Link to="/categories" className="hover:text-blue-600">Categories</Link></li>
            <li><Link to="/guides" className="hover:text-blue-600">Guides & Articles</Link></li>
            <li><Link to="/about" className="hover:text-blue-600">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-blue-600">Contact Us</Link></li>
          </ul>
        </div>

        {/* Legal Pages */}
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-800 pb-2">Legal</h2>
          <ul className="space-y-2 text-slate-600 dark:text-slate-400">
            <li><Link to="/privacy-policy" className="hover:text-blue-600">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-blue-600">Terms of Service</Link></li>
            <li><Link to="/disclaimer" className="hover:text-blue-600">Disclaimer</Link></li>
          </ul>
        </div>

        {/* All Categories */}
        <div className="md:col-span-2 lg:col-span-1">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-800 pb-2">Calculator Categories</h2>
          <ul className="space-y-2 text-slate-600 dark:text-slate-400">
            {masterCategories.map((cat) => (
              <li key={cat.id}>
                <Link to={`/categories/${cat.slug}`} className="hover:text-blue-600">
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}