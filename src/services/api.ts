const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

// Helper to get cookies
function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  if (match) return match[2];
  return null;
}

export const api = {
  get: async (endpoint: string, options: RequestInit = {}) => {
    return fetch(`${API_URL}${endpoint}`, {
      ...options,
      method: 'GET',
      credentials: 'include',
    });
  },
  post: async (endpoint: string, body?: any, options: RequestInit = {}) => {
    const xsrfToken = getCookie('XSRF-TOKEN');
    const headers = new Headers(options.headers);
    if (xsrfToken) {
      headers.set('X-XSRF-TOKEN', xsrfToken);
    }
    if (body) {
      headers.set('Content-Type', 'application/json');
    }
    return fetch(`${API_URL}${endpoint}`, {
      ...options,
      method: 'POST',
      headers,
      credentials: 'include',
      body: body ? JSON.stringify(body) : undefined,
    });
  },
  // Add put/delete etc. similarly if needed later
};
