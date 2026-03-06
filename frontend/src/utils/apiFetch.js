import { toast } from 'react-toastify';

const API = import.meta.env.VITE_API_BASE_URL;

/**
 * A wrapper around fetch that:
 *  - Automatically prepends the API base URL
 *  - Injects the Authorization header from sessionStorage
 *  - Catches 401 responses and triggers auto-logout
 *
 * Usage:  const res = await apiFetch('/api/updates/admin');
 *         const res = await apiFetch('/api/updates', { method: 'POST', body: fd });
 */
export default async function apiFetch(path, options = {}) {
  const token = sessionStorage.getItem('adminToken');

  // Merge auth header (don't overwrite Content-Type for FormData)
  const headers = { ...options.headers };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API}${path}`, { ...options, headers });

  if (res.status === 401) {
    sessionStorage.removeItem('adminToken');
    toast.error('Your session has expired or your account was removed.');
    // Small delay so the toast is visible before redirect
    setTimeout(() => {
      window.location.href = '/';
    }, 1500);
    throw new Error('Unauthorized');
  }

  return res;
}
