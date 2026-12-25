import React from 'react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, Calculator, FileText, Settings, Users, 
  LogOut, Eye, KeyRound 
} from 'lucide-react';

export default function AdminSidebar({ user, activeTab, setActiveTab, onLogout }) {
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    ...(['Super Admin', 'Administrator', 'Editor'].includes(user.role) 
      ? [{ id: 'calculators', label: 'Calculators', icon: Calculator }] : []),
    { id: 'articles', label: 'Articles & Guides', icon: FileText },
    ...(user.role === 'Super Admin' 
      ? [{ id: 'users', label: 'Administrators', icon: Users }] : []),
    ...(['Super Admin', 'Administrator'].includes(user.role) 
      ? [{ id: 'settings', label: 'SEO & AdSense', icon: Settings }] : []),
    { id: 'security', label: 'Change Password', icon: KeyRound },
  ];

  return (
    <aside className="w-full md:w-64 bg-white dark:bg-slate-900 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 flex flex-col flex-shrink-0">
      <div className="p-4 md:p-6 border-b border-slate-200 dark:border-slate-800">
        <h2 className="font-bold text-slate-800 dark:text-white">Admin Panel</h2>
        <p className="text-xs text-slate-500 mt-1">
          {user.name} • <span className="text-blue-600 font-semibold">{user.role}</span>
        </p>
      </div>

      <nav className="flex md:flex-col overflow-x-auto p-3 md:p-4 gap-2 md:space-y-2">
        {menuItems.map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex-shrink-0 flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2 md:py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === item.id
                  ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Icon size={18} /> {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-3 md:p-4 border-t border-slate-200 dark:border-slate-800 flex md:flex-col gap-2 md:space-y-2">
        <Link to="/" className="flex-1 md:w-full flex items-center justify-center md:justify-start gap-2 md:gap-3 px-3 md:px-4 py-2 text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg">
          <Eye size={18} /> View Site
        </Link>
        <button onClick={onLogout} className="flex-1 md:w-full flex items-center justify-center md:justify-start gap-2 md:gap-3 px-3 md:px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg">
          <LogOut size={18} /> Logout
        </button>
      </div>
    </aside>
  );
}