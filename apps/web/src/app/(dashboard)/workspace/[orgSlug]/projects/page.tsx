"use client";

import { useState } from "react";
import { ProjectKanban } from "@/features/projects/components/ProjectKanban";
import { CreateTaskModal } from "@/features/projects/components/CreateTaskModal";
import { Plus, LayoutGrid, List, Calendar } from "lucide-react";

type ViewType = "kanban" | "list" | "timeline";

export default function ProjectsPage() {
  const [view, setView] = useState<ViewType>("kanban");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Active Sprint</h2>
          <p className="text-muted-foreground text-sm">Manage and track your project tasks.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center bg-secondary/50 rounded-lg p-1 border border-border">
            <button 
              onClick={() => setView("kanban")}
              className={`p-1.5 rounded-md transition-colors ${view === "kanban" ? "bg-background shadow-sm text-foreground" : "text-foreground/60 hover:text-foreground"}`}
              title="Kanban Board"
            >
              <LayoutGrid size={16} />
            </button>
            <button 
              onClick={() => setView("list")}
              className={`p-1.5 rounded-md transition-colors ${view === "list" ? "bg-background shadow-sm text-foreground" : "text-foreground/60 hover:text-foreground"}`}
              title="List View"
            >
              <List size={16} />
            </button>
            <button 
              onClick={() => setView("timeline")}
              className={`p-1.5 rounded-md transition-colors ${view === "timeline" ? "bg-background shadow-sm text-foreground" : "text-foreground/60 hover:text-foreground"}`}
              title="Timeline View"
            >
              <Calendar size={16} />
            </button>
          </div>

          <button 
            onClick={() => setIsCreateModalOpen(true)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-4 py-2 inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors shadow-sm"
          >
            <Plus className="mr-2 h-4 w-4" />
            New Task
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-0">
        {view === "kanban" && <ProjectKanban />}
        {view === "list" && (
          <div className="h-full flex items-center justify-center border-2 border-dashed border-border rounded-xl">
            <p className="text-muted-foreground">List View (Coming Soon in Phase 1b)</p>
          </div>
        )}
        {view === "timeline" && (
          <div className="h-full flex items-center justify-center border-2 border-dashed border-border rounded-xl">
            <p className="text-muted-foreground">Timeline View (Coming Soon in Phase 1b)</p>
          </div>
        )}
      </div>

      <CreateTaskModal 
        open={isCreateModalOpen} 
        onOpenChange={setIsCreateModalOpen} 
      />
    </div>
  );
}
