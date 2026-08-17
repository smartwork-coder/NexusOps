"use client";

import { useQuery } from "@tanstack/react-query";
import { ArrowDownIcon, ArrowUpIcon, DollarSign, Activity, Target, Zap } from "lucide-react";
import { MetricOverview } from "../types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';

export function MetricCards() {
  const { data: metrics, isLoading } = useQuery<MetricOverview>({
    queryKey: ["analytics", "overview"],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/analytics/overview`);
      if (!res.ok) throw new Error("Failed to fetch overview metrics");
      return res.json();
    },
  });

  if (isLoading || !metrics) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 animate-pulse">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="rounded-xl border border-border bg-card p-6 h-[140px]" />
        ))}
      </div>
    );
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
  };

  const cards = [
    {
      title: "Monthly Recurring Revenue (MRR)",
      value: formatCurrency(metrics.mrr.value),
      delta: `${metrics.mrr.delta}%`,
      trend: metrics.mrr.trend,
      subtitle: "vs last month",
      icon: <DollarSign className="h-4 w-4 text-muted-foreground" />,
    },
    {
      title: "Pipeline Win Rate",
      value: `${metrics.winRate.value}%`,
      delta: `${metrics.winRate.delta}%`,
      trend: metrics.winRate.trend,
      subtitle: "vs target",
      icon: <Target className="h-4 w-4 text-muted-foreground" />,
    },
    {
      title: "Active Sprint Velocity",
      value: `${metrics.velocity.value} pts`,
      delta: null, // Custom format below
      trend: metrics.velocity.trend,
      customSubtitle: `${metrics.velocity.completionRate}% completion rate across ${metrics.velocity.totalTasks} tasks`,
      icon: <Zap className="h-4 w-4 text-muted-foreground" />,
    },
    {
      title: "Team Productivity Index",
      value: `${metrics.productivity.value}/100`,
      delta: `${metrics.productivity.delta}%`,
      trend: metrics.productivity.trend,
      subtitle: "from task cycle times & resolution",
      icon: <Activity className="h-4 w-4 text-muted-foreground" />,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, i) => (
        <div key={i} className="rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:shadow-md">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium">{card.title}</h3>
            {card.icon}
          </div>
          <div className="flex flex-col gap-1">
            <div className="text-2xl font-bold">{card.value}</div>
            
            {card.customSubtitle ? (
              <p className="text-xs text-muted-foreground">{card.customSubtitle}</p>
            ) : (
              <div className="flex items-center text-xs text-muted-foreground">
                <span
                  className={`inline-flex items-center gap-0.5 font-medium px-1.5 py-0.5 rounded-md mr-2 ${
                    card.trend === "up" ? "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50" : "text-rose-600 bg-rose-50 dark:bg-rose-950/50"
                  }`}
                >
                  {card.trend === "up" ? (
                    <ArrowUpIcon className="h-3 w-3" />
                  ) : (
                    <ArrowDownIcon className="h-3 w-3" />
                  )}
                  {card.delta}
                </span>
                {card.subtitle}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
