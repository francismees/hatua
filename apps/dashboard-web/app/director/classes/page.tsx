import { BookOpen, Clock, Users } from "lucide-react";
import { MetricCard } from "../../../components/metric-card";
import { StatusBadge } from "../../../components/status-badge";
import { ClassDetailPanel } from "../../../components/live/class-detail";
import { getDirectorClasses } from "../../../lib/director-data";
import { getClassDetail, type ClassDetail } from "@hatua/demo-data";

export default async function DirectorClassesPage() {
  const classes = await getDirectorClasses();
  const totalChildren = classes.reduce((sum, classItem) => sum + classItem.enrolledChildren, 0);
  const queuedItems = classes.reduce((sum, classItem) => sum + classItem.queuedItems, 0);
  const classDetails = classes
    .map((c) => getClassDetail(c.id))
    .filter((c): c is ClassDetail => c != null);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard label="Classes" value={classes.length} detail="Pilot school class structure" icon={BookOpen} />
        <MetricCard label="Children enrolled" value={totalChildren} detail="Across all active classes" icon={Users} />
        <MetricCard label="Queued items" value={queuedItems} detail="Awaiting teacher review" icon={Clock} />
      </div>

      <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
        <div className="border-b border-[#D9E4EA] p-4">
          <h2 className="text-[15px] font-semibold text-[#14233D]">Class setup</h2>
          <p className="mt-1 text-[13px] text-[#4B5F7A]">
            Classes are the operational unit for lesson plans, teacher assignment, attendance, content capture, and parent activation.
          </p>
        </div>
        <div className="divide-y divide-[#D9E4EA]">
          {classes.map((classItem) => (
            <article key={classItem.id} className="grid gap-4 p-4 lg:grid-cols-[1.2fr_1fr_1fr] lg:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[15px] font-semibold text-[#14233D]">{classItem.name}</h3>
                  <StatusBadge tone={classItem.leadTeacher === "Not assigned" ? "warning" : "success"}>
                    {classItem.leadTeacher === "Not assigned" ? "Needs lead" : "Ready"}
                  </StatusBadge>
                </div>
                <p className="mt-1 text-[13px] text-[#4B5F7A]">{classItem.ageRange}</p>
                <p className="mt-3 text-[13px] text-[#4B5F7A]">
                  Lead: <span className="font-semibold text-[#14233D]">{classItem.leadTeacher}</span>
                </p>
                <p className="mt-1 text-[13px] text-[#4B5F7A]">
                  Assistants: {classItem.assistantTeachers.length > 0 ? classItem.assistantTeachers.join(", ") : "None assigned"}
                </p>
              </div>
              <div className="rounded-[var(--dashboard-control-radius)] bg-[#F8FAFC] p-4">
                <div className="text-[13px] font-semibold text-[#14233D]">Operational health</div>
                <dl className="mt-3 space-y-2 text-[13px] text-[#4B5F7A]">
                  <div className="flex justify-between gap-3">
                    <dt>Children</dt>
                    <dd className="font-semibold text-[#14233D]">{classItem.enrolledChildren}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt>Attendance</dt>
                    <dd className="font-semibold text-[#14233D]">{classItem.attendance}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt>Parent activation</dt>
                    <dd className="font-semibold text-[#14233D]">{classItem.parentActivation}</dd>
                  </div>
                </dl>
              </div>
              <div className="rounded-[var(--dashboard-control-radius)] bg-[#F8FAFC] p-4">
                <div className="text-[13px] font-semibold text-[#14233D]">Content today</div>
                <div className="mt-3 flex items-end gap-3">
                  <div className="text-[22px] font-semibold text-[#1E3C72]">{classItem.contentToday}</div>
                  <div className="pb-1 text-[13px] text-[#4B5F7A]">captured</div>
                </div>
                <div className="mt-2 text-[13px] text-[#4B5F7A]">{classItem.queuedItems} queued for hourly review</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ClassDetailPanel classes={classDetails} />
    </div>
  );
}
