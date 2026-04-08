import axios from 'axios';
import { STORAGE_KEYS } from '@/types/index';

// ─── Create the axios instance ────────────────────────────────────────────────
const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// ─── Request interceptor ─────────────────────────────────────────────────────
// Reads accessToken from localStorage and attaches it as Bearer header.
// Runs on every request automatically.
axiosInstance.interceptors.request.use(
  (config) => {
    // localStorage is only available in the browser
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── Response interceptor ────────────────────────────────────────────────────
// On 401: silently try to get a new access token using the refresh token.
// On success: store new tokens and retry the original request.
// On failure: clear all stored tokens and redirect to /login.

let isRefreshing   = false;
let pendingQueue   = []; // requests waiting while refresh is in flight

/**
 * Resolve or reject all queued requests after a refresh attempt.
 * @param {Error|null} error
 * @param {string|null} newToken
 */
const flushQueue = (error, newToken = null) => {
  pendingQueue.forEach(({ resolve, reject }) => {
    if (error) reject(error);
    else       resolve(newToken);
  });
  pendingQueue = [];
};

axiosInstance.interceptors.response.use(
  // ── Success — pass through ────────────────────────────────────────────────
  (response) => response,

  // ── Error handler ─────────────────────────────────────────────────────────
  async (error) => {
    const originalRequest = error.config;

    const is401        = error.response?.status === 401;
    const alreadyRetry = originalRequest._retry === true;
    const isRefreshUrl = originalRequest.url?.includes('/auth/refresh-token');

    // Only intercept 401s that haven't been retried and aren't the refresh call itself
    if (!is401 || alreadyRetry || isRefreshUrl) {
      return Promise.reject(error);
    }

    // ── Another request already refreshing — queue this one ───────────────
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        pendingQueue.push({ resolve, reject });
      })
        .then((newToken) => {
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return axiosInstance(originalRequest);
        })
        .catch((err) => Promise.reject(err));
    }

    // ── Start a refresh ────────────────────────────────────────────────────
    originalRequest._retry = true;
    isRefreshing = true;

    const refreshToken =
      typeof window !== 'undefined'
        ? localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN)
        : null;

    if (!refreshToken) {
      // No refresh token stored — force login
      clearAuthAndRedirect();
      isRefreshing = false;
      return Promise.reject(error);
    }

    try {
      // Use plain axios (not the instance) to avoid interceptor loop
      const { data } = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/auth/refresh-token`,
        { refreshToken }
      );

      const { accessToken: newAccess, refreshToken: newRefresh } = data;

      // Persist new tokens
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN,  newAccess);
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, newRefresh);

      // Update default header for future requests
      axiosInstance.defaults.headers.common.Authorization = `Bearer ${newAccess}`;

      // Unblock queued requests
      flushQueue(null, newAccess);

      // Retry the original request with the new token
      originalRequest.headers.Authorization = `Bearer ${newAccess}`;
      return axiosInstance(originalRequest);
    } catch (refreshError) {
      flushQueue(refreshError, null);
      clearAuthAndRedirect();
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);

/**
 * Wipe all auth data from localStorage and redirect to /login.
 * Called when refresh fails or no refresh token is present.
 */
function clearAuthAndRedirect() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
  localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
  localStorage.removeItem(STORAGE_KEYS.USER);
  window.location.href = '/login';
}

export default axiosInstance;

// ─── Typed API helpers ────────────────────────────────────────────────────────
// Import axiosInstance in any file and use these instead of raw axios calls.

export const authAPI = {
  /** @param {{ name:string, email:string, password:string, phone?:string, role?:string }} data */
  register:     (data)  => axiosInstance.post('/auth/register', data),
  /** @param {{ email:string, password:string }} data */
  login:        (data)  => axiosInstance.post('/auth/login', data),
  /** @param {string} token */
  refreshToken: (token) => axiosInstance.post('/auth/refresh-token', { refreshToken: token }),
  getMe:        ()      => axiosInstance.get('/auth/me'),
  logout:       ()      => axiosInstance.post('/auth/logout'),
};

export const categoryAPI = {
  getAll:   ()              => axiosInstance.get('/categories'),
  getOne:   (id)            => axiosInstance.get(`/categories/${id}`),
  create:   (data)          => axiosInstance.post('/categories', data),
  update:   (id, data)      => axiosInstance.put(`/categories/${id}`, data),
  remove:   (id)            => axiosInstance.delete(`/categories/${id}`),
};

export const providerAPI = {
  register:     (data)           => axiosInstance.post('/providers/register', data),
  getAll:       (params)         => axiosInstance.get('/providers', { params }),
  getMyProfile: ()               => axiosInstance.get('/providers/me'),
  getOne:       (id)             => axiosInstance.get(`/providers/${id}`),
  updateMe:     (data)           => axiosInstance.put('/providers/me', data),
  getPending:   ()               => axiosInstance.get('/providers/pending'),
  approve:      (id, isApproved) => axiosInstance.patch(`/providers/${id}/approve`, { isApproved }),
};
