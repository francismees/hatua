import Link from "next/link";
import { Mail, UserPlus, Users } from "lucide-react";
import { MetricCard } from "../../../components/metric-card";
import { StatusBadge } from "../../../components/status-badge";
import { TeacherDetail } from "../../../components/live/teacher-detail";
import { getDirectorTeachers } from "../../../lib/director-data";
import { getTeacherPerformance, type TeacherPerformance } from "@hatua/demo-data";

export default async function DirectorTeachersPage() {
  const teachers = await getDirectorTeachers();
  const activeTeachers = teachers.filter((teacher) => teacher.activation === "active").length;
  const performance: Record<string, TeacherPerformance> = {};
  for (const t of teachers) {
    const perf = getTeacherPerformance(t.id);
    if (perf) performance[t.id] = perf;
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard label="Staff records" value={teachers.length} detail="Director, lead, and assistant roles" icon={Users} />
        <MetricCard label="Activated" value={activeTeachers} detail="Can sign in and work today" icon={Mail} />
        <MetricCard label="Pending invites" value={teachers.length - activeTeachers} detail="Need resend or CS follow-up" icon={UserPlus} />
      </div>

      <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-[#D9E4EA] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-[#14233D]">Teacher setup</h2>
            <p className="mt-1 text-[13px] text-[#4B5F7A]">
              Teacher activation is a launch blocker because parents only see value once classroom content starts flowing.
            </p>
          </div>
          <Link href="/director/teachers/invite" className="hatua-focus rounded-[var(--dashboard-control-radius)] bg-[#3B93B0] px-4 py-2 text-center text-[13px] font-semibold text-white transition hover:bg-[#2D7691]">
            Invite teacher
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-[13px]">
            <thead className="bg-[#F8FAFC] text-[11.5px] uppercase tracking-wide text-[#4B5F7A]">
              <tr>
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">Role</th>
                <th className="px-4 py-3 font-semibold">Class</th>
                <th className="px-4 py-3 font-semibold">Activation</th>
                <th className="px-4 py-3 font-semibold">Content today</th>
                <th className="px-4 py-3 font-semibold">Last active</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9E4EA]">
              {teachers.map((teacher) => (
                <tr key={teacher.id}>
                  <td className="px-4 py-4">
                    <div className="font-semibold text-[#14233D]">{teacher.name}</div>
                    <div className="mt-1 text-[11.5px] text-[#4B5F7A]">{teacher.email}</div>
                  </td>
                  <td className="px-4 py-4 text-[#4B5F7A]">{teacher.role}</td>
                  <td className="px-4 py-4 text-[#4B5F7A]">{teacher.classAssignments.join(", ")}</td>
                  <td className="px-4 py-4">
                    <StatusBadge tone={teacher.activation === "active" ? "success" : "warning"}>
                      {teacher.activation === "active" ? "Active" : "Pending"}
                    </StatusBadge>
                  </td>
                  <td className="px-4 py-4 font-semibold text-[#14233D]">{teacher.contentToday}</td>
                  <td className="px-4 py-4 text-[#4B5F7A]">{teacher.lastActive}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <TeacherDetail teachers={teachers} performance={performance} />
    </div>
  );
}
