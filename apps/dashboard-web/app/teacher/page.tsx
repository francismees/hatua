import Link from "next/link";
import { ArrowRight, BookOpen, Camera, CheckCircle2, Clock, Send, Users } from "lucide-react";
import { MetricCard } from "../../components/metric-card";
import { StatusBadge } from "../../components/status-badge";
import { getTeacherToday } from "../../lib/teacher-data";
import { getTeacherActionItems } from "@hatua/demo-data";

export default function TeacherPage() {
  const today = getTeacherToday();
  const currentActivity = today.lessonActivities.find((activity) => activity.status === "current");
  const actionItems = getTeacherActionItems();

  return (
    <div className="space-y-4">
      {/* Open action items */}
      <div className="grid gap-3 sm:grid-cols-3">
        {actionItems.map((a) => (
          <Link
            key={a.label}
            href={a.href}
            className="hatua-focus flex items-center justify-between rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white p-3 shadow-sm transition hover:border-[#3B93B0]"
          >
            <span className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EEF5F8] text-[13px] font-bold text-[#3B93B0]">{a.count}</span>
              <span className="text-[13px] font-semibold text-[#14233D]">{a.label}</span>
            </span>
            <ArrowRight size={15} className="text-[#4B5F7A]" />
          </Link>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <MetricCard label="Attendance" value={`${today.attendanceMarked}/${today.rosterCount}`} detail="Children marked today" icon={CheckCircle2} />
        <MetricCard label="Queued" value={today.queuedItems} detail="Waiting for hourly review" icon={Clock} />
        <MetricCard label="Published" value={today.publishedToday} detail="Parent Feed items today" icon={Send} />
        <MetricCard label="Class" value={today.rosterCount} detail={`${today.className} roster`} icon={Users} />
      </div>

      <section className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-[15px] font-semibold text-[#14233D]">Current classroom moment</h2>
              <p className="mt-1 text-[13px] text-[#4B5F7A]">Use lesson context to capture specific, parent-valuable observations.</p>
            </div>
            <StatusBadge tone="info">Teacher capture loop</StatusBadge>
          </div>

          {currentActivity ? (
            <div className="mt-5 rounded-[var(--dashboard-control-radius)] bg-[#EEF5F8] p-4">
              <div className="text-[13px] font-semibold text-[#3B93B0]">{currentActivity.time}</div>
              <h3 className="mt-2 text-[19px] font-semibold text-[#14233D]">{currentActivity.title}</h3>
              <p className="mt-2 text-[13px] text-[#4B5F7A]">{currentActivity.focus}</p>
              <p className="mt-4 rounded-[var(--dashboard-control-radius)] bg-white p-4 text-[13px] leading-6 text-[#14233D]">{currentActivity.capturePrompt}</p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Link href="/teacher/content" className="hatua-focus inline-flex items-center justify-center gap-2 rounded-[var(--dashboard-control-radius)] bg-[#3B93B0] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#2D7691]">
                  <Camera className="h-4 w-4" />
                  Capture observation
                </Link>
                <Link href="/teacher/lesson-plans" className="hatua-focus inline-flex items-center justify-center gap-2 rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] bg-white px-4 py-2 text-[13px] font-semibold text-[#1E3C72]">
                  <BookOpen className="h-4 w-4" />
                  View lesson plan
                </Link>
              </div>
            </div>
          ) : null}
        </div>

        <div className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white p-4 shadow-sm">
          <h2 className="text-[15px] font-semibold text-[#14233D]">Publish tracks</h2>
          <div className="mt-4 space-y-3">
            {[
              ["Hourly queue", "Default parent Feed track for ordinary observations and work samples."],
              ["Publish now", "Celebratory moments that are safe and useful immediately."],
              ["Direct message", "Sensitive health, incident, or pickup updates. Not Feed content."]
            ].map(([title, body]) => (
              <div key={title} className="rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] p-3">
                <div className="text-[13px] font-semibold text-[#14233D]">{title}</div>
                <p className="mt-1 text-[13px] leading-6 text-[#4B5F7A]">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
        <div className="border-b border-[#D9E4EA] p-4">
          <h2 className="text-[15px] font-semibold text-[#14233D]">Children needing balanced coverage</h2>
          <p className="mt-1 text-[13px] text-[#4B5F7A]">Teachers should avoid one-child-heavy feeds and capture quiet progress too.</p>
        </div>
        <div className="divide-y divide-[#D9E4EA]">
          {today.roster.map((child) => (
            <article key={child.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-semibold text-[#14233D]">{child.name}</h3>
                <p className="mt-1 text-[13px] text-[#4B5F7A]">{child.guardians.join(", ") || "Guardian invite pending"}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <StatusBadge tone={child.attendance === "present" ? "success" : child.attendance === "late" ? "warning" : "neutral"}>
                  {child.attendance.replace("_", " ")}
                </StatusBadge>
                <StatusBadge tone={child.contentToday > 0 ? "success" : "warning"}>{child.contentToday} items today</StatusBadge>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
