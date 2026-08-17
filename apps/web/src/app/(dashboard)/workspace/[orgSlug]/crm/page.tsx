"use client";

import { useState } from "react";
import { LayoutGrid, List } from "lucide-react";
import { useTenant } from "@/features/organizations/hooks/useTenant";
import { SalesPipeline } from "@/features/crm/components/SalesPipeline";
import { CustomerTable } from "@/features/crm/components/CustomerTable";
import { CreateDealModal } from "@/features/crm/components/CreateDealModal";

type ViewMode = "PIPELINE" | "CUSTOMERS";

export default function CRMPage() {
  const { currentOrg: currentTenant } = useTenant();
  const [viewMode, setViewMode] = useState<ViewMode>("PIPELINE");

  return (
    <div className="flex flex-col h-full bg-background">
      <header className="flex-shrink-0 border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Customer Relationship Management
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage deals, leads, and customer accounts for {currentTenant?.name || "your organization"}.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex bg-muted/50 p-1 rounded-lg border border-border">
              <button
                onClick={() => setViewMode("PIPELINE")}
                className={`flex items-center px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
                  viewMode === "PIPELINE"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <LayoutGrid className="w-4 h-4 mr-2" />
                Pipeline
              </button>
              <button
                onClick={() => setViewMode("CUSTOMERS")}
                className={`flex items-center px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
                  viewMode === "CUSTOMERS"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <List className="w-4 h-4 mr-2" />
                Customers
              </button>
            </div>
            
            {viewMode === "PIPELINE" && <CreateDealModal />}
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-auto p-6">
        {viewMode === "PIPELINE" ? <SalesPipeline /> : <CustomerTable />}
      </main>
    </div>
  );
}
