"use client";

import { Briefcase, Users, LayoutGrid, FileText } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const adminLinks = [
  { to: "/dashboard", label: "OVERVIEW", icon: LayoutGrid },
  { to: "/dashboard/jobs", label: "JOB POSTS", icon: Briefcase },
  { to: "/dashboard/applications", label: "APPLICATIONS", icon: FileText },
  { to: "/dashboard/users", label: "USERS", icon: Users },
];

const AdminSidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="min-h-screen w-64 shrink-0 border-r-3 border-border bg-sidebar text-sidebar-foreground">
      <div className="border-b-3 border-sidebar-border p-6">
        <Link href="/dashboard" className="font-heading text-xl font-bold">
          WAZIFA<span className="text-sidebar-primary">_</span>
        </Link>
        <p className="mt-1 font-mono text-xs text-muted-foreground">
          ADMIN PANEL
        </p>
      </div>
      <nav className="py-4">
        {adminLinks.map((link) => {
          const isActive = pathname === link.to;
          return (
            <Link
              key={link.to}
              href={link.to}
              className={cn(
                "flex items-center gap-3 border-l-4 px-6 py-4 font-heading text-sm font-bold",
                isActive
                  ? "border-sidebar-primary bg-sidebar-primary/10 text-sidebar-primary"
                  : "border-transparent hover:border-sidebar-primary hover:bg-sidebar-primary/5"
              )}
            >
              <link.icon size={18} />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default AdminSidebar;
