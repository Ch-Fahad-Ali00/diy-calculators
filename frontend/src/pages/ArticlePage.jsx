import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, Calendar, Clock } from 'lucide-react';
import { API_URL } from '../config/api';

export default function ArticlePage() {
  const { articleSlug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/articles/${articleSlug}`)
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        setArticle(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [articleSlug]);

  if (loading) return <div className="text-center py-20 text-slate-500">Loading...</div>;

  if (!article) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-4">Article Not Found</h1>
        <Link to="/guides" className="text-blue-600 hover:underline">Return to Guides</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav className="flex items-center text-sm text-slate-500 dark:text-slate-400 mb-6">
        <Link to="/" className="hover:text-blue-600">Home</Link>
        <ChevronRight size={16} className="mx-1" />
        <Link to="/guides" className="hover:text-blue-600">Guides</Link>
        <ChevronRight size={16} className="mx-1" />
        <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">{article.title}</span>
      </nav>

      <header className="mb-8 text-center">
        <span className="text-sm font-bold text-amber-600 uppercase tracking-wider mb-3 block">{article.category}</span>
        <h1 className="text-3xl md:text-5xl font-bold text-slate-800 dark:text-white mb-6 leading-tight">{article.title}</h1>
        <div className="flex items-center justify-center gap-6 text-sm text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-2"><Calendar size={16} /> {article.date}</span>
          <span className="flex items-center gap-2"><Clock size={16} /> {article.readTime || '5 min'} read</span>
        </div>
      </header>

      <div className="rounded-xl overflow-hidden mb-10 h-64 md:h-96">
        <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
      </div>

      <article className="prose prose-slate dark:prose-invert prose-lg max-w-none mb-12 whitespace-pre-line text-slate-600 dark:text-slate-300">
        {article.content}
      </article>
    </div>
  );
}