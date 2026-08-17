"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { KanbanBoard } from "@/components/kanban/KanbanBoard";
import type { Column, Item } from "@/components/kanban/types";
import { apiClient } from "@/lib/api";
import { useAppSelector } from "@/store";
import { useState } from "react";
import { AlertCircle, Clock, CheckCircle2, LayoutGrid, Eye } from "lucide-react";
import { TaskDrawer } from "./TaskDrawer";

// Using the same interface as our MSW mock
interface TaskData {
  id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  reporterId: string;
  assigneeId?: string;
  storyPoints?: number;
  subtasks?: { total: number; completed: number };
  hasDependencies?: boolean;
}

// Convert TaskData to Kanban Item
interface TaskItem extends Item {
  data: TaskData;
}

const DEFAULT_COLUMNS: Column[] = [
  { id: "BACKLOG", title: "Backlog" },
  { id: "TODO", title: "To Do" },
  { id: "IN_PROGRESS", title: "In Progress" },
  { id: "IN_REVIEW", title: "In Review" },
  { id: "DONE", title: "Done" },
];

export function ProjectKanban() {
  const { activeOrgId, currentOrg } = useAppSelector((state) => state.tenant);
  const queryClient = useQueryClient();
  const [items, setItems] = useState<TaskItem[]>([]);

  // Fetch tasks
  const { data: tasks, isLoading } = useQuery({
    queryKey: ["tasks", currentOrg?.id, "proj-1"],
    queryFn: async () => {
      const res = await apiClient.get<TaskData[]>("/projects/proj-1/tasks");
      const mappedItems = res.data.map((task) => ({
        id: task.id,
        columnId: task.status,
        data: task,
      }));
      setItems(mappedItems);
      return res.data;
    },
    enabled: !!activeOrgId,
  });

  const updateTaskMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const res = await apiClient.patch(`/tasks/${id}`, { status });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks", currentOrg?.id] });
    },
  });

  const handleItemsChange = (newItems: TaskItem[]) => {
    // Optimistic update of local state
    setItems(newItems);
    
    // Find what changed by comparing new items array against React Query cache
    if (!tasks) return;
    
    for (const item of newItems) {
      const originalTask = tasks.find((t) => t.id === item.id);
      if (originalTask && originalTask.status !== item.columnId) {
        // Status changed, fire mutation
        updateTaskMutation.mutate({
          id: item.id.toString(),
          status: item.columnId.toString(),
        });
      }
    }
  };

  const renderTaskCard = (item: TaskItem) => {
    const task = item.data;
    
    return (
      <div className="bg-card p-3 rounded shadow-sm border border-border flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <h4 className="font-medium text-sm leading-tight text-foreground">{task.title}</h4>
        </div>
        {task.description && (
          <p className="text-xs text-muted-foreground line-clamp-2">{task.description}</p>
        )}
        
        {/* Subtasks and Dependencies Indicators */}
        <div className="flex items-center gap-3 mt-1">
          {task.subtasks && task.subtasks.total > 0 && (
            <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <CheckCircle2 className="w-3 h-3" />
              <span>{task.subtasks.completed}/{task.subtasks.total}</span>
            </div>
          )}
          {task.hasDependencies && (
            <div className="flex items-center gap-1 text-[10px] text-amber-500" title="Has dependencies">
              <AlertCircle className="w-3 h-3" />
              <span>Dependencies</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 mt-2 pt-2 border-t border-border">
          <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
            task.priority === 'CRITICAL' ? 'bg-purple-500/10 text-purple-500' :
            task.priority === 'HIGH' ? 'bg-red-500/10 text-red-500' :
            task.priority === 'MEDIUM' ? 'bg-yellow-500/10 text-yellow-500' :
            'bg-blue-500/10 text-blue-500'
          }`}>
            {task.priority}
          </span>
          {task.storyPoints && (
            <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-secondary text-secondary-foreground font-medium border border-border">
              {task.storyPoints}
            </span>
          )}
          <div className="ml-auto flex -space-x-1">
            <div className="w-6 h-6 rounded-full bg-secondary border-2 border-card flex items-center justify-center text-[10px] font-bold z-10" title="Reporter">
              {task.reporterId === 'user-1' ? 'A' : 'U'}
            </div>
            {task.assigneeId && (
              <div className="w-6 h-6 rounded-full bg-primary/20 text-primary border-2 border-card flex items-center justify-center text-[10px] font-bold z-20" title="Assignee">
                {task.assigneeId === 'user-2' ? 'B' : 'M'}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const renderColumnHeader = (column: Column) => {
    const icons = {
      BACKLOG: <LayoutGrid className="w-4 h-4 text-foreground/40" />,
      TODO: <AlertCircle className="w-4 h-4 text-foreground/60" />,
      IN_PROGRESS: <Clock className="w-4 h-4 text-blue-500" />,
      IN_REVIEW: <Eye className="w-4 h-4 text-amber-500" />,
      DONE: <CheckCircle2 className="w-4 h-4 text-green-500" />
    };

    return (
      <div className="flex items-center gap-2">
        {icons[column.id as keyof typeof icons]}
        <span>{column.title}</span>
      </div>
    );
  };

  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  if (isLoading) {
    return (
      <div className="h-full w-full flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-12rem)] w-full">
      <KanbanBoard
        columns={DEFAULT_COLUMNS}
        items={items}
        onItemsChange={handleItemsChange}
        renderItem={(item) => (
          <div onClick={() => setSelectedTaskId(item.id.toString())} className="cursor-pointer hover:border-primary/50 transition-colors">
            {renderTaskCard(item as TaskItem)}
          </div>
        )}
        renderColumnHeader={renderColumnHeader}
      />
      <TaskDrawer 
        open={selectedTaskId !== null} 
        onOpenChange={(open) => !open && setSelectedTaskId(null)}
        taskId={selectedTaskId}
      />
    </div>
  );
}
