"use client";

import { useQuery } from "@tanstack/react-query";
import {
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  Cell,
  Legend
} from "recharts";
import { TaskDistributionData } from "../types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

export function TaskDistributionChart() {
  const { data, isLoading } = useQuery<TaskDistributionData[]>({
    queryKey: ["analytics", "task-distribution"],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/analytics/task-distribution`);
      if (!res.ok) throw new Error("Failed to fetch task distribution data");
      return res.json();
    },
  });

  if (isLoading || !data) {
    return <div className="h-[320px] flex items-center justify-center animate-pulse bg-muted/20 rounded-lg">Loading chart...</div>;
  }

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="rounded-lg border border-border bg-popover p-3 shadow-md text-sm text-popover-foreground">
          <div className="flex items-center gap-2">
            <div 
              className="w-3 h-3 rounded-sm" 
              style={{ backgroundColor: data.fill }}
            />
            <span className="font-semibold">{data.name}:</span>
            <span className="font-medium">{data.value}%</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm flex flex-col">
      <div className="mb-4">
        <h3 className="text-lg font-semibold tracking-tight">Team Task Distribution</h3>
        <p className="text-sm text-muted-foreground">Workload distribution across departments</p>
      </div>
      <div className="h-[320px] w-full mt-auto">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart margin={{ top: 10, right: 10, left: 10, bottom: 10 }}>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={80}
              outerRadius={120}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              verticalAlign="bottom" 
              height={36} 
              iconType="circle" 
              wrapperStyle={{ fontSize: '12px' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
