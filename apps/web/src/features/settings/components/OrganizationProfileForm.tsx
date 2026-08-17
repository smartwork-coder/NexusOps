"use client";

import { useAppSelector } from "@/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UploadCloud } from "lucide-react";
import { useState } from "react";

export function OrganizationProfileForm() {
  const { currentOrg } = useAppSelector((state) => state.tenant);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    // Mock save
    setTimeout(() => {
      setIsSaving(false);
      alert("Organization profile saved successfully!");
    }, 800);
  };

  return (
    <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
      <div className="p-6 border-b border-border">
        <h3 className="text-lg font-medium">Organization Profile</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Update your organization's general information and branding.
        </p>
      </div>

      <form onSubmit={handleSave} className="p-6 space-y-8">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-1 space-y-6">
            <div className="space-y-2">
              <Label htmlFor="orgName">Organization Name</Label>
              <Input id="orgName" defaultValue={currentOrg?.name || "Acme Corp"} placeholder="e.g. Acme Corp" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="subdomain">Workspace Subdomain / Slug</Label>
              <div className="flex rounded-md shadow-sm">
                <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-border bg-muted text-muted-foreground sm:text-sm">
                  nexusops.com/
                </span>
                <Input
                  id="subdomain"
                  className="rounded-none rounded-r-md flex-1"
                  defaultValue={currentOrg?.slug || "acme"}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="primaryContact">Primary Contact Email</Label>
              <Input id="primaryContact" type="email" defaultValue="admin@acmecorp.com" />
            </div>
          </div>

          <div className="flex-shrink-0">
            <Label className="block mb-2">Organization Logo</Label>
            <div className="w-48 h-48 rounded-lg border-2 border-dashed border-border flex flex-col items-center justify-center text-center p-4 bg-muted/20 hover:bg-muted/50 transition-colors cursor-pointer group">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <UploadCloud className="h-8 w-8 text-primary" />
              </div>
              <p className="text-sm font-medium">Click to upload</p>
              <p className="text-xs text-muted-foreground mt-1">SVG, PNG, or JPG (max. 2MB)</p>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-border">
          <Button type="submit" disabled={isSaving}>
            {isSaving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </form>
    </div>
  );
}
