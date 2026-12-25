import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-32 px-4 text-center">
      <div className="w-20 h-20 bg-amber-50 dark:bg-amber-900/20 text-amber-500 rounded-full flex items-center justify-center mb-6">
        <AlertTriangle size={40} />
      </div>
      <h1 className="text-5xl font-extrabold text-slate-800 dark:text-white mb-4">404</h1>
      <h2 className="text-2xl font-bold text-slate-700 dark:text-slate-300 mb-4">Page Not Found</h2>
      <p className="text-slate-600 dark:text-slate-400 max-w-md mb-8">
        The page you are looking for doesn't exist or has been moved. Try searching for a calculator or return to the homepage.
      </p>
      <div className="flex gap-4">
        <Link to="/" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors">
          Go to Homepage
        </Link>
        <Link to="/calculators" className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold px-6 py-2.5 rounded-lg transition-colors">
          Browse Calculators
        </Link>
      </div>
    </div>
  );
}