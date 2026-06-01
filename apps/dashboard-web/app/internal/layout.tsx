import { DashboardShell } from "../../components/dashboard-shell";
import { internalNav } from "../../lib/mock-data";

export default function InternalLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <DashboardShell
      navItems={internalNav}
      roleLabel="Hatua internal admin"
      contextLabel="Billing support operations"
      internal
    >
      {children}
    </DashboardShell>
  );
}

