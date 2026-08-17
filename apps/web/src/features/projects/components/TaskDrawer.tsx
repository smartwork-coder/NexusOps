import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useState } from "react";
import { CheckCircle2, Paperclip, MessageSquare, Clock, AlignLeft, User, Activity } from "lucide-react";

interface TaskDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  taskId: string | null;
}

export function TaskDrawer({ open, onOpenChange, taskId }: TaskDrawerProps) {
  // Mock data for the drawer
  const [description, setDescription] = useState("Implement MSW handlers for offline development. Ensure all CRUD operations are covered.");
  const [subtasks, setSubtasks] = useState([
    { id: 1, text: "Create GET /tasks handler", completed: true },
    { id: 2, text: "Create POST /tasks handler", completed: true },
    { id: 3, text: "Create PATCH /tasks handler", completed: false },
    { id: 4, text: "Update DELETE /tasks handler", completed: false },
  ]);

  const toggleSubtask = (id: number) => {
    setSubtasks(subtasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="fixed right-0 top-0 bottom-0 max-w-[600px] w-full h-full sm:max-w-[600px] bg-card border-l border-border rounded-none shadow-2xl transform transition-transform overflow-y-auto m-0 data-[state=closed]:translate-x-full data-[state=open]:translate-x-0 slide-in-from-right duration-300">
        <DialogHeader className="px-6 py-4 border-b border-border sticky top-0 bg-card/95 backdrop-blur z-10">
          <div className="flex items-center gap-2 text-muted-foreground text-sm font-medium mb-1">
            <span>PROJ-123</span>
            <span>•</span>
            <span className="text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded text-xs">IN REVIEW</span>
          </div>
          <DialogTitle className="text-xl">Setup MSW for mocking</DialogTitle>
        </DialogHeader>

        <div className="p-6 space-y-8 pb-20">
          {/* Metadata Grid */}
          <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
            <div>
              <span className="text-muted-foreground block mb-1">Assignee</span>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs">A</div>
                <span className="font-medium">Alex Developer</span>
              </div>
            </div>
            <div>
              <span className="text-muted-foreground block mb-1">Reporter</span>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center font-bold text-xs">M</div>
                <span className="font-medium">Manager</span>
              </div>
            </div>
            <div>
              <span className="text-muted-foreground block mb-1">Priority</span>
              <span className="text-red-500 bg-red-500/10 px-2 py-1 rounded font-medium text-xs">HIGH</span>
            </div>
            <div>
              <span className="text-muted-foreground block mb-1">Story Points</span>
              <span className="bg-secondary px-2 py-1 rounded font-medium text-xs">5 Points</span>
            </div>
          </div>

          {/* Description */}
          <div>
            <div className="flex items-center gap-2 font-medium mb-3">
              <AlignLeft className="w-4 h-4 text-muted-foreground" />
              <h3>Description</h3>
            </div>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 min-h-[120px] resize-y"
            />
          </div>

          {/* Subtasks */}
          <div>
            <div className="flex items-center gap-2 font-medium mb-3">
              <CheckCircle2 className="w-4 h-4 text-muted-foreground" />
              <h3>Subtasks</h3>
              <span className="ml-auto text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
                {subtasks.filter(t => t.completed).length} / {subtasks.length}
              </span>
            </div>
            <div className="space-y-2">
              {subtasks.map(task => (
                <div key={task.id} className="flex items-start gap-3 group">
                  <button 
                    onClick={() => toggleSubtask(task.id)}
                    className={`mt-0.5 shrink-0 w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${task.completed ? 'bg-primary border-primary text-primary-foreground' : 'border-border group-hover:border-primary/50'}`}
                  >
                    {task.completed && <CheckCircle2 className="w-3 h-3" />}
                  </button>
                  <span className={`text-sm ${task.completed ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                    {task.text}
                  </span>
                </div>
              ))}
            </div>
            <button className="text-sm text-primary font-medium mt-3 hover:underline">
              + Add Subtask
            </button>
          </div>

          {/* Attachments */}
          <div>
            <div className="flex items-center gap-2 font-medium mb-3">
              <Paperclip className="w-4 h-4 text-muted-foreground" />
              <h3>Attachments</h3>
            </div>
            <div className="border-2 border-dashed border-border rounded-xl p-6 flex flex-col items-center justify-center text-center bg-background/50 hover:bg-background transition-colors cursor-pointer">
              <Paperclip className="w-8 h-8 text-muted-foreground mb-2" />
              <p className="text-sm font-medium">Drop files here or click to upload</p>
              <p className="text-xs text-muted-foreground mt-1">Supports images, PDFs, and text files up to 10MB</p>
            </div>
          </div>

          {/* Comments & Activity */}
          <div>
            <div className="flex items-center gap-2 font-medium mb-4 pb-2 border-b border-border">
              <MessageSquare className="w-4 h-4 text-muted-foreground" />
              <h3>Activity</h3>
            </div>
            
            <div className="space-y-6">
              {/* Comment Input */}
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex shrink-0 items-center justify-center font-bold text-xs mt-1">A</div>
                <div className="flex-1">
                  <textarea 
                    placeholder="Add a comment..." 
                    className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 min-h-[80px] resize-none"
                  />
                  <div className="flex justify-end mt-2">
                    <button className="bg-primary text-primary-foreground px-4 py-1.5 rounded-md text-sm font-medium">
                      Save
                    </button>
                  </div>
                </div>
              </div>

              {/* Feed Items */}
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-secondary flex shrink-0 items-center justify-center font-bold text-xs mt-1">M</div>
                <div>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="font-medium text-sm">Manager</span>
                    <span className="text-xs text-muted-foreground">2 hours ago</span>
                  </div>
                  <p className="text-sm bg-secondary/50 p-3 rounded-lg border border-border">
                    I've updated the requirements in the description. We need to make sure the DELETE endpoint handles cascading soft deletes.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-border flex shrink-0 items-center justify-center text-muted-foreground mt-1">
                  <Activity className="w-4 h-4" />
                </div>
                <div className="pt-2">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">Alex Developer</span> changed status from <span className="font-medium">In Progress</span> to <span className="font-medium">In Review</span>
                  </p>
                  <span className="text-xs text-muted-foreground">3 hours ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
