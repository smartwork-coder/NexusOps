"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Plus } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTenant } from "@/features/organizations/hooks/useTenant";
import { CustomerStatus, CustomerHealth } from "../types";

const createLeadSchema = z.object({
  companyName: z.string().min(1, "Company name is required"),
  contactName: z.string().min(1, "Contact name is required"),
  contactEmail: z.string().email("Invalid email address"),
  totalSpend: z.number().min(0, "Value must be positive"),
});

type CreateLeadFormValues = z.infer<typeof createLeadSchema>;

export function CreateLeadModal() {
  const [open, setOpen] = useState(false);
  const { currentOrg: currentTenant } = useTenant();
  const queryClient = useQueryClient();

  const { register, handleSubmit, formState: { errors }, reset } = useForm<CreateLeadFormValues>({
    resolver: zodResolver(createLeadSchema),
    defaultValues: {
      companyName: "",
      contactName: "",
      contactEmail: "",
      totalSpend: 0,
    },
  });

  const mutation = useMutation({
    mutationFn: async (values: CreateLeadFormValues) => {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1'}/crm/customers`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-tenant-id": currentTenant?.id || "",
        },
        body: JSON.stringify({
          ...values,
          status: "Active Lead" as CustomerStatus,
          healthScore: "Healthy" as CustomerHealth,
        }),
      });
      // MSW currently doesn't have a POST customer handler, but we pretend it does
      if (!response.ok) throw new Error("Failed to create lead");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["crm-customers", currentTenant?.id] });
      setOpen(false);
      reset();
    },
  });

  const onSubmit = (data: CreateLeadFormValues) => {
    mutation.mutate(data);
  };

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        <Plus className="w-4 h-4 mr-2" />
        Add Lead
      </Button>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent>
        <SheetHeader>
          <SheetTitle>Create New Lead</SheetTitle>
          <SheetDescription>
            Add a new lead to your customer database.
          </SheetDescription>
        </SheetHeader>
        
        <form onSubmit={handleSubmit(onSubmit as any)} className="space-y-4 mt-6">
          <div className="space-y-2">
            <Label>Company Name</Label>
            <Input placeholder="Acme Corp" {...register("companyName")} />
            {errors.companyName && <p className="text-xs text-red-500">{errors.companyName.message}</p>}
          </div>
          
          <div className="space-y-2">
            <Label>Contact Name</Label>
            <Input placeholder="John Doe" {...register("contactName")} />
            {errors.contactName && <p className="text-xs text-red-500">{errors.contactName.message}</p>}
          </div>

          <div className="space-y-2">
            <Label>Contact Email</Label>
            <Input placeholder="john@example.com" type="email" {...register("contactEmail")} />
            {errors.contactEmail && <p className="text-xs text-red-500">{errors.contactEmail.message}</p>}
          </div>

          <div className="space-y-2">
            <Label>Expected Spend ($)</Label>
            <Input type="number" {...register("totalSpend", { valueAsNumber: true })} />
            {errors.totalSpend && <p className="text-xs text-red-500">{errors.totalSpend.message}</p>}
          </div>

          <SheetFooter className="mt-8">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? "Saving..." : "Save Lead"}
            </Button>
          </SheetFooter>
        </form>
        </SheetContent>
      </Sheet>
    </>
  );
}
