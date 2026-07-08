import { DashboardShell } from "../../components/dashboard-shell";

export default function TeacherLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <DashboardShell navRole="teacher" roleLabel="Teacher web" contextLabel="Sunflowers · Today">
      {children}
    </DashboardShell>
  );
}
