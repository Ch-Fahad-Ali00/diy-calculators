import React from 'react';
import { Link } from 'react-router-dom';
import { masterCategories } from '../data/inventory';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  // Take the first 5 categories from our master inventory for the footer links
  const popularCategories = masterCategories.slice(0, 5);

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t-4 border-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <Link to="/" className="text-2xl font-extrabold text-white mb-4 inline-block tracking-tight">
              DIY <span className="text-blue-500">Calculators</span>
            </Link>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              Free online calculators for home improvement, construction, and DIY projects. Calculate materials, estimate costs, and plan accurately.
            </p>
            <p className="text-xs text-slate-500">
              A product of TechUnity GOC (Pvt) Ltd.
            </p>
          </div>

          {/* Dynamic Categories */}
          <div>
            <h3 className="text-white font-bold mb-5 uppercase tracking-wider text-sm">Categories</h3>
            <ul className="space-y-3 text-sm">
              {popularCategories.map((cat) => (
                <li key={cat.id}>
                  <Link 
                    to={`/categories/${cat.slug}`} 
                    className="hover:text-blue-400 transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/categories" className="text-blue-400 hover:text-blue-300 font-semibold transition-colors">
                  View All Categories &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-5 uppercase tracking-wider text-sm">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/calculators" className="hover:text-blue-400 transition-colors">All Calculators</Link></li>
              <li><Link to="/guides" className="hover:text-blue-400 transition-colors">Guides & Articles</Link></li>
              <li><Link to="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-bold mb-5 uppercase tracking-wider text-sm">Legal</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/privacy-policy" className="hover:text-blue-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-blue-400 transition-colors">Terms of Service</Link></li>
              <li><Link to="/disclaimer" className="hover:text-blue-400 transition-colors">Disclaimer</Link></li>
              <li><Link to="/sitemap" className="hover:text-blue-400 transition-colors">Sitemap</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 text-sm text-center md:flex md:justify-between md:text-left text-slate-500">
          <p>&copy; {currentYear} TechUnity GOC (Pvt) Ltd. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed for DIY enthusiasts worldwide.</p>
        </div>
      </div>
    </footer>
  );
}