"use client";

import { RequireAuth, RequireTenant } from "@/features/auth/components/RequireAuth";
import { ReactNode } from "react";
import Link from "next/link";
import { Building2, Home, Users, LayoutDashboard, Briefcase, Bell, Settings, LogOut, MessageSquare, Activity } from "lucide-react";
import { useAppSelector, useAppDispatch } from "@/store";
import { logout } from "@/store/slices/authSlice";
import { clearTenantState } from "@/store/slices/tenantSlice";
import { useRouter, useParams } from "next/navigation";
import { NotificationsPopover } from "@/features/notifications/components/NotificationsPopover";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { activeOrgId, currentOrg } = useAppSelector((state) => state.tenant);
  const { user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const params = useParams();
  const orgSlug = typeof params?.orgSlug === "string" ? params.orgSlug : "";

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearTenantState());
    router.push("/login");
  };

  return (
    <RequireAuth>
      <RequireTenant>
        <div className="flex h-screen overflow-hidden bg-background">
          {/* Sidebar */}
          <aside className="w-64 border-r border-border bg-card flex flex-col hidden md:flex">
            {/* Workspace Header */}
            <div className="h-14 border-b border-border flex items-center px-4 justify-between cursor-pointer hover:bg-foreground/5 transition-colors">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="h-8 w-8 rounded bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                  <Building2 size={16} />
                </div>
                <div className="truncate">
                  <p className="text-sm font-medium truncate">{currentOrg?.name || "Workspace"}</p>
                  <p className="text-xs text-foreground/50 truncate">Free Plan</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
              <NavItem href={`/workspace/${orgSlug}/dashboard`} icon={<Home size={18} />} label="Dashboard" />
              <NavItem href={`/workspace/${orgSlug}/analytics`} icon={<Activity size={18} />} label="Analytics" />
              <NavItem href={`/workspace/${orgSlug}/projects`} icon={<LayoutDashboard size={18} />} label="Projects" />
              <NavItem href={`/workspace/${orgSlug}/crm`} icon={<Briefcase size={18} />} label="CRM Pipeline" />
              <NavItem href={`/workspace/${orgSlug}/chat`} icon={<MessageSquare size={18} />} label="Chat" />
              <NavItem href={`/workspace/${orgSlug}/teams`} icon={<Users size={18} />} label="Teams" />
            </nav>

            {/* User Footer */}
            <div className="p-4 border-t border-border">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center">
                  <span className="text-xs font-medium">{user?.name?.[0] || "U"}</span>
                </div>
                <div className="overflow-hidden">
                  <p className="text-sm font-medium truncate">{user?.name}</p>
                  <p className="text-xs text-foreground/50 truncate">{user?.email}</p>
                </div>
              </div>
              <button 
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-500/10 rounded-md transition-colors"
              >
                <LogOut size={16} />
                Sign Out
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            <header className="h-14 border-b border-border bg-background flex items-center justify-between px-4 lg:px-8">
              <div className="flex items-center">
                {/* Mobile menu button would go here */}
                <h1 className="text-lg font-semibold hidden sm:block">NexusOps</h1>
              </div>
              
              <div className="flex items-center gap-4">
                <NotificationsPopover />
                <button className="p-2 text-foreground/60 hover:text-foreground hover:bg-secondary rounded-full transition-colors">
                  <Settings size={18} />
                </button>
              </div>
            </header>
            
            <main className="flex-1 overflow-y-auto bg-foreground/[0.02]">
              <div className="container mx-auto p-4 lg:p-8 max-w-7xl">
                {children}
              </div>
            </main>
          </div>
        </div>
      </RequireTenant>
    </RequireAuth>
  );
}

function NavItem({ href, icon, label }: { href: string; icon: ReactNode; label: string }) {
  return (
    <Link 
      href={href} 
      className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-secondary transition-colors"
    >
      {icon}
      {label}
    </Link>
  );
}
