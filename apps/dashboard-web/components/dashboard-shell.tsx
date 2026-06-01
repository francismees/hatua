import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { Bell, Search } from "lucide-react";
import { HatuaLogo } from "./hatua-logo";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

interface DashboardShellProps {
  children: React.ReactNode;
  navItems: NavItem[];
  roleLabel: string;
  contextLabel: string;
  internal?: boolean;
}

export function DashboardShell({
  children,
  navItems,
  roleLabel,
  contextLabel,
  internal = false
}: DashboardShellProps) {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-[#D9E4EA] bg-white px-5 py-5 lg:block">
        <HatuaLogo label={internal ? "Hatua Internal" : "Hatua"} />
        {internal ? (
          <div className="mt-5 rounded-md border border-[#B42318]/20 bg-[#B42318]/10 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-[#B42318]">
            Internal
          </div>
        ) : null}
        <nav className="mt-8 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="hatua-focus flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-[#4B5F7A] transition hover:bg-[#EEF5F8] hover:text-[#1E3C72]"
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-10 border-b border-[#D9E4EA] bg-[#F8FAFC]/90 px-4 py-4 backdrop-blur md:px-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-[#3B93B0]">{roleLabel}</div>
              <h1 className="mt-1 text-xl font-semibold text-[#14233D]">{contextLabel}</h1>
            </div>
            <div className="flex items-center gap-2">
              <button className="hatua-focus hidden rounded-md border border-[#D9E4EA] bg-white px-3 py-2 text-sm text-[#4B5F7A] md:flex md:items-center md:gap-2">
                <Search className="h-4 w-4" />
                Search
              </button>
              <button className="hatua-focus rounded-md border border-[#D9E4EA] bg-white p-2 text-[#4B5F7A]">
                <Bell className="h-4 w-4" />
              </button>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1E3C72] text-sm font-semibold text-white">
                {internal ? "HB" : "GM"}
              </div>
            </div>
          </div>
        </header>
        <main className="px-4 py-6 md:px-8">{children}</main>
      </div>
    </div>
  );
}

