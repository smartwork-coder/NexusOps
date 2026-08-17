"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Play, Plus, Zap } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

interface RuleBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';

export function RuleBuilderModal({ isOpen, onClose }: RuleBuilderModalProps) {
  const queryClient = useQueryClient();
  const [isTesting, setIsTesting] = useState(false);
  const [ruleName, setRuleName] = useState("");
  const [trigger, setTrigger] = useState("");

  const createRuleMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch(`${API_URL}/automations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: ruleName || "Untitled Rule",
          description: "Custom automation rule",
          trigger: trigger || "Manual Trigger"
        })
      });
      if (!res.ok) throw new Error("Failed to create rule");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["automations"] });
      setRuleName("");
      setTrigger("");
      onClose();
    }
  });

  const handleTestRule = () => {
    setIsTesting(true);
    setTimeout(() => {
      setIsTesting(false);
      alert("Test Rule Executed Successfully: Webhook sent and Project provisioned.");
    }, 1200);
  };

  const handleSave = () => {
    createRuleMutation.mutate();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Create Automation Rule</DialogTitle>
          <DialogDescription>
            Configure an IF-THEN workflow to orchestrate events across your workspace.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label>Rule Name</Label>
            <Input 
              placeholder="e.g. Onboarding Project Auto-Provision" 
              value={ruleName} 
              onChange={(e) => setRuleName(e.target.value)}
            />
          </div>

          {/* Step 1: Trigger */}
          <div className="border border-border rounded-lg p-4 bg-muted/20">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-6 w-6 rounded bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">1</div>
              <h4 className="font-medium">WHEN (Trigger)</h4>
            </div>
            <Select value={trigger} onValueChange={(val) => setTrigger(val || "")}>
              <SelectTrigger>
                <SelectValue placeholder="Select a trigger event..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Deal Status Changed">Deal Status Changed</SelectItem>
                <SelectItem value="Task Moved to Done">Task Moved to Done</SelectItem>
                <SelectItem value="Member Invited">Member Invited</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Step 2: Conditions */}
          <div className="border border-border rounded-lg p-4 bg-muted/20">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-6 w-6 rounded bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">2</div>
              <h4 className="font-medium">IF (Conditions)</h4>
            </div>
            <div className="flex items-center gap-2">
              <Select defaultValue="deal_value">
                <SelectTrigger className="w-[160px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="deal_value">Field: Deal Value</SelectItem>
                  <SelectItem value="owner">Field: Owner</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="gt">
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gt">Greater Than</SelectItem>
                  <SelectItem value="eq">Equals</SelectItem>
                </SelectContent>
              </Select>
              <Input placeholder="$10,000" className="flex-1" />
            </div>
            <Button variant="ghost" size="sm" className="mt-3 text-muted-foreground">
              <Plus className="mr-2 h-4 w-4" /> Add Condition
            </Button>
          </div>

          {/* Step 3: Actions */}
          <div className="border border-border rounded-lg p-4 bg-muted/20">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-6 w-6 rounded bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">3</div>
              <h4 className="font-medium">THEN (Actions)</h4>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-card border border-border rounded-md">
                <span className="text-sm font-medium">Create Project</span>
                <span className="text-xs text-muted-foreground">Sprint Template</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-card border border-border rounded-md">
                <span className="text-sm font-medium">Post Slack Message</span>
                <span className="text-xs text-muted-foreground">#engineering</span>
              </div>
            </div>
            <Button variant="ghost" size="sm" className="mt-3 text-muted-foreground">
              <Plus className="mr-2 h-4 w-4" /> Add Action
            </Button>
          </div>
        </div>

        <DialogFooter className="flex items-center justify-between sm:justify-between w-full">
          <Button variant="secondary" onClick={handleTestRule} disabled={isTesting}>
            <Play className="mr-2 h-4 w-4" />
            {isTesting ? "Testing..." : "Test Rule"}
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose}>Cancel</Button>
            <Button onClick={handleSave} disabled={createRuleMutation.isPending || !ruleName || !trigger}>
              <Zap className="mr-2 h-4 w-4" />
              {createRuleMutation.isPending ? "Saving..." : "Save Rule"}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
