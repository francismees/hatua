import { CheckCircle2, Clock, UserCheck, Users } from "lucide-react";
import { MetricCard } from "../../../components/metric-card";
import { StatusBadge } from "../../../components/status-badge";
import { AttendanceGrid } from "../../../components/teacher/attendance-grid";
import { getTeacherRoster } from "../../../lib/teacher-data";
import { markAttendanceAction } from "../actions";
import { getAttendanceWeek } from "@hatua/demo-data";

export default function TeacherClassPage() {
  const roster = getTeacherRoster();
  const presentCount = roster.filter((child) => child.attendance === "present" || child.attendance === "late").length;
  const needsContent = roster.filter((child) => child.contentToday === 0).length;

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard label="Roster" value={roster.length} detail="Sunflowers children" icon={Users} />
        <MetricCard label="Present or late" value={presentCount} detail="Marked today" icon={UserCheck} />
        <MetricCard label="Need content" value={needsContent} detail="No Feed item today" icon={Clock} />
      </div>

      <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
        <div className="border-b border-[#D9E4EA] p-4">
          <h2 className="text-[15px] font-semibold text-[#14233D]">Class roster and attendance</h2>
          <p className="mt-1 text-[13px] text-[#4B5F7A]">Attendance feeds director health, parent context, and pickup readiness.</p>
        </div>
        <div className="divide-y divide-[#D9E4EA]">
          {roster.map((child) => (
            <article key={child.id} className="grid gap-4 p-4 xl:grid-cols-[1fr_1fr_1.2fr] xl:items-center">
              <div>
                <h3 className="font-semibold text-[#14233D]">{child.name}</h3>
                <p className="mt-1 text-[13px] text-[#4B5F7A]">{child.guardians.join(", ") || "Guardian invite pending"}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                <StatusBadge tone={child.attendance === "present" ? "success" : child.attendance === "late" ? "warning" : "neutral"}>
                  {child.attendance.replace("_", " ")}
                </StatusBadge>
                <StatusBadge tone={child.pickupStatus === "standard" ? "success" : "warning"}>pickup {child.pickupStatus}</StatusBadge>
                <StatusBadge tone={child.contentToday > 0 ? "success" : "warning"}>{child.contentToday} content items</StatusBadge>
              </div>

              <form action={markAttendanceAction} className="grid gap-3 sm:grid-cols-[1fr_auto]">
                <input type="hidden" name="childId" value={child.id} />
                <select name="status" defaultValue={child.attendance === "not_marked" ? "present" : child.attendance} className="hatua-focus rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] bg-white px-3 py-2.5 text-[13px] text-[#14233D]">
                  <option value="present">Present</option>
                  <option value="late">Late</option>
                  <option value="absent">Absent</option>
                  <option value="picked_up">Picked up</option>
                </select>
                <button className="hatua-focus inline-flex items-center justify-center gap-2 rounded-[var(--dashboard-control-radius)] border border-[#1E3C72] px-4 py-2 text-[13px] font-semibold text-[#1E3C72]">
                  <CheckCircle2 className="h-4 w-4" />
                  Mark
                </button>
              </form>
            </article>
          ))}
        </div>
      </section>

      <AttendanceGrid week={getAttendanceWeek()} />
    </div>
  );
}
