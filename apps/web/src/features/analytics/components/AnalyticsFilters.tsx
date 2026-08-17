"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface AnalyticsFiltersProps {
  onFilterChange?: (filters: { range: string; scope: string }) => void;
}

export function AnalyticsFilters({ onFilterChange }: AnalyticsFiltersProps = {}) {
  const handleExport = () => {
    // Mock export trigger
    alert("Exporting report as PDF...");
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 bg-card p-4 rounded-xl border border-border shadow-sm">
      <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">Date Range:</span>
          <Select defaultValue="30d">
            <SelectTrigger className="w-full sm:w-[160px] h-9">
              <SelectValue placeholder="Select range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 Days</SelectItem>
              <SelectItem value="30d">Last 30 Days</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="ytd">Year-to-Date</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">Scope:</span>
          <Select defaultValue="all">
            <SelectTrigger className="w-full sm:w-[180px] h-9">
              <SelectValue placeholder="Select scope" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Data</SelectItem>
              <SelectItem value="engineering">Engineering Velocity</SelectItem>
              <SelectItem value="sales">Sales & Revenue</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button onClick={handleExport} variant="outline" className="w-full sm:w-auto h-9">
        <Download className="mr-2 h-4 w-4" />
        Export Report
      </Button>
    </div>
  );
}
