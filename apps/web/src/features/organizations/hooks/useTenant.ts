import { useAppDispatch, useAppSelector } from "@/store";
import { setActiveOrgId } from "@/store/slices/tenantSlice";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useCallback } from "react";

export const useTenant = () => {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  const router = useRouter();
  
  const { currentOrg, userOrgs, userTeams, activeOrgId } = useAppSelector(
    (state) => state.tenant
  );

  const switchOrganization = useCallback(
    (orgId: string) => {
      // 1. Find the target organization to get its slug
      const targetOrg = userOrgs.find((org: any) => (org.id || org._id) === orgId);
      if (!targetOrg) {
        console.warn(`[Tenant Switcher] Organization ID ${orgId} not found.`);
        return;
      }

      // 2. Clear TanStack Query Cache (Cross-Tenant Isolation)
      queryClient.clear();

      // 3. Persist tenant session locally for API client / interceptors
      if (typeof window !== 'undefined') {
        localStorage.setItem('x-tenant-id', orgId);
        localStorage.setItem('x-tenant-slug', targetOrg.slug || 'default');
      }

      // 4. Update Global Redux Tenant State
      dispatch(setActiveOrgId(orgId));

      // 5. Hard route to the target workspace dashboard
      router.push(`/workspace/${targetOrg.slug || 'default'}/dashboard`);
    },
    [dispatch, queryClient, router, userOrgs]
  );

  return {
    activeOrgId,
    currentOrg,
    userOrgs,
    userTeams,
    switchOrganization,
  };
};
