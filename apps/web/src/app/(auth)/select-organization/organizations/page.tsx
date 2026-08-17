import { TenantSwitcher } from "@/features/organizations/components/TenantSwitcher";
import { Logo } from "@/components/logo";

export default function OrganizationsPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center">
          <Logo className="h-10 w-auto mb-6 text-foreground" />
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            Welcome to NexusOps
          </h2>
          <p className="text-sm text-foreground/60 mt-2 text-center">
            Select an organization to continue to your workspace dashboard.
          </p>
        </div>

        <div className="bg-card border border-border p-6 rounded-lg shadow-sm">
          <TenantSwitcher />
        </div>
      </div>
    </div>
  );
}
