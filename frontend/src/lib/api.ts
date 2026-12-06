// Same-origin relative URLs:
// - In development, Vite proxies /api/* to VITE_BACKEND_URL (see vite.config.ts)
// - In production, Netlify proxies /api/* to Render (see public/_redirects) so cookies stay first-party
const API_URL = '';

/**
 * Unified function for API calls with first-party HttpOnly cookie support.
 */
export async function apiFetch(endpoint: string, options?: RequestInit): Promise<any> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    credentials: 'include',
    ...options,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    console.error('API Error:', { status: response.status, data: errorData });
    throw new Error(errorData?.message || `Errore API: ${response.status}`);
  }

  return response.json();
}
