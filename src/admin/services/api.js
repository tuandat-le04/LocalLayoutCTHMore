const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

const ACCESS_TOKEN_KEY = 'cth_admin_access_token';
const REFRESH_TOKEN_KEY = 'cth_admin_refresh_token';

export function getAccessToken() {
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function setAuthTokens({ accessToken, refreshToken }) {
  if (accessToken) localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  if (refreshToken) localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
}

export function clearAuthTokens() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

async function refreshAccessToken() {
  const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
  if (!refreshToken) return null;

  const res = await fetch(`${API_BASE_URL}/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });

  if (!res.ok) {
    clearAuthTokens();
    return null;
  }

  const json = await res.json();
  const newAccessToken = json?.data?.accessToken;
  if (newAccessToken) {
    setAuthTokens({
      accessToken: newAccessToken,
      refreshToken: json?.data?.refreshToken || refreshToken,
    });
    return newAccessToken;
  }
  return null;
}

export async function apiRequest(endpoint, options = {}) {
  const token = getAccessToken();
  const headers = {
    ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  let res = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (res.status === 401 && !options._retried) {
    const nextToken = await refreshAccessToken();
    if (nextToken) {
      res = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        _retried: true,
        headers: {
          ...headers,
          Authorization: `Bearer ${nextToken}`,
        },
      });
    }
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.message || `API Error (${res.status})`);
  }
  return data;
}

export const adminApi = {
  get: (url) => apiRequest(url, { method: 'GET' }),
  post: (url, body) =>
    apiRequest(url, {
      method: 'POST',
      body: body instanceof FormData ? body : JSON.stringify(body),
    }),
  put: (url, body) =>
    apiRequest(url, {
      method: 'PUT',
      body: body instanceof FormData ? body : JSON.stringify(body),
    }),
  patch: (url, body) =>
    apiRequest(url, {
      method: 'PATCH',
      body: body instanceof FormData ? body : JSON.stringify(body),
    }),
  delete: (url) => apiRequest(url, { method: 'DELETE' }),
};
