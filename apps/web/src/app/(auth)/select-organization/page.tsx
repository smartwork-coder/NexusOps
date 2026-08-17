"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store";
import { setUserOrgs } from "@/store/slices/tenantSlice";
import { apiClient } from "@/lib/api";
import { Building2, ArrowRight, Plus } from "lucide-react";
import { useTenant } from "@/features/organizations/hooks/useTenant";
import Link from "next/link";

export default function SelectOrganization() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { userOrgs, switchOrganization } = useTenant();

  useEffect(() => {
    const fetchOrgs = async () => {
      try {
        const response = await apiClient.get("/auth/me");
        if (response.data.organizations) {
          dispatch(setUserOrgs(response.data.organizations));
        }
      } catch (error) {
        console.error("Failed to fetch organizations", error);
      }
    };
    fetchOrgs();
  }, [dispatch]);

  const handleSelect = (orgId: string) => {
    switchOrganization(orgId);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full w-full max-w-lg mx-auto relative z-10 px-4">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Select Workspace</h1>
        <p className="text-zinc-400">Choose an organization to continue to NexusOps.</p>
      </div>

      <div className="w-full bg-black/60 backdrop-blur-xl border border-zinc-800 rounded-3xl p-8 shadow-2xl space-y-4">
        {userOrgs.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-zinc-400 mb-4">You don't belong to any organizations yet.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {userOrgs.map((org: any) => (
              <button
                key={org.id || org._id}
                onClick={() => handleSelect(org.id || org._id)}
                className="group flex items-center justify-between p-5 rounded-2xl border border-zinc-800 bg-zinc-900/50 text-left transition-all hover:border-amber-500/50 hover:bg-amber-500/5"
              >
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-zinc-800 flex items-center justify-center text-zinc-400 group-hover:text-amber-500 group-hover:bg-amber-500/10 transition-colors">
                    <Building2 size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-white text-lg">{org.name}</p>
                    <p className="text-sm text-zinc-500">{org.role}</p>
                  </div>
                </div>
                <div className="h-8 w-8 rounded-full bg-zinc-800 flex items-center justify-center group-hover:bg-amber-500 transition-colors">
                  <ArrowRight size={16} className="text-zinc-400 group-hover:text-black transition-colors" />
                </div>
              </button>
            ))}
          </div>
        )}

        <div className="pt-4 mt-4 border-t border-zinc-800">
          <Link
            href="/onboarding/organization"
            className="flex items-center justify-center gap-2 w-full py-4 rounded-xl border border-dashed border-zinc-700 text-zinc-400 hover:text-white hover:border-zinc-500 transition-colors font-medium"
          >
            <Plus size={20} />
            Create New Workspace
          </Link>
        </div>
      </div>
    </div>
  );
}
