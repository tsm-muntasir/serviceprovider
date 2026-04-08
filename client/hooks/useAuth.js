'use client';

import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import {
  selectUser,
  selectIsAuth,
  selectRole,
  selectAuthLoading,
  selectAuthError,
  setCredentials,
  setLoading,
  setError,
  logout as logoutAction,
} from '@/store/slices/authSlice';
import { authAPI } from '@/lib/axios';
import { getErrorMessage, ROLE_DASHBOARD } from '@/lib/utils';
import { ROLE_DASHBOARD as ROLE_DASH } from '@/types/index';

/**
 * useAuth — single hook for all authentication needs.
 *
 * Usage:
 *   const { user, isAuth, role, login, register, logout } = useAuth();
 */
export function useAuth() {
  const dispatch = useDispatch();
  const router   = useRouter();

  const user      = useSelector(selectUser);
  const isAuth    = useSelector(selectIsAuth);
  const role      = useSelector(selectRole);
  const isLoading = useSelector(selectAuthLoading);
  const error     = useSelector(selectAuthError);

  // ── register ───────────────────────────────────────────────────────────────
  /**
   * @param {{ name: string, email: string, password: string, phone?: string, role?: string }} formData
   */
  const register = async (formData) => {
    dispatch(setLoading());
    try {
      const { data } = await authAPI.register(formData);
      dispatch(setCredentials({
        user:         data.user,
        accessToken:  data.accessToken,
        refreshToken: data.refreshToken,
      }));
      toast.success('Account created successfully!');
      // Redirect to role-specific dashboard
      router.push(ROLE_DASH[data.user.role] || '/');
    } catch (err) {
      const msg = getErrorMessage(err);
      dispatch(setError(msg));
      toast.error(msg);
    }
  };

  // ── login ──────────────────────────────────────────────────────────────────
  /**
   * @param {{ email: string, password: string }} formData
   */
  const login = async (formData) => {
    dispatch(setLoading());
    try {
      const { data } = await authAPI.login(formData);
      dispatch(setCredentials({
        user:         data.user,
        accessToken:  data.accessToken,
        refreshToken: data.refreshToken,
      }));
      toast.success(`Welcome back, ${data.user.name}!`);
      router.push(ROLE_DASH[data.user.role] || '/');
    } catch (err) {
      const msg = getErrorMessage(err);
      dispatch(setError(msg));
      toast.error(msg);
    }
  };

  // ── logout ─────────────────────────────────────────────────────────────────
  const logout = async () => {
    try {
      await authAPI.logout();
    } catch {
      // Even if server call fails, clear client state
    } finally {
      dispatch(logoutAction());
      toast.success('Logged out');
      router.push('/login');
    }
  };

  // ── helpers ────────────────────────────────────────────────────────────────
  const isCustomer = role === 'customer';
  const isProvider = role === 'provider';
  const isAdmin    = role === 'admin';

  return {
    // State
    user,
    isAuth,
    role,
    isLoading,
    error,
    // Role booleans
    isCustomer,
    isProvider,
    isAdmin,
    // Actions
    login,
    register,
    logout,
  };
}

export default useAuth;
