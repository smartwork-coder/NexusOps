"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { use } from "react";
import { cn } from "@/lib/utils";

interface SettingsLayoutProps {
  children: React.ReactNode;
  params: Promise<{ orgSlug: string }>;
}

export default function SettingsLayout({ children, params }: SettingsLayoutProps) {
  const pathname = usePathname();
  const { orgSlug } = use(params);
  const baseUrl = `/workspace/${orgSlug}/settings`;

  const tabs = [
    { name: "General Profile", href: baseUrl },
    { name: "Members & RBAC", href: `${baseUrl}/members` },
    { name: "Automations", href: `${baseUrl}/automation` },
    { name: "Audit Logs", href: `${baseUrl}/audit-logs` },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Organization Settings</h2>
        <p className="text-muted-foreground mt-1">
          Manage your organization profile, members, and workspace automations.
        </p>
      </div>

      <div className="border-b border-border">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
          {tabs.map((tab) => {
            const isActive = tab.href === baseUrl 
              ? pathname === baseUrl
              : pathname.startsWith(tab.href);
            return (
              <Link
                key={tab.name}
                href={tab.href}
                className={cn(
                  isActive
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:border-border hover:text-foreground",
                  "whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium transition-colors"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {tab.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-8">
        {children}
      </div>
    </div>
  );
}
