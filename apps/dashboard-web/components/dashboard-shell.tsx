"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Bell, Menu, Search, X } from "lucide-react";
import { HatuaLogo } from "./hatua-logo";
import { directorNav, internalNav, teacherNav } from "../lib/mock-data";

export type DashboardNavRole = "director" | "teacher" | "internal";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

const navByRole: Record<DashboardNavRole, NavItem[]> = {
  director: directorNav,
  teacher: teacherNav,
  internal: internalNav
};

const accountByRole: Record<DashboardNavRole, { name: string; role: string; initials: string }> = {
  director: { name: "Neema Joseph", role: "Director", initials: "NJ" },
  teacher: { name: "Sarah Komba", role: "Lead teacher", initials: "SK" },
  internal: { name: "Hatua Billing", role: "Internal admin", initials: "HB" }
};

interface DashboardShellProps {
  children: React.ReactNode;
  navRole: DashboardNavRole;
  roleLabel: string;
  contextLabel: string;
  internal?: boolean;
}

function isActiveRoute(pathname: string, href: string, rootHref: string) {
  if (href === rootHref) {
    return pathname === rootHref;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function SidebarContent({
  navRole,
  internal,
  pathname,
  onNavigate
}: {
  navRole: DashboardNavRole;
  internal: boolean;
  pathname: string;
  onNavigate?: () => void;
}) {
  const navItems = navByRole[navRole];
  const account = accountByRole[navRole];
  const rootHref = navItems[0]?.href ?? "/";

  return (
    <>
      <div className="flex-none px-2 pt-1">
        <HatuaLogo label={internal ? "Hatua Internal" : "Hatua"} />
        {internal ? (
          <div className="mt-4 rounded-md border border-[#B42318]/20 bg-[#B42318]/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#B42318]">
            Internal
          </div>
        ) : null}
      </div>

      <nav aria-label="Dashboard navigation" className="mt-5 min-h-0 flex-1 space-y-1 overflow-y-auto px-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActiveRoute(pathname, item.href, rootHref);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={
                active
                  ? "hatua-focus flex min-h-[var(--dashboard-nav-item-height)] items-center gap-2.5 rounded-[var(--dashboard-nav-radius)] border border-[#D9E4EA] bg-white px-2.5 text-[13px] font-semibold text-[#1E3C72] shadow-[0_1px_2px_rgba(20,35,61,0.05)]"
                  : "hatua-focus flex min-h-[var(--dashboard-nav-item-height)] items-center gap-2.5 rounded-[var(--dashboard-nav-radius)] border border-transparent px-2.5 text-[13px] font-medium text-[#4B5F7A] motion-safe:transition hover:bg-white/70 hover:text-[#1E3C72]"
              }
            >
              <Icon className={active ? "h-4 w-4 shrink-0 text-[#3B93B0]" : "h-4 w-4 shrink-0"} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-3 flex-none border-t border-[#AFC5D1]/40 px-1 pb-1 pt-3">
        <div className="flex items-center gap-2.5 rounded-[var(--dashboard-nav-radius)] px-2 py-1.5">
          <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#1E3C72] text-[12px] font-semibold text-white">
            {account.initials}
          </div>
          <div className="min-w-0">
            <div className="truncate text-[13px] font-semibold text-[#14233D]">{account.name}</div>
            <div className="truncate text-[11.5px] text-[#4B5F7A]">{account.role}</div>
          </div>
        </div>
      </div>
    </>
  );
}

export function DashboardShell({
  children,
  navRole,
  roleLabel,
  contextLabel,
  internal = false
}: DashboardShellProps) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) {
      return;
    }
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  return (
    <div className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <SidebarContent navRole={navRole} internal={internal} pathname={pathname} />
      </aside>

      {drawerOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Dashboard navigation">
          <button
            type="button"
            aria-label="Close navigation"
            className="absolute inset-0 bg-[#14233D]/40"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-[#EEF5F8] px-4 py-5 shadow-xl">
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close navigation"
              className="hatua-focus absolute right-3 top-3 rounded-md p-2 text-[#4B5F7A] hover:text-[#1E3C72]"
              onClick={() => setDrawerOpen(false)}
            >
              <X className="h-4 w-4" />
            </button>
            <SidebarContent
              navRole={navRole}
              internal={internal}
              pathname={pathname}
              onNavigate={() => setDrawerOpen(false)}
            />
          </div>
        </div>
      ) : null}

      <main className="dashboard-workspace">
        <header className="dashboard-workspace-header">
          <div className="flex w-full items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                aria-label="Open navigation"
                className="hatua-focus rounded-md border border-[#D9E4EA] bg-white p-2 text-[#4B5F7A] lg:hidden"
                onClick={() => setDrawerOpen(true)}
              >
                <Menu className="h-4 w-4" />
              </button>
              <div className="min-w-0">
                <div className="text-[10.5px] font-semibold uppercase tracking-wide text-[#3B93B0]">{roleLabel}</div>
                <h1 className="truncate text-[15px] font-semibold text-[#14233D] md:text-[17px]">{contextLabel}</h1>
              </div>
            </div>
            <div className="flex flex-none items-center gap-2">
              <button className="hatua-focus hidden items-center gap-2 rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] bg-white px-2.5 py-1.5 text-[12.5px] text-[#4B5F7A] md:flex">
                <Search className="h-4 w-4" />
                Search
              </button>
              <button className="hatua-focus rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] bg-white p-1.5 text-[#4B5F7A]" aria-label="Notifications">
                <Bell className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>
        <div className="dashboard-workspace-scroll">
          <div className="dashboard-page-container">{children}</div>
        </div>
      </main>
    </div>
  );
}
