import { DashboardShell } from "../../components/dashboard-shell";

export default function InternalLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <DashboardShell
      navRole="internal"
      roleLabel="Hatua internal admin"
      contextLabel="Billing support operations"
      internal
    >
      {children}
    </DashboardShell>
  );
}
