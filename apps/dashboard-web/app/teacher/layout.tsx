import { DashboardShell } from "../../components/dashboard-shell";
import { teacherNav } from "../../lib/mock-data";

export default function TeacherLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <DashboardShell navItems={teacherNav} roleLabel="Teacher web" contextLabel="Bumblebees · Today">
      {children}
    </DashboardShell>
  );
}

