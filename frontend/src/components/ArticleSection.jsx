import React, { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { API_URL } from '../config/api';

export default function ArticleSection() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/articles`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setArticles(data.slice(0, 3));
        }
      })
      .catch(() => {});
  }, []);

  if (articles.length === 0) return null;

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">DIY Guides & Articles</h2>
          <p className="text-slate-600 dark:text-slate-400">Learn how to do it right the first time.</p>
        </div>
        <Link to="/guides" className="hidden md:flex text-blue-600 dark:text-blue-400 font-semibold hover:underline items-center gap-1">
          View All &rarr;
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {articles.map((article) => (
          <article key={article._id} className="bg-white dark:bg-slate-900 rounded-xl shadow-sm overflow-hidden border border-slate-200 dark:border-slate-800 flex flex-col group transition-colors">
            <div className="h-48 overflow-hidden bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-800 relative">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                loading="lazy"
              />
            </div>

            <div className="p-6 flex flex-col flex-grow">
              <span className="text-xs font-bold text-amber-600 dark:text-amber-500 uppercase tracking-wider mb-2">
                {article.category}
              </span>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4 leading-tight flex-grow">
                <Link
                  to={`/guides/${article.slug}`}
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {article.title}
                </Link>
              </h3>
              <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 mt-auto">
                <Calendar size={16} className="mr-2" />
                {article.date}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}