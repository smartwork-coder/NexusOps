"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api";
import { useAppSelector } from "@/store";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend,
  ComposedChart
} from "recharts";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function DashboardCharts() {
  const { activeOrgId, currentOrg } = useAppSelector((state) => state.tenant);
  const { theme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const { data: metrics } = useQuery({
    queryKey: ["analytics-metrics", currentOrg?.id],
    queryFn: async () => {
      const res = await apiClient.get("/analytics/metrics");
      return res.data;
    },
    enabled: !!activeOrgId,
  });

  const { data: charts } = useQuery({
    queryKey: ["analytics-charts", currentOrg?.id],
    queryFn: async () => {
      const res = await apiClient.get("/analytics/charts");
      return res.data;
    },
    enabled: !!activeOrgId,
  });

  const isDark = mounted && (theme === "dark" || (theme === "system" && systemTheme === "dark"));
  const gridColor = isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)";
  const textColor = isDark ? "rgba(255,255,255,0.7)" : "rgba(0,0,0,0.7)";
  const tooltipStyle = {
    backgroundColor: isDark ? "#09090b" : "#ffffff", // zinc-950 or white
    borderColor: isDark ? "#27272a" : "#e4e4e7", // border color
    color: isDark ? "#fafafa" : "#09090b",
  };

  return (
    <div className="space-y-6">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "MRR", value: metrics?.mrr, format: "currency" },
          { label: "ARR", value: metrics?.arr, format: "currency" },
          { label: "Active Projects", value: metrics?.activeProjects, format: "number" },
          { label: "Win Rate", value: metrics?.winRate ? `${metrics.winRate}%` : "-", format: "text" },
        ].map((kpi, i) => (
          <div key={i} className="p-4 rounded-xl border border-border bg-card shadow-sm flex flex-col justify-between hover:border-primary/50 transition-colors">
            <span className="text-sm font-medium text-muted-foreground">{kpi.label}</span>
            <span className="text-2xl font-bold text-foreground mt-2">
              {kpi.format === "currency" 
                ? kpi.value ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(kpi.value) : "$0"
                : kpi.value || "-"}
            </span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sprint Velocity Chart */}
        <div className="p-4 rounded-xl border border-border bg-card shadow-sm h-[350px] flex flex-col">
          <h3 className="font-semibold mb-4 text-foreground">Sprint Velocity & Burn-down</h3>
          <div className="flex-1 w-full h-full min-h-0">
            {charts?.velocity && mounted && (
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={charts.velocity} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                  <XAxis dataKey="name" stroke={textColor} fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke={textColor} fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{fill: isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"}} />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="expected" name="Expected Points" fill={isDark ? "#3f3f46" : "#e4e4e7"} radius={[4, 4, 0, 0]} />
                  <Area type="monotone" dataKey="actual" name="Actual Points" fill="url(#colorVelocity)" stroke="#4f46e5" strokeWidth={2} />
                  <defs>
                    <linearGradient id="colorVelocity" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                </ComposedChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Funnel Chart */}
        <div className="p-4 rounded-xl border border-border bg-card shadow-sm h-[350px] flex flex-col">
          <h3 className="font-semibold mb-4 text-foreground">Deal Conversion Funnel</h3>
          <div className="flex-1 w-full h-full min-h-0">
            {charts?.funnel && mounted && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={charts.funnel} layout="vertical" margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} horizontal={true} vertical={false} />
                  <XAxis type="number" hide />
                  <YAxis dataKey="stage" type="category" stroke={textColor} fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{fill: isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"}} />
                  <Bar dataKey="value" name="Deals" fill="#4f46e5" radius={[0, 4, 4, 0]} barSize={32} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
