import { DashboardShell } from "../../components/dashboard-shell";
import { pilotSchool } from "../../lib/mock-data";

export default function DirectorLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <DashboardShell
      navRole="director"
      roleLabel="Director dashboard"
      contextLabel={`${pilotSchool.name} · ${pilotSchool.location}`}
    >
      {children}
    </DashboardShell>
  );
}
