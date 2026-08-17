"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Play, Pause, Plus, Settings2, Activity } from "lucide-react";
import { useState } from "react";
import { RuleBuilderModal } from "./RuleBuilderModal";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';

export function AutomationList() {
  const queryClient = useQueryClient();
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);

  const { data: automations, isLoading } = useQuery({
    queryKey: ["automations"],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/automations`);
      if (!res.ok) throw new Error("Failed to fetch automations");
      return res.json();
    },
  });

  const toggleAutomationMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`${API_URL}/automations/${id}/toggle`, {
        method: "PATCH"
      });
      if (!res.ok) throw new Error("Failed to toggle automation");
      return res.json();
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ["automations"] });
      const previous = queryClient.getQueryData(["automations"]);
      queryClient.setQueryData(["automations"], (old: any) =>
        old.map((a: any) => a.id === id ? { ...a, active: !a.active } : a)
      );
      return { previous };
    },
    onError: (err, id, context: any) => {
      if (context?.previous) {
        queryClient.setQueryData(["automations"], context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["automations"] });
    }
  });

  if (isLoading) {
    return <div className="animate-pulse h-64 bg-muted/20 rounded-xl" />;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-card p-4 rounded-xl border border-border shadow-sm">
        <div>
          <h3 className="text-lg font-medium">Active Automations</h3>
          <p className="text-sm text-muted-foreground">Manage your workspace orchestration rules.</p>
        </div>
        <Button onClick={() => setIsBuilderOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          New Rule
        </Button>
      </div>

      <div className="grid gap-4">
        {automations?.map((auto: any) => (
          <div key={auto.id} className={`p-5 rounded-xl border ${auto.active ? 'border-primary/50 bg-card' : 'border-border bg-muted/30'} transition-all`}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className={`font-semibold ${!auto.active && 'text-muted-foreground'}`}>{auto.name}</h4>
                  <span className="px-2 py-0.5 rounded-full bg-secondary text-[10px] font-medium text-secondary-foreground border border-border">
                    Trigger: {auto.trigger}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{auto.description}</p>
              </div>
              <div className="flex items-center gap-2">
                <Button 
                  variant={auto.active ? "default" : "secondary"} 
                  size="sm"
                  onClick={() => toggleAutomationMutation.mutate(auto.id)}
                >
                  {auto.active ? (
                    <><Pause className="mr-2 h-3 w-3" /> Pause</>
                  ) : (
                    <><Play className="mr-2 h-3 w-3" /> Resume</>
                  )}
                </Button>
                <Button variant="ghost" size="icon">
                  <Settings2 className="h-4 w-4 text-muted-foreground" />
                </Button>
              </div>
            </div>
            
            <div className="flex items-center gap-6 mt-4 pt-4 border-t border-border/50 text-xs text-muted-foreground font-medium">
              <div className="flex items-center gap-1.5">
                <Activity className="h-3.5 w-3.5" />
                <span>{auto.runCount.toLocaleString()} Executions</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${auto.active ? 'bg-emerald-500' : 'bg-muted-foreground'}`} />
                <span>Status: {auto.active ? 'Active' : 'Paused'}</span>
              </div>
              {auto.lastRun && (
                <div>Last run: {new Date(auto.lastRun).toLocaleString()}</div>
              )}
            </div>
          </div>
        ))}
        {automations?.length === 0 && (
          <div className="text-center py-12 text-muted-foreground border border-dashed rounded-xl">
            No automation rules configured yet.
          </div>
        )}
      </div>

      <RuleBuilderModal isOpen={isBuilderOpen} onClose={() => setIsBuilderOpen(false)} />
    </div>
  );
}
