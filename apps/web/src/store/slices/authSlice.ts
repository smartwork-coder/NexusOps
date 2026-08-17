import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { User } from '@nexusops/types';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Initial state hydrated from localStorage if available
const getInitialState = (): AuthState => {
  if (typeof window === 'undefined') {
    return { user: null, token: null, isAuthenticated: false, isLoading: true };
  }
  
  const token = localStorage.getItem('nexus_token');
  const userStr = localStorage.getItem('nexus_user');
  
  return {
    user: userStr ? JSON.parse(userStr) : null,
    token,
    isAuthenticated: !!token,
    isLoading: false,
  };
};

if (typeof window !== 'undefined') {
  const token = localStorage.getItem('nexus_token');
  if (token && !document.cookie.includes('nexus_token=')) {
    document.cookie = `nexus_token=${token}; path=/; max-age=604800; SameSite=Lax`;
  }
}

const initialState: AuthState = getInitialState();

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: User; token: string }>
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      if (typeof window !== 'undefined') {
        localStorage.setItem('nexus_token', action.payload.token);
        localStorage.setItem('nexus_user', JSON.stringify(action.payload.user));
        // Also set it as a cookie for Next.js middleware (proxy.ts)
        document.cookie = `nexus_token=${action.payload.token}; path=/; max-age=604800; SameSite=Lax`;
      }
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      if (typeof window !== 'undefined') {
        localStorage.removeItem('nexus_token');
        localStorage.removeItem('nexus_user');
        localStorage.removeItem('nexus_active_tenant_id');
        // Remove cookie
        document.cookie = 'nexus_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export const { setCredentials, logout, setLoading } = authSlice.actions;
export default authSlice.reducer;
