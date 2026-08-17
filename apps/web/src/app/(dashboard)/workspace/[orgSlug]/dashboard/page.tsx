"use client";

import { useAppSelector } from "@/store";
import { MetricCards } from "@/features/analytics/components/MetricCards";
import { RevenueChart } from "@/features/analytics/components/RevenueChart";
import { SprintBurnDownChart } from "@/features/analytics/components/SprintBurnDownChart";

export default function DashboardPage() {
  const { user } = useAppSelector((state) => state.auth);
  const { activeOrgId, currentOrg } = useAppSelector((state) => state.tenant);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Good morning, {user?.name?.split(" ")[0] || "User"}!</h2>
        <p className="text-foreground/60 mt-1">Here's what's happening in {currentOrg?.name || "your workspace"} today.</p>
      </div>
      
      <MetricCards />
      
      <div className="grid gap-6 md:grid-cols-2">
        <RevenueChart />
        <SprintBurnDownChart />
      </div>
    </div>
  );
}
