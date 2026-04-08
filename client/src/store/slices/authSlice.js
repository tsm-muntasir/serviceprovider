import { createSlice } from '@reduxjs/toolkit';
import {
  loadAuthFromStorage,
  saveAuthToStorage,
  clearAuthFromStorage,
} from '@/lib/utils';

// ─── Initial state from localStorage ─────────────────────────────────────────
// This runs once when the Redux store is created (browser only).
const stored = loadAuthFromStorage();

const initialState = {
  user:         stored.user,
  accessToken:  stored.accessToken,
  refreshToken: stored.refreshToken,
  isLoading:    false,
  error:        null,
};

// ─── Slice ────────────────────────────────────────────────────────────────────
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    /** Loading started */
    setLoading(state) {
      state.isLoading = true;
      state.error     = null;
    },

    /** Set a field-level or global error */
    setError(state, { payload }) {
      state.error     = payload;
      state.isLoading = false;
    },

    /**
     * Called after successful register or login.
     * Stores tokens + user in state AND localStorage.
     * @param {{ user: Object, accessToken: string, refreshToken: string }} payload
     */
    setCredentials(state, { payload }) {
      const { user, accessToken, refreshToken } = payload;
      state.user         = user;
      state.accessToken  = accessToken;
      state.refreshToken = refreshToken;
      state.isLoading    = false;
      state.error        = null;
      saveAuthToStorage(accessToken, refreshToken, user);
    },

    /**
     * Called after a silent token refresh (interceptor).
     * Only updates the tokens, not the user object.
     * @param {{ accessToken: string, refreshToken: string }} payload
     */
    updateTokens(state, { payload }) {
      const { accessToken, refreshToken } = payload;
      state.accessToken  = accessToken;
      state.refreshToken = refreshToken;
      // Re-save with the existing user
      if (state.user) {
        saveAuthToStorage(accessToken, refreshToken, state.user);
      }
    },

    /**
     * Update user fields (e.g. after editing profile).
     * @param {Partial<import('@/types/index').User>} payload
     */
    updateUser(state, { payload }) {
      state.user = { ...state.user, ...payload };
      if (state.user && state.accessToken && state.refreshToken) {
        saveAuthToStorage(state.accessToken, state.refreshToken, state.user);
      }
    },

    /** Clear everything — called on logout or token refresh failure */
    logout(state) {
      state.user         = null;
      state.accessToken  = null;
      state.refreshToken = null;
      state.isLoading    = false;
      state.error        = null;
      clearAuthFromStorage();
    },
  },
});

export const {
  setLoading,
  setError,
  setCredentials,
  updateTokens,
  updateUser,
  logout,
} = authSlice.actions;

// ─── Selectors ────────────────────────────────────────────────────────────────
/** @param {Object} state */
export const selectUser         = (state) => state.auth.user;
export const selectAccessToken  = (state) => state.auth.accessToken;
export const selectRefreshToken = (state) => state.auth.refreshToken;
export const selectIsAuth       = (state) => !!state.auth.user && !!state.auth.accessToken;
export const selectRole         = (state) => state.auth.user?.role ?? null;
export const selectAuthLoading  = (state) => state.auth.isLoading;
export const selectAuthError    = (state) => state.auth.error;

export default authSlice.reducer;
