import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Tenant } from '@nexusops/types';

// Let's create an extended Tenant interface to include role
export interface TenantWithRole extends Tenant {
  role: 'OWNER' | 'ADMIN' | 'MANAGER' | 'MEMBER' | 'VIEWER';
}

interface TenantState {
  activeOrgId: string | null;
  currentOrg: TenantWithRole | null;
  userOrgs: TenantWithRole[];
  userTeams: any[]; // Using any for now as Team schema is not fully defined
}

const getInitialState = (): TenantState => {
  if (typeof window === 'undefined') {
    return { activeOrgId: null, currentOrg: null, userOrgs: [], userTeams: [] };
  }
  
  return {
    activeOrgId: localStorage.getItem('nexus_active_tenant_id'),
    currentOrg: null,
    userOrgs: [],
    userTeams: [],
  };
};

const initialState: TenantState = getInitialState();

export const tenantSlice = createSlice({
  name: 'tenant',
  initialState,
  reducers: {
    setActiveOrgId: (state, action: PayloadAction<string>) => {
      state.activeOrgId = action.payload;
      if (state.activeOrgId) {
        state.currentOrg = state.userOrgs.find((org) => org.id === state.activeOrgId) || null;
      } else {
        state.currentOrg = null;
      }
      if (typeof window !== 'undefined') {
        localStorage.setItem('nexus_active_tenant_id', action.payload);
      }
    },
    setUserOrgs: (state, action: PayloadAction<TenantWithRole[]>) => {
      state.userOrgs = action.payload;
      if (state.activeOrgId) {
        state.currentOrg = action.payload.find((org) => org.id === state.activeOrgId) || null;
      }
    },
    setUserTeams: (state, action: PayloadAction<any[]>) => {
      state.userTeams = action.payload;
    },
    clearTenantState: (state) => {
      state.activeOrgId = null;
      state.currentOrg = null;
      state.userOrgs = [];
      state.userTeams = [];
      if (typeof window !== 'undefined') {
        localStorage.removeItem('nexus_active_tenant_id');
      }
    }
  },
});

export const { setActiveOrgId, setUserOrgs, setUserTeams, clearTenantState } = tenantSlice.actions;
export default tenantSlice.reducer;
