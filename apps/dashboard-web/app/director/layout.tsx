import { DashboardShell } from "../../components/dashboard-shell";
import { directorNav, pilotSchool } from "../../lib/mock-data";

export default function DirectorLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <DashboardShell
      navItems={directorNav}
      roleLabel="Director dashboard"
      contextLabel={`${pilotSchool.name} · ${pilotSchool.location}`}
    >
      {children}
    </DashboardShell>
  );
}

