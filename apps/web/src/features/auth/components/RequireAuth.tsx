"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAppSelector } from "../../../store";

interface RequireAuthProps {
  children: React.ReactNode;
}

export const RequireAuth = ({ children }: RequireAuthProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (!isAuthenticated || !user) {
      // Use replace to prevent back-navigation into protected routes
      const redirectUrl = encodeURIComponent(pathname);
      router.replace(`/login?redirect=${redirectUrl}`);
    }
  }, [isAuthenticated, user, router, pathname]);

  if (!isAuthenticated || !user) {
    return null; // Return nothing while redirecting
  }

  return <>{children}</>;
};

export const RequireTenant = ({ children }: RequireAuthProps) => {
  const router = useRouter();
  const { activeOrgId } = useAppSelector((state) => state.tenant);
  const pathname = usePathname();

  useEffect(() => {
    if (!activeOrgId && pathname !== "/select-organization" && pathname !== "/onboarding/organization") {
      router.replace("/select-organization");
    }
  }, [activeOrgId, router, pathname]);

  if (!activeOrgId && pathname !== "/select-organization" && pathname !== "/onboarding/organization") {
    return null;
  }

  return <>{children}</>;
};
