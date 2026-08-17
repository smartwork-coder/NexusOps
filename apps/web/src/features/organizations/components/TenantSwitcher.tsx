"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store";
import { setUserOrgs, setActiveOrgId } from "@/store/slices/tenantSlice";
import { useRouter } from "next/navigation";
import { Building2, ArrowRight } from "lucide-react";
import { apiClient } from "@/lib/api";
import type { Tenant } from "@nexusops/types";

export const TenantSwitcher = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { userOrgs, activeOrgId, currentOrg } = useAppSelector((state) => state.tenant);

  useEffect(() => {
    const fetchOrgs = async () => {
      try {
        const response = await apiClient.get("/organizations");
        dispatch(setUserOrgs(response.data));
      } catch (error) {
        console.error("Failed to fetch organizations", error);
      }
    };
    fetchOrgs();
  }, [dispatch]);

  const handleSelect = (org: Tenant) => {
    dispatch(setActiveOrgId(org.id));
    router.push("/dashboard");
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium">Select a Workspace</h3>
      <div className="grid gap-4">
        {userOrgs.map((org: Tenant) => (
          <button
            key={org.id}
            onClick={() => handleSelect(org)}
            className={`flex items-center justify-between p-4 rounded-lg border text-left transition-all hover:border-primary/50 hover:bg-primary/5 ${
              activeOrgId === org.id ? "border-primary bg-primary/5" : "border-border bg-card"
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded bg-primary/10 flex items-center justify-center text-primary">
                <Building2 size={20} />
              </div>
              <div>
                <p className="font-medium">{org.name}</p>
                <p className="text-sm text-foreground/60">{org.id}</p>
              </div>
            </div>
            <ArrowRight size={18} className="text-foreground/40" />
          </button>
        ))}
      </div>
      <button className="w-full py-3 mt-4 border border-dashed border-border rounded-lg text-sm font-medium text-foreground/60 hover:text-foreground hover:border-foreground/40 transition-colors">
        + Create New Organization
      </button>
    </div>
  );
};
