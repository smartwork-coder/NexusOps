"use client";

import { useMemo, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { formatCurrency } from "@/lib/utils";
import { KanbanBoard } from "@/components/kanban/KanbanBoard";
import type { Column, Item } from "@/components/kanban/types";
import { useTenant } from "@/features/organizations/hooks/useTenant";
import { Deal } from "../types";
import { Calendar, Building, UserCircle2 } from "lucide-react";

// Convert Deal to Kanban Item
interface DealItem extends Item {
  data: Deal;
}

const DEFAULT_COLUMNS: Column[] = [
  { id: "LEAD", title: "Lead" },
  { id: "QUALIFIED", title: "Qualified" },
  { id: "PROPOSAL", title: "Proposal" },
  { id: "NEGOTIATION", title: "Negotiation" },
  { id: "WON", title: "Closed Won" },
  { id: "LOST", title: "Closed Lost" },
];

export function SalesPipeline() {
  const { currentOrg: currentTenant } = useTenant();
  const queryClient = useQueryClient();
  const [items, setItems] = useState<DealItem[]>([]);

  // Fetch Deals
  const { data: deals, isLoading } = useQuery({
    queryKey: ["crm-deals", currentTenant?.id],
    queryFn: async () => {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1'}/crm/deals`, {
        headers: { "x-tenant-id": currentTenant?.id || "" },
      });
      if (!res.ok) throw new Error("Failed to fetch deals");
      const data: Deal[] = await res.json();
      
      const mappedItems = data.map((deal) => ({
        id: deal.id.toString(),
        columnId: deal.stage,
        data: deal,
      }));
      setItems(mappedItems);
      return data;
    },
    enabled: !!currentTenant?.id,
  });

  const updateDealMutation = useMutation({
    mutationFn: async ({ id, stage }: { id: string; stage: string }) => {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1'}/crm/deals/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-tenant-id": currentTenant?.id || "",
        },
        body: JSON.stringify({ stage }),
      });
      if (!res.ok) throw new Error("Failed to update deal stage");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["crm-deals", currentTenant?.id] });
    },
  });

  const handleItemsChange = (newItems: DealItem[]) => {
    // Optimistic local update
    setItems(newItems);
    
    if (!deals) return;
    
    // Find what changed and dispatch mutation
    for (const item of newItems) {
      const originalDeal = deals.find((d) => d.id.toString() === item.id);
      if (originalDeal && originalDeal.stage !== item.columnId) {
        updateDealMutation.mutate({
          id: item.id.toString(),
          stage: item.columnId.toString(),
        });
      }
    }
  };

  // Memoize column calculations for header summaries
  const columnSummaries = useMemo(() => {
    const summaries: Record<string, { count: number; totalValue: number }> = {};
    DEFAULT_COLUMNS.forEach((c) => {
      summaries[c.id] = { count: 0, totalValue: 0 };
    });
    
    items.forEach((item) => {
      const colId = item.columnId.toString();
      if (summaries[colId]) {
        summaries[colId].count += 1;
        summaries[colId].totalValue += item.data.value || 0;
      }
    });
    
    return summaries;
  }, [items]);

  const renderColumnHeader = (column: Column) => {
    const summary = columnSummaries[column.id] || { count: 0, totalValue: 0 };
    return (
      <div className="flex flex-col gap-1 w-full text-left">
        <h3 className="font-semibold text-sm">{column.title}</h3>
        <p className="text-xs text-muted-foreground font-medium flex justify-between items-center pr-2">
          <span>{formatCurrency(summary.totalValue)}</span>
          <span className="bg-muted px-1.5 py-0.5 rounded-full text-[10px]">{summary.count} deal{summary.count !== 1 ? 's' : ''}</span>
        </p>
      </div>
    );
  };

  const renderDealCard = (item: DealItem) => {
    const deal = item.data;
    
    return (
      <div className="bg-card p-4 rounded-xl shadow-sm border border-border flex flex-col gap-3 hover:border-primary/50 transition-colors">
        <div>
          <h4 className="font-semibold text-sm leading-tight text-foreground">{deal.title}</h4>
          <div className="flex items-center gap-1.5 mt-1.5 text-xs text-muted-foreground">
            <Building className="w-3.5 h-3.5" />
            <span className="truncate">{deal.companyName}</span>
          </div>
        </div>
        
        <div className="flex justify-between items-end mt-1">
          <div className="text-sm font-bold text-emerald-500/90 dark:text-emerald-400">
            {formatCurrency(deal.value)}
          </div>
          
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-[10px] text-muted-foreground bg-muted/50 px-1.5 py-0.5 rounded">
              <Calendar className="w-3 h-3" />
              {new Date(deal.expectedCloseDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
            </div>
            
            {/* Probability Progress Bar */}
            <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center bg-muted/30 shrink-0 relative overflow-hidden" title={`${deal.probability}% Win Probability`}>
               <div 
                 className="absolute bottom-0 left-0 right-0 bg-primary/20" 
                 style={{ height: `${deal.probability}%` }}
               />
               <span className="text-[9px] font-medium z-10">{deal.probability}%</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (isLoading) {
    return <div className="p-8 text-center text-muted-foreground animate-pulse">Loading Pipeline...</div>;
  }

  return (
    <div className="h-full w-full overflow-hidden flex flex-col">
      <KanbanBoard
        columns={DEFAULT_COLUMNS}
        items={items}
        onItemsChange={handleItemsChange}
        renderItem={renderDealCard}
        renderColumnHeader={renderColumnHeader}
      />
    </div>
  );
}
