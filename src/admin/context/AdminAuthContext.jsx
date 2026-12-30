import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  adminApi,
  clearAuthTokens,
  getAccessToken,
  setAuthTokens,
} from '../services/api.js';

const AdminAuthContext = createContext(null);

const STORAGE_USER_KEY = 'cth_admin_user';

function normalizeUser(raw) {
  if (!raw) return null;
  return {
    ...raw,
    name: raw.fullName || raw.name || raw.email,
  };
}

export function AdminAuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const token = getAccessToken();
      if (!token) return null;
      const saved = localStorage.getItem(STORAGE_USER_KEY);
      return saved ? normalizeUser(JSON.parse(saved)) : null;
    } catch {
      return null;
    }
  });
  const [checkingAuth, setCheckingAuth] = useState(() => Boolean(getAccessToken()));

  useEffect(() => {
    const token = getAccessToken();
    if (!token) {
      setCheckingAuth(false);
      return;
    }

    let cancelled = false;
    adminApi
      .get('/auth/me')
      .then((res) => {
        if (cancelled) return;
        const normalized = normalizeUser(res?.data);
        if (normalized) {
          localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(normalized));
          setUser(normalized);
        }
      })
      .catch(() => {
        if (cancelled) return;
        clearAuthTokens();
        localStorage.removeItem(STORAGE_USER_KEY);
        setUser(null);
      })
      .finally(() => {
        if (!cancelled) setCheckingAuth(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const login = async ({ email, password }) => {
    if (!email || !password) {
      throw new Error('Vui lòng nhập đầy đủ email và mật khẩu.');
    }

    const res = await adminApi.post('/auth/login', { email, password });
    const { user: rawUser, accessToken, refreshToken } = res?.data || {};
    if (!accessToken || !rawUser) {
      throw new Error('Phản hồi đăng nhập từ máy chủ không hợp lệ.');
    }

    setAuthTokens({ accessToken, refreshToken });
    const normalized = normalizeUser(rawUser);
    localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(normalized));
    setUser(normalized);
    return normalized;
  };

  const logout = async () => {
    try {
      if (getAccessToken()) {
        await adminApi.post('/auth/logout', {});
      }
    } catch {
      // Ignore network/token errors during logout
    } finally {
      clearAuthTokens();
      localStorage.removeItem(STORAGE_USER_KEY);
      setUser(null);
    }
  };

  const updateProfile = async (payload) => {
    const res = await adminApi.put('/auth/profile', {
      fullName: payload.name ?? payload.fullName,
      phone: payload.phone,
      avatarUrl: payload.avatarUrl,
    });
    const normalized = normalizeUser(res?.data || { ...user, ...payload });
    localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(normalized));
    setUser(normalized);
    return normalized;
  };

  const changePassword = async ({ currentPassword, newPassword }) => {
    if (!currentPassword || !newPassword || newPassword.length < 6) {
      throw new Error('Mật khẩu mới phải có ít nhất 6 ký tự.');
    }
    await adminApi.put('/auth/change-password', {
      currentPassword,
      newPassword,
    });
    return true;
  };

  return (
    <AdminAuthContext.Provider
      value={{
        user,
        checkingAuth,
        isAuthenticated: Boolean(user),
        login,
        logout,
        updateProfile,
        changePassword,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error('useAdminAuth must be used within AdminAuthProvider');
  }
  return ctx;
}
