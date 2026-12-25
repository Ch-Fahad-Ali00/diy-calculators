import React, { useState } from 'react';
import { Plus, Edit } from 'lucide-react';

export default function CalculatorsTab({ user, calculators, onCreateCalc, onUpdateCalc }) {
  const [newCalc, setNewCalc] = useState({ 
    title: '', 
    category: 'General DIY', 
    description: '', 
    formula: '', 
    example: '', 
    tips: '', 
    mistakes: '' 
  });
  const [editingCalc, setEditingCalc] = useState(null);

  const isSuperOrAdmin = ['Super Admin', 'Administrator'].includes(user.role);

  const handleCreate = (e) => {
    e.preventDefault();
    onCreateCalc(newCalc, () => setNewCalc({ 
      title: '', 
      category: 'General DIY', 
      description: '', 
      formula: '', 
      example: '', 
      tips: '', 
      mistakes: '' 
    }));
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    onUpdateCalc(editingCalc, () => setEditingCalc(null));
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <h1 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white">Manage Calculators & Formulas</h1>

      {isSuperOrAdmin && (
        <form onSubmit={handleCreate} className="bg-white dark:bg-slate-900 p-4 sm:p-6 rounded-xl border border-slate-200 dark:border-slate-800 space-y-4">
          <h2 className="font-bold text-slate-800 dark:text-white">Add Calculator to Database</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input 
              type="text" 
              placeholder="Calculator Title (e.g., Addition Calculator)" 
              required 
              value={newCalc.title} 
              onChange={e => setNewCalc({...newCalc, title: e.target.value})} 
              className="px-4 py-2 rounded-lg border dark:bg-slate-800 dark:text-white dark:border-slate-700" 
            />
            <input 
              type="text" 
              placeholder="Category Name (e.g., General DIY & Geometry)" 
              required 
              value={newCalc.category} 
              onChange={e => setNewCalc({...newCalc, category: e.target.value})} 
              className="px-4 py-2 rounded-lg border dark:bg-slate-800 dark:text-white dark:border-slate-700" 
            />
          </div>
          <input 
            type="text" 
            placeholder="Short Description" 
            value={newCalc.description} 
            onChange={e => setNewCalc({...newCalc, description: e.target.value})} 
            className="w-full px-4 py-2 rounded-lg border dark:bg-slate-800 dark:text-white dark:border-slate-700" 
          />
          <textarea 
            rows="2" 
            placeholder="Formula Used (e.g., number+number, A-B, A*B, A/B, A%B)" 
            value={newCalc.formula} 
            onChange={e => setNewCalc({...newCalc, formula: e.target.value})} 
            className="w-full px-4 py-2 rounded-lg border dark:bg-slate-800 dark:text-white dark:border-slate-700" 
          />
          <button type="submit" className="w-full sm:w-auto bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold flex items-center justify-center gap-2">
            <Plus size={16} /> Save Calculator
          </button>
        </form>
      )}

      {editingCalc && (
        <form onSubmit={handleUpdate} className="bg-amber-50 dark:bg-amber-900/20 p-4 sm:p-6 rounded-xl border border-amber-200 dark:border-amber-800 space-y-4">
          <h2 className="font-bold text-slate-800 dark:text-white">Editing: {editingCalc.title}</h2>
          <input 
            type="text" 
            placeholder="Description" 
            value={editingCalc.description || ''} 
            onChange={e => setEditingCalc({...editingCalc, description: e.target.value})} 
            className="w-full px-4 py-2 rounded-lg border dark:bg-slate-800 dark:text-white dark:border-slate-700" 
          />
          {isSuperOrAdmin && (
            <textarea 
              rows="2" 
              placeholder="Formula (e.g., number+number, A-B, A*B, A/B)" 
              value={editingCalc.formula || ''} 
              onChange={e => setEditingCalc({...editingCalc, formula: e.target.value})} 
              className="w-full px-4 py-2 rounded-lg border dark:bg-slate-800 dark:text-white dark:border-slate-700" 
            />
          )}
          <div className="flex flex-wrap gap-3">
            <button type="submit" className="bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold">Save Changes</button>
            <button type="button" onClick={() => setEditingCalc(null)} className="px-5 py-2 rounded-lg border">Cancel</button>
          </div>
        </form>
      )}

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-x-auto">
        {calculators.length === 0 ? (
          <p className="p-8 text-center text-slate-500">No calculators in MongoDB yet.</p>
        ) : (
          <table className="w-full text-sm text-left min-w-[600px]">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500">
              <tr>
                <th className="px-4 sm:px-6 py-3">Title</th>
                <th className="px-4 sm:px-6 py-3">Category</th>
                <th className="px-4 sm:px-6 py-3">Formula</th>
                <th className="px-4 sm:px-6 py-3 text-right">Edit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {calculators.map(c => (
                <tr key={c._id}>
                  <td className="px-4 sm:px-6 py-4 font-medium text-slate-800 dark:text-white">{c.title}</td>
                  <td className="px-4 sm:px-6 py-4 text-slate-500">{c.category}</td>
                  <td className="px-4 sm:px-6 py-4 text-slate-500 truncate max-w-xs">{c.formula || '—'}</td>
                  <td className="px-4 sm:px-6 py-4 text-right">
                    <button onClick={() => setEditingCalc(c)} className="text-blue-600 hover:underline">
                      <Edit size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}