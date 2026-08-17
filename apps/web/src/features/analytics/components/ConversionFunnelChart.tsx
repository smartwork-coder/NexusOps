"use client";

import { useQuery } from "@tanstack/react-query";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell
} from "recharts";
import { FunnelData } from "../types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';

export function ConversionFunnelChart() {
  const { data, isLoading } = useQuery<FunnelData[]>({
    queryKey: ["analytics", "funnel"],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/analytics/funnel`);
      if (!res.ok) throw new Error("Failed to fetch funnel data");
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
          <p className="font-semibold mb-1">{data.stage}</p>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm bg-primary" />
            <span className="text-muted-foreground">Conversion: </span>
            <span className="font-medium">{data.label}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm flex flex-col">
      <div className="mb-4">
        <h3 className="text-lg font-semibold tracking-tight">Sales Pipeline Funnel</h3>
        <p className="text-sm text-muted-foreground">Conversion drop-off across CRM stages</p>
      </div>
      <div className="h-[320px] w-full mt-auto">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 10, right: 30, left: 40, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="hsl(var(--border))" />
            <XAxis 
              type="number" 
              hide 
              domain={[0, 100]} 
            />
            <YAxis 
              dataKey="stage" 
              type="category" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 12, fill: "hsl(var(--foreground))", fontWeight: 500 }}
              width={100}
            />
            <Tooltip cursor={{ fill: 'hsl(var(--muted))', opacity: 0.4 }} content={<CustomTooltip />} />
            <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={32}>
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={`hsl(var(--primary))`} 
                  fillOpacity={1 - (index * 0.15)} // Fade out as funnel progresses
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
