import React from 'react';
import { Save } from 'lucide-react';

export default function SettingsTab({ settings, setSettings, onSave }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(settings);
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white mb-6">SEO & AdSense Settings</h1>
      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 p-4 sm:p-6 rounded-xl border border-slate-200 dark:border-slate-800 space-y-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Site Title</label>
          <input type="text" value={settings.siteTitle} onChange={e => setSettings({...settings, siteTitle: e.target.value})} className="w-full px-4 py-2 rounded-lg border dark:bg-slate-800 dark:text-white dark:border-slate-700" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Site Description (Meta)</label>
          <textarea rows="2" value={settings.siteDescription} onChange={e => setSettings({...settings, siteDescription: e.target.value})} className="w-full px-4 py-2 rounded-lg border dark:bg-slate-800 dark:text-white dark:border-slate-700" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Google AdSense Publisher ID</label>
          <input type="text" placeholder="ca-pub-XXXXXXXXXXXXXXXX" value={settings.adsensePublisherId} onChange={e => setSettings({...settings, adsensePublisherId: e.target.value})} className="w-full px-4 py-2 rounded-lg border dark:bg-slate-800 dark:text-white dark:border-slate-700" />
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
          <input type="checkbox" checked={settings.adsenseEnabled} onChange={e => setSettings({...settings, adsenseEnabled: e.target.checked})} />
          Enable Ad Placements
        </label>
        <button type="submit" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-lg flex items-center justify-center gap-2">
          <Save size={18} /> Save Settings
        </button>
      </form>
    </div>
  );
}