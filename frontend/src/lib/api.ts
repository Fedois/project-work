/**
 * Unified function for API calls with first-party HttpOnly cookie support.
 * See the _redirects file for Netlify redirect configuration.
 */
export async function apiFetch(endpoint: string, options?: RequestInit): Promise<any> {
  const response = await fetch(`${endpoint}`, {
    credentials: 'include',
    cache: 'no-store',
    ...options,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    console.error('API Error:', { status: response.status, data: errorData });
    throw new Error(errorData?.message || `Errore API: ${response.status}`);
  }

  return response.json();
}
