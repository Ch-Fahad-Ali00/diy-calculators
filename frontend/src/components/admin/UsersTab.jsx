import React, { useState } from 'react';
import { Plus, KeyRound } from 'lucide-react';

export default function UsersTab({ currentUser, usersList, onCreateUser, onToggleStatus, onResetPassword }) {
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'Content Writer' });

  const handleCreate = (e) => {
    e.preventDefault();
    onCreateUser(newUser, () => setNewUser({ name: '', email: '', password: '', role: 'Content Writer' }));
  };

  const handleReset = (id, email) => {
    const newPassword = window.prompt(`Enter new password (min 6 chars) for ${email}:`);
    if (newPassword && newPassword.length >= 6) {
      onResetPassword(id, newPassword);
    } else if (newPassword) {
      alert('Password must be at least 6 characters');
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <h1 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white">Manage Administrators</h1>

      <form onSubmit={handleCreate} className="bg-white dark:bg-slate-900 p-4 sm:p-6 rounded-xl border border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <input type="text" placeholder="Name" required value={newUser.name} onChange={e => setNewUser({...newUser, name: e.target.value})} className="px-4 py-2 rounded-lg border dark:bg-slate-800 dark:text-white dark:border-slate-700" />
        <input type="email" placeholder="Email" required value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} className="px-4 py-2 rounded-lg border dark:bg-slate-800 dark:text-white dark:border-slate-700" />
        <input type="password" placeholder="Password" required value={newUser.password} onChange={e => setNewUser({...newUser, password: e.target.value})} className="px-4 py-2 rounded-lg border dark:bg-slate-800 dark:text-white dark:border-slate-700" />
        <div className="flex gap-2">
          <select value={newUser.role} onChange={e => setNewUser({...newUser, role: e.target.value})} className="flex-1 px-3 py-2 rounded-lg border dark:bg-slate-800 dark:text-white dark:border-slate-700">
            <option>Super Admin</option>
            <option>Administrator</option>
            <option>Editor</option>
            <option>Content Writer</option>
          </select>
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold"><Plus size={18} /></button>
        </div>
      </form>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-x-auto">
        <table className="w-full text-sm text-left min-w-[600px]">
          <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500">
            <tr>
              <th className="px-4 sm:px-6 py-3">Name</th>
              <th className="px-4 sm:px-6 py-3">Email</th>
              <th className="px-4 sm:px-6 py-3">Role</th>
              <th className="px-4 sm:px-6 py-3">Status</th>
              <th className="px-4 sm:px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {usersList.map(u => {
              const isSelf = u.email === currentUser.email;
              return (
                <tr key={u._id}>
                  <td className="px-4 sm:px-6 py-4 font-medium text-slate-800 dark:text-white">{u.name}</td>
                  <td className="px-4 sm:px-6 py-4 text-slate-500">{u.email}</td>
                  <td className="px-4 sm:px-6 py-4">
                    <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-700">{u.role}</span>
                  </td>
                  <td className="px-4 dark:text-white sm:px-6 py-4">{u.isActive ? 'Active' : 'Inactive'}</td>
                  <td className="px-4 sm:px-6 py-4 text-right space-x-3 whitespace-nowrap">
                    {!isSelf && (
                      <>
                        <button onClick={() => handleReset(u._id, u.email)} className="text-xs font-semibold text-amber-600 hover:underline inline-flex items-center gap-1">
                          <KeyRound size={14} /> Reset
                        </button>
                        <button onClick={() => onToggleStatus(u._id, u.isActive)} className="text-xs font-semibold text-blue-600 hover:underline">
                          {u.isActive ? 'Deactivate' : 'Activate'}
                        </button>
                      </>
                    )}
                    {isSelf && <span className="text-xs text-slate-400 italic">Current User</span>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}