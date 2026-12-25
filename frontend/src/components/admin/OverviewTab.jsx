import React from 'react';

export default function OverviewTab({ user, calculators, articles }) {
  const isContentWriter = user.role === 'Content Writer';

  return (
    <div>
      <h1 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white mb-6">
        Dashboard Overview
      </h1>

      <div className={`grid grid-cols-1 ${isContentWriter ? 'sm:grid-cols-2' : 'sm:grid-cols-3'} gap-4 sm:gap-6`}>
        
        {/* Hide Database Calculators card completely for Content Writer */}
        {!isContentWriter && (
          <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-xl border border-slate-200 dark:border-slate-800">
            <p className="text-sm text-slate-500">Database Calculators</p>
            <p className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-white mt-1">
              {calculators.length}
            </p>
          </div>
        )}

        <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-xl border border-slate-200 dark:border-slate-800">
          <p className="text-sm text-slate-500">Published Articles</p>
          <p className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-white mt-1">
            {articles.filter(a => a.status === 'Published').length}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-xl border border-slate-200 dark:border-slate-800">
          <p className="text-sm text-slate-500">Your Access Level</p>
          <p className="text-lg sm:text-xl font-bold text-blue-600 mt-1">{user.role}</p>
        </div>

      </div>
    </div>
  );
}