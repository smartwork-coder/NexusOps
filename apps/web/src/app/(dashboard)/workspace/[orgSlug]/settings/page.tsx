import { OrganizationProfileForm } from "@/features/settings/components/OrganizationProfileForm";
import { AutomationList } from "@/features/settings/components/AutomationList";
import { MemberManagementTable } from "@/features/settings/components/MemberManagementTable";
import { AuditLogTable } from "@/features/settings/components/AuditLogTable";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <OrganizationProfileForm />
      <AutomationList />
      <MemberManagementTable />
      <AuditLogTable />
    </div>
  );
}
