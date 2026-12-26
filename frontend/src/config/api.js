const isLocalhost =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1');

const PROD_API_URL = 'https://diy-calculators-production.up.railway.app';
const DEV_API_URL = 'http://localhost:5000';

export const API_BASE_URL =
  import.meta.env.VITE_API_URL && !(!isLocalhost && import.meta.env.VITE_API_URL.includes('localhost'))
    ? import.meta.env.VITE_API_URL
    : (isLocalhost ? DEV_API_URL : PROD_API_URL);

export const API_URL = `${API_BASE_URL}/api`;

export const CLIENT_URL =
  import.meta.env.VITE_CLIENT_URL && !(!isLocalhost && import.meta.env.VITE_CLIENT_URL.includes('localhost'))
    ? import.meta.env.VITE_CLIENT_URL
    : (isLocalhost ? 'http://localhost:5173' : 'https://diy-calculators.vercel.app');