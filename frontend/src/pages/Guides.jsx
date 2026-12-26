import React, { useState, useEffect } from 'react';
import { Calendar, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { API_URL } from '../config/api';

export default function Guides() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/articles`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setArticles(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-4">DIY Guides & Articles</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Expert advice, step-by-step tutorials, and tips to help you master your next home improvement project.
        </p>
      </div>

      {loading ? (
        <p className="text-center text-slate-500">Loading articles...</p>
      ) : articles.length === 0 ? (
        <div className="text-center py-20 text-slate-500">
          No published articles yet. Create one in the Admin Dashboard.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article key={article._id} className="bg-white dark:bg-slate-900 rounded-xl shadow-sm overflow-hidden border border-slate-200 dark:border-slate-800 flex flex-col group">
              <div className="h-56 overflow-hidden relative">
                <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <span className="text-xs font-bold text-amber-600 dark:text-amber-500 uppercase tracking-wider mb-2">{article.category}</span>
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-3 leading-tight flex-grow">
                  <Link to={`/guides/${article.slug}`} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    {article.title}
                  </Link>
                </h3>
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
                  <span className="flex items-center gap-1"><Calendar size={14} /> {article.date}</span>
                  <span className="flex items-center gap-1"><Clock size={14} /> {article.readTime || '5 min'} read</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}