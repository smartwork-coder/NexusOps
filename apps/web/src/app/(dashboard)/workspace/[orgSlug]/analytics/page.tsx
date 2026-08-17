import { AnalyticsFilters } from "@/features/analytics/components/AnalyticsFilters";
import { MetricCards } from "@/features/analytics/components/MetricCards";
import { RevenueChart } from "@/features/analytics/components/RevenueChart";
import { ConversionFunnelChart } from "@/features/analytics/components/ConversionFunnelChart";
import { SprintBurnDownChart } from "@/features/analytics/components/SprintBurnDownChart";
import { TaskDistributionChart } from "@/features/analytics/components/TaskDistributionChart";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Executive Analytics</h2>
        <p className="text-foreground/60 mt-1">High-level performance metrics and trends.</p>
      </div>

      <AnalyticsFilters />
      
      <MetricCards />
      
      <div className="grid gap-6 md:grid-cols-2">
        <RevenueChart />
        <ConversionFunnelChart />
        <SprintBurnDownChart />
        <TaskDistributionChart />
      </div>
    </div>
  );
}
