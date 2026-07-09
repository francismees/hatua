import Link from "next/link";
import { Camera, CheckCircle2, Clock } from "lucide-react";
import { StatusBadge } from "../../../components/status-badge";
import { LessonPlanner } from "../../../components/teacher/lesson-planner";
import { getTeacherLessonActivities } from "../../../lib/teacher-data";
import { getLessonWeek, getLessonTemplates, getTeacherHomework } from "@hatua/demo-data";

export default function TeacherLessonPlansPage() {
  const activities = getTeacherLessonActivities();

  return (
    <div className="space-y-4">
      <LessonPlanner week={getLessonWeek()} templates={getLessonTemplates()} homework={getTeacherHomework()} />
      <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-[#D9E4EA] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-[#14233D]">Today&apos;s lesson plan</h2>
            <p className="mt-1 text-[13px] text-[#4B5F7A]">Activity prompts turn lesson plans into useful parent Feed capture.</p>
          </div>
          <StatusBadge tone="info">Sunflowers</StatusBadge>
        </div>

        <div className="divide-y divide-[#D9E4EA]">
          {activities.map((activity) => (
            <article key={activity.id} className="grid gap-4 p-4 lg:grid-cols-[auto_1fr_auto] lg:items-start">
              <div className="flex items-center gap-3 lg:block">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EEF5F8] text-[#1E3C72]">
                  {activity.status === "done" ? <CheckCircle2 className="h-5 w-5" /> : <Clock className="h-5 w-5" />}
                </div>
                <div className="text-[13px] font-semibold text-[#3B93B0] lg:mt-2 lg:text-center">{activity.time}</div>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[15px] font-semibold text-[#14233D]">{activity.title}</h3>
                  <StatusBadge tone={activity.status === "current" ? "warning" : activity.status === "done" ? "success" : "neutral"}>
                    {activity.status}
                  </StatusBadge>
                </div>
                <p className="mt-1 text-[13px] text-[#4B5F7A]">{activity.focus} · Lead: {activity.lead}</p>
                <p className="mt-3 rounded-[var(--dashboard-control-radius)] bg-[#F8FAFC] p-4 text-[13px] leading-6 text-[#14233D]">{activity.capturePrompt}</p>
              </div>

              <Link href="/teacher/content" className="hatua-focus inline-flex items-center justify-center gap-2 rounded-[var(--dashboard-control-radius)] border border-[#1E3C72] px-4 py-2 text-[13px] font-semibold text-[#1E3C72]">
                <Camera className="h-4 w-4" />
                Capture
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
