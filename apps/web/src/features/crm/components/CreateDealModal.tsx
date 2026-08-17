"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Plus } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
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
import { useTenant } from "@/features/organizations/hooks/useTenant";
import { DealStage } from "../types";

const createDealSchema = z.object({
  title: z.string().min(1, "Title is required"),
  companyName: z.string().min(1, "Company name is required"),
  value: z.number().min(0, "Value must be positive"),
  stage: z.enum(["LEAD", "QUALIFIED", "PROPOSAL", "NEGOTIATION", "WON", "LOST"]),
  expectedCloseDate: z.string().min(1, "Date is required"),
  probability: z.number().min(0).max(100),
  contactName: z.string().min(1, "Contact name is required"),
  contactEmail: z.string().email("Invalid email address"),
});

type CreateDealFormValues = z.infer<typeof createDealSchema>;

export function CreateDealModal() {
  const [open, setOpen] = useState(false);
  const { currentOrg: currentTenant } = useTenant();
  const queryClient = useQueryClient();

  const { register, handleSubmit, formState: { errors }, reset, setValue, watch } = useForm<CreateDealFormValues>({
    resolver: zodResolver(createDealSchema),
    defaultValues: {
      title: "",
      companyName: "",
      value: 0,
      stage: "LEAD",
      expectedCloseDate: new Date().toISOString().split("T")[0],
      probability: 20,
      contactName: "",
      contactEmail: "",
    },
  });

  const stageValue = watch("stage");

  const mutation = useMutation({
    mutationFn: async (values: CreateDealFormValues) => {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1'}/crm/deals`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-tenant-id": currentTenant?.id || "",
        },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error("Failed to create deal");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["crm-deals", currentTenant?.id] });
      setOpen(false);
      reset();
    },
  });

  const onSubmit = (data: CreateDealFormValues) => {
    mutation.mutate(data);
  };

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Plus className="w-4 h-4 mr-2" />
        Create Deal
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Create New Deal</DialogTitle>
          <DialogDescription>
            Add a new sales opportunity to your pipeline.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit(onSubmit as any)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2 col-span-2">
              <Label>Deal Title</Label>
              <Input placeholder="Acme Corp Q3 License" {...register("title")} />
              {errors.title && <p className="text-xs text-red-500">{errors.title.message}</p>}
            </div>

            <div className="space-y-2">
              <Label>Company Name</Label>
              <Input placeholder="Acme Corp" {...register("companyName")} />
              {errors.companyName && <p className="text-xs text-red-500">{errors.companyName.message}</p>}
            </div>

            <div className="space-y-2">
              <Label>Value ($)</Label>
              <Input type="number" {...register("value", { valueAsNumber: true })} />
              {errors.value && <p className="text-xs text-red-500">{errors.value.message}</p>}
            </div>

            <div className="space-y-2">
              <Label>Pipeline Stage</Label>
              <Select onValueChange={(val: any) => setValue("stage", val)} defaultValue={stageValue}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a stage" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="LEAD">Lead</SelectItem>
                  <SelectItem value="QUALIFIED">Qualified</SelectItem>
                  <SelectItem value="PROPOSAL">Proposal</SelectItem>
                  <SelectItem value="NEGOTIATION">Negotiation</SelectItem>
                  <SelectItem value="WON">Closed Won</SelectItem>
                  <SelectItem value="LOST">Closed Lost</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Expected Close</Label>
              <Input type="date" {...register("expectedCloseDate")} />
              {errors.expectedCloseDate && <p className="text-xs text-red-500">{errors.expectedCloseDate.message}</p>}
            </div>

            <div className="space-y-2 col-span-2">
              <Label>Win Probability (%)</Label>
              <Input type="number" min={0} max={100} {...register("probability", { valueAsNumber: true })} />
              {errors.probability && <p className="text-xs text-red-500">{errors.probability.message}</p>}
            </div>

            <div className="space-y-2">
              <Label>Contact Name</Label>
              <Input placeholder="Jane Doe" {...register("contactName")} />
              {errors.contactName && <p className="text-xs text-red-500">{errors.contactName.message}</p>}
            </div>

            <div className="space-y-2">
              <Label>Contact Email</Label>
              <Input type="email" placeholder="jane@example.com" {...register("contactEmail")} />
              {errors.contactEmail && <p className="text-xs text-red-500">{errors.contactEmail.message}</p>}
            </div>
          </div>

          <DialogFooter className="mt-6">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? "Saving..." : "Save Deal"}
            </Button>
          </DialogFooter>
        </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
