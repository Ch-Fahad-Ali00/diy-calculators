import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';

export default function MobileMenu({ isOpen, onClose }) {
  const location = useLocation();

  // Close menu automatically whenever the route changes
  useEffect(() => {
    if (isOpen) {
      onClose();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  // Prevent body scroll while menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <div
      className={`fixed inset-0 z-50 md:hidden transition-opacity duration-300 ${
        isOpen
          ? 'opacity-100 visible pointer-events-auto'
          : 'opacity-0 invisible pointer-events-none'
      }`}
      onClick={onClose}
      aria-hidden={!isOpen}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />

      {/* Slide-in Panel */}
      <div
        className={`absolute top-0 right-0 w-72 max-w-[85vw] h-full bg-white dark:bg-slate-900 shadow-2xl flex flex-col p-6 transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-200 dark:border-slate-800">
          <span className="text-lg font-bold text-slate-800 dark:text-white">Navigation</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="p-1.5 text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex flex-col space-y-2">
          {[
            { label: 'Home', path: '/' },
            { label: 'All Calculators', path: '/calculators' },
            { label: 'Categories', path: '/categories' },
            { label: 'Guides & Articles', path: '/guides' },
            { label: 'About Us', path: '/about' },
            { label: 'Contact Us', path: '/contact' },
          ].map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={onClose}
              className="px-3 py-3 text-slate-700 dark:text-slate-300 font-medium hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-blue-400 rounded-lg transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}