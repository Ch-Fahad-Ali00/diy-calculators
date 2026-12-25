import React, { useEffect, useState } from 'react';
import { API_URL } from '../config/api';

export default function AdSense({ format = 'horizontal', className = '' }) {
  const [enabled, setEnabled] = useState(true);
  const [publisherId, setPublisherId] = useState('');
  const [adConsent, setAdConsent] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/admin/settings`)
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data) {
          setEnabled(data.adsenseEnabled ?? true);
          setPublisherId(data.adsensePublisherId || '');
        }
      })
      .catch(() => {});

    const stored = localStorage.getItem('diy_cookie_consent');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setAdConsent(!!parsed.advertising);
      } catch {}
    }

    const handleConsentUpdate = (e) => {
      setAdConsent(!!e.detail.advertising);
    };
    window.addEventListener('cookieConsentUpdated', handleConsentUpdate);
    return () => window.removeEventListener('cookieConsentUpdated', handleConsentUpdate);
  }, []);

  if (!enabled || !adConsent) return null;

  const sizeClasses = {
    horizontal: 'h-24 md:h-32 w-full',
    rectangle: 'h-64 w-full',
    vertical: 'h-[600px] w-full',
  };

  return (
    <div className={`my-8 ${className}`}>
      <div className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest text-center mb-1">
        Advertisement
      </div>
      {publisherId ? (
        <ins
          className="adsbygoogle block"
          data-ad-client={publisherId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      ) : (
        <div className={`bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 rounded-lg flex items-center justify-center text-slate-400 dark:text-slate-600 ${sizeClasses[format]}`}>
          <span className="text-sm">Google AdSense Placeholder ({format})</span>
        </div>
      )}
    </div>
  );
}