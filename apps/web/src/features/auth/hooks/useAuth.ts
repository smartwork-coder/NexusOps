"use client";

import { useRouter } from "next/navigation";
import { useAppDispatch } from "../../../store";
import { logout } from "../../../store/slices/authSlice";
import { clearTenantState } from "../../../store/slices/tenantSlice";
import { useQueryClient } from "@tanstack/react-query";

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const queryClient = useQueryClient();

  const signOut = () => {
    // 1. Clear cookies/localStorage
    if (typeof window !== "undefined") {
      localStorage.removeItem("nexus_token");
      localStorage.removeItem("nexus_user");
      localStorage.removeItem("nexus_active_tenant_id");
      document.cookie = "nexus_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    }

    // 2. Reset Redux state for both Auth and Tenant
    dispatch(logout());
    dispatch(clearTenantState());

    // 3. Clear TanStack Query cache to prevent data bleed
    queryClient.clear();

    // 4. Redirect strictly using replace to prevent back-navigation
    router.replace("/login");
  };

  return { signOut };
};
