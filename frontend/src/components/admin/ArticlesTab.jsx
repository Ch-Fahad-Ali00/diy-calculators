import React, { useState } from 'react';
import { Plus, Trash2, Edit } from 'lucide-react';

export default function ArticlesTab({ user, articles, loading, onCreateArticle, onUpdateArticle, onDeleteArticle }) {
  const [newArticle, setNewArticle] = useState({
    title: '',
    category: 'Painting',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=800&auto=format&fit=crop',
    content: '',
    status: 'Published'
  });
  const [editingArticle, setEditingArticle] = useState(null);

  const handleCreate = (e) => {
    e.preventDefault();
    onCreateArticle(newArticle, () => setNewArticle({
      title: '',
      category: 'Painting',
      image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=800&auto=format&fit=crop',
      content: '',
      status: 'Published'
    }));
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    onUpdateArticle(editingArticle, () => setEditingArticle(null));
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <h1 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white">Manage Articles & Guides</h1>

      <form onSubmit={handleCreate} className="bg-white dark:bg-slate-900 p-4 sm:p-6 rounded-xl border border-slate-200 dark:border-slate-800 space-y-4">
        <h2 className="font-bold text-slate-800 dark:text-white">Create New Article</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" placeholder="Article Title" required value={newArticle.title} onChange={e => setNewArticle({...newArticle, title: e.target.value})} className="px-4 py-2 rounded-lg border dark:bg-slate-800 dark:text-white dark:border-slate-700" />
          <select value={newArticle.category} onChange={e => setNewArticle({...newArticle, category: e.target.value})} className="px-4 py-2 rounded-lg border dark:bg-slate-800 dark:text-white dark:border-slate-700">
            <option>Painting</option><option>Construction</option><option>Flooring</option><option>Roofing</option><option>Solar</option>
          </select>
        </div>
        <input type="url" placeholder="Image URL" required value={newArticle.image} onChange={e => setNewArticle({...newArticle, image: e.target.value})} className="w-full px-4 py-2 rounded-lg border dark:bg-slate-800 dark:text-white dark:border-slate-700" />
        <textarea rows="4" placeholder="Write article content..." required value={newArticle.content} onChange={e => setNewArticle({...newArticle, content: e.target.value})} className="w-full px-4 py-2 rounded-lg border dark:bg-slate-800 dark:text-white dark:border-slate-700" />
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <select value={newArticle.status} onChange={e => setNewArticle({...newArticle, status: e.target.value})} className="w-full sm:w-auto px-3 py-2 rounded-lg border dark:bg-slate-800 dark:text-white dark:border-slate-700 text-sm">
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
            {user.role === 'Content Writer' && <option value="Review">Submit for Review</option>}
          </select>
          <button type="submit" disabled={loading} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold flex items-center justify-center gap-2">
            <Plus size={16} /> Save Article
          </button>
        </div>
      </form>

      {editingArticle && (
        <form onSubmit={handleUpdate} className="bg-amber-50 dark:bg-amber-900/20 p-4 sm:p-6 rounded-xl border border-amber-200 dark:border-amber-800 space-y-4">
          <h2 className="font-bold text-slate-800 dark:text-white">Edit Article: {editingArticle.title}</h2>
          <input type="text" value={editingArticle.title} onChange={e => setEditingArticle({...editingArticle, title: e.target.value})} className="w-full px-4 py-2 rounded-lg border dark:bg-slate-800 dark:text-white dark:border-slate-700" />
          <textarea rows="4" value={editingArticle.content} onChange={e => setEditingArticle({...editingArticle, content: e.target.value})} className="w-full px-4 py-2 rounded-lg border dark:bg-slate-800 dark:text-white dark:border-slate-700" />
          <div className="flex flex-wrap gap-3">
            <select value={editingArticle.status} onChange={e => setEditingArticle({...editingArticle, status: e.target.value})} className="px-3 py-2 rounded-lg border dark:bg-slate-800 dark:text-white dark:border-slate-700">
              <option value="Draft">Draft</option>
              <option value="Review">Review</option>
              <option value="Published">Published</option>
            </select>
            <button type="submit" className="bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold">Save</button>
            <button type="button" onClick={() => setEditingArticle(null)} className="px-5 py-2 rounded-lg border">Cancel</button>
          </div>
        </form>
      )}

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-x-auto">
        <table className="w-full text-sm text-left min-w-[600px]">
          <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500">
            <tr>
              <th className="px-4 sm:px-6 py-3">Title</th>
              <th className="px-4 sm:px-6 py-3">Category</th>
              <th className="px-4 sm:px-6 py-3">Status</th>
              <th className="px-4 sm:px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {articles.map(art => (
              <tr key={art._id}>
                <td className="px-4 sm:px-6 py-4 font-medium text-slate-800 dark:text-white">{art.title}</td>
                <td className="px-4 sm:px-6 py-4 text-slate-500">{art.category}</td>
                <td className="px-4 sm:px-6 py-4">
                  <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-700">{art.status}</span>
                </td>
                <td className="px-4 sm:px-6 py-4 text-right space-x-3 whitespace-nowrap">
                  <button onClick={() => setEditingArticle(art)} className="text-blue-600 hover:text-blue-800">
                    <Edit size={16} className="inline" />
                  </button>
                  {['Super Admin', 'Administrator', 'Editor'].includes(user.role) && (
                    <button onClick={() => onDeleteArticle(art._id)} className="text-rose-500 hover:text-rose-700">
                      <Trash2 size={16} className="inline" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}