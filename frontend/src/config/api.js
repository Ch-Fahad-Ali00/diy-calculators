const isLocalhost =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1');

export const API_BASE_URL = isLocalhost
  ? 'http://localhost:5000'
  : 'https://diy-calculators-production.up.railway.app';

export const API_URL = `${API_BASE_URL}/api`;

export const CLIENT_URL = isLocalhost
  ? 'http://localhost:5173'
  : 'https://diy-calculators.vercel.app';