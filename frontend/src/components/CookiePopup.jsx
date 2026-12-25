import React, { useState, useEffect } from 'react';
import { Cookie, X, ShieldCheck, Settings2, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const CONSENT_KEY = 'diy_cookie_consent';
const CONSENT_COOKIE = 'diy_cookie_consent';

// Helper to write a real browser cookie
function setCookie(name, value, days = 180) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
}

// Initialize Google Consent Mode v2 BEFORE AdSense loads
export function initGoogleConsentMode() {
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
  });
}

export default function CookiePopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [preferences, setPreferences] = useState({
    essential: true,
    analytics: false,
    advertising: false,
  });

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (!stored) {
      const timer = setTimeout(() => setIsVisible(true), 600);
      return () => clearTimeout(timer);
    }

    try {
      const parsed = JSON.parse(stored);
      setPreferences(parsed);
      applyConsent(parsed, false);
    } catch {
      setIsVisible(true);
    }
  }, []);

  const applyConsent = (prefs, dispatchEvent = true) => {
    // 1. Save to localStorage (persistent across visits)
    localStorage.setItem(CONSENT_KEY, JSON.stringify(prefs));

    // 2. Save to real browser cookie (for AdSense / CMP / backend)
    setCookie(CONSENT_COOKIE, JSON.stringify(prefs));

    // 3. Update Google Consent Mode v2
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    gtag('consent', 'update', {
      ad_storage: prefs.advertising ? 'granted' : 'denied',
      ad_user_data: prefs.advertising ? 'granted' : 'denied',
      ad_personalization: prefs.advertising ? 'granted' : 'denied',
      analytics_storage: prefs.analytics ? 'granted' : 'denied',
    });

    // 4. Notify AdSense component
    if (dispatchEvent) {
      window.dispatchEvent(new CustomEvent('cookieConsentUpdated', { detail: prefs }));
    }
  };

  const handleAcceptAll = () => {
    const all = { essential: true, analytics: true, advertising: true };
    setPreferences(all);
    applyConsent(all);
    setIsVisible(false);
  };

  const handleEssentialOnly = () => {
    const essentialOnly = { essential: true, analytics: false, advertising: false };
    setPreferences(essentialOnly);
    applyConsent(essentialOnly);
    setIsVisible(false);
  };

  const handleSaveCustom = () => {
    applyConsent(preferences);
    setIsVisible(false);
  };

  const handleClose = () => {
    handleEssentialOnly();
  };

  if (!isVisible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-live="polite"
      aria-label="Cookie consent notice"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-lg z-[100] animate-in fade-in slide-in-from-bottom-4 duration-300"
    >
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl p-5 sm:p-6 relative">
        <button
          onClick={handleClose}
          aria-label="Close cookie notice"
          className="absolute top-3 right-3 p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
        >
          <X size={18} />
        </button>

        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 flex items-center justify-center flex-shrink-0">
            <Cookie size={24} />
          </div>

          <div className="pr-6">
            <h3 className="text-base font-bold text-slate-800 dark:text-white mb-1">
              We Value Your Privacy
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              We use cookies to enhance your experience, analyze traffic, and serve personalized ads via Google AdSense. You can customize your choices below. Read our{' '}
              <Link
                to="/privacy-policy"
                onClick={handleClose}
                className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>

        {showCustomize && (
          <div className="mt-5 space-y-3 border-t border-slate-200 dark:border-slate-700 pt-4">
            <div className="flex items-center justify-between text-sm">
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">Essential Cookies</p>
                <p className="text-xs text-slate-500">Required for site functionality & theme preferences</p>
              </div>
              <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded text-xs font-medium">
                Always On
              </span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">Analytics Cookies</p>
                <p className="text-xs text-slate-500">Helps us understand how visitors use the site</p>
              </div>
              <input
                type="checkbox"
                checked={preferences.analytics}
                onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })}
                className="w-4 h-4 accent-blue-600 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">Advertising (AdSense)</p>
                <p className="text-xs text-slate-500">Allows Google AdSense to serve relevant ads</p>
              </div>
              <input
                type="checkbox"
                checked={preferences.advertising}
                onChange={(e) => setPreferences({ ...preferences, advertising: e.target.checked })}
                className="w-4 h-4 accent-blue-600 cursor-pointer"
              />
            </div>
          </div>
        )}

        <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
          <button
            onClick={handleAcceptAll}
            className="flex-1 inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
          >
            <ShieldCheck size={16} /> Accept All
          </button>
          <button
            onClick={handleEssentialOnly}
            className="flex-1 inline-flex items-center justify-center bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
          >
            Essential Only
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <button
            onClick={() => setShowCustomize(!showCustomize)}
            className="inline-flex items-center gap-1.5 text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline"
          >
            <Settings2 size={14} /> {showCustomize ? 'Hide Preferences' : 'Customize Preferences'}
          </button>
          {showCustomize && (
            <button
              onClick={handleSaveCustom}
              className="inline-flex items-center gap-1.5 text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-3 py-1.5 rounded-lg transition-colors"
            >
              <Check size={14} /> Save Preferences
            </button>
          )}
        </div>
      </div>
    </div>
  );
}