import React, { useState } from 'react';
import { KeyRound } from 'lucide-react';

export default function SecurityTab({ onChangePassword }) {
  const [form, setForm] = useState({ currentPassword: '', newPassword: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    onChangePassword(form, () => setForm({ currentPassword: '', newPassword: '' }));
  };

  return (
    <div className="max-w-md">
      <h1 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white mb-6">Change Your Password</h1>
      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 p-4 sm:p-6 rounded-xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Current Password</label>
          <input type="password" required value={form.currentPassword} onChange={e => setForm({...form, currentPassword: e.target.value})} className="w-full px-4 py-2 rounded-lg border dark:bg-slate-800 dark:text-white dark:border-slate-700" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">New Password (min 6 chars)</label>
          <input type="password" required minLength={6} value={form.newPassword} onChange={e => setForm({...form, newPassword: e.target.value})} className="w-full px-4 py-2 rounded-lg border dark:bg-slate-800 dark:text-white dark:border-slate-700" />
        </div>
        <button type="submit" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-lg flex items-center justify-center gap-2">
          <KeyRound size={18} /> Update Password
        </button>
      </form>
    </div>
  );
}