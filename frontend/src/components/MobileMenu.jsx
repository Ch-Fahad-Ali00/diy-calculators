import React from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';

export default function MobileMenu({ isOpen, onClose }) {
  return (
    <>
      {/* Dark Overlay/Backdrop */}
      <div 
        className={`fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm md:hidden transition-opacity duration-300 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
        onClick={onClose}
      >
        {/* Sidebar Panel */}
        <div 
          className={`absolute top-0 right-0 w-72 h-full bg-white dark:bg-slate-900 shadow-2xl flex flex-col p-6 transition-transform duration-300 ease-in-out ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()} 
        >
          <div className="flex justify-between items-center mb-8 pb-4 border-b border-slate-200 dark:border-slate-800">
            <span className="text-lg font-bold text-slate-800 dark:text-white">Navigation</span>
            <button 
              onClick={onClose} 
              className="p-1 text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors"
            >
              <X size={24} />
            </button>
          </div>
          
          <nav className="flex flex-col space-y-2">
            {['Home', 'All Calculators', 'Categories', 'Guides & Articles', 'About Us', 'Contact Us'].map((item) => (
              <Link 
                key={item}
                to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`} 
                className="px-3 py-3 text-slate-700 dark:text-slate-300 font-medium hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-blue-400 rounded-lg transition-colors" 
                onClick={onClose}
              >
                {item}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}