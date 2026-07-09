import { Send, ShieldAlert } from "lucide-react";
import { StatusBadge } from "../../../components/status-badge";
import { ContentArchive } from "../../../components/teacher/content-archive";
import { captureObservationAction } from "../actions";
import { getTeacherQueue, getTeacherRoster } from "../../../lib/teacher-data";
import { getContentArchive } from "@hatua/demo-data";

export default function TeacherContentPage() {
  const roster = getTeacherRoster();
  const queue = getTeacherQueue();

  return (
    <div className="space-y-4">
    <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
      <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
        <div className="border-b border-[#D9E4EA] p-4">
          <h2 className="text-[15px] font-semibold text-[#14233D]">Capture observation</h2>
          <p className="mt-1 text-[13px] text-[#4B5F7A]">Fast text capture for the teacher web surface. Mobile will add camera, voice, and offline queue.</p>
        </div>
        <form action={captureObservationAction} className="space-y-4 p-4">
          <label className="block">
            <span className="text-[13px] font-semibold text-[#14233D]">Children</span>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {roster.map((child) => (
                <label key={child.id} className="flex items-center gap-2 rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] px-3 py-2 text-[13px] text-[#14233D]">
                  <input name="childId" type="checkbox" value={child.id} className="h-4 w-4 accent-[#1E3C72]" />
                  {child.name}
                </label>
              ))}
            </div>
          </label>

          <label className="block">
            <span className="text-[13px] font-semibold text-[#14233D]">Title</span>
            <input name="title" required placeholder="Leo counted independently" className="hatua-focus mt-2 w-full rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] px-3 py-2.5 text-[13px] text-[#14233D]" />
          </label>

          <label className="block">
            <span className="text-[13px] font-semibold text-[#14233D]">Observation</span>
            <textarea name="note" required rows={5} placeholder="Write what happened, what the child tried, and why it matters." className="hatua-focus mt-2 w-full rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] px-3 py-2.5 text-[13px] leading-6 text-[#14233D]" />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-[13px] font-semibold text-[#14233D]">Development category</span>
              <select name="category" required className="hatua-focus mt-2 w-full rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] bg-white px-3 py-2.5 text-[13px] text-[#14233D]">
                <option value="numeracy_and_reasoning">Numeracy and reasoning</option>
                <option value="language_and_literacy">Language and literacy</option>
                <option value="kindness">Kindness</option>
                <option value="creative_expression">Creative expression</option>
                <option value="motor_skills">Motor skills</option>
              </select>
            </label>

            <label className="block">
              <span className="text-[13px] font-semibold text-[#14233D]">Publish track</span>
              <select name="publishTrack" required className="hatua-focus mt-2 w-full rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] bg-white px-3 py-2.5 text-[13px] text-[#14233D]">
                <option value="hourly_queue">Hourly queue</option>
                <option value="publish_now_to_feed">Publish now to Feed</option>
                <option value="direct_message">Direct message</option>
              </select>
            </label>
          </div>

          <div className="rounded-[var(--dashboard-control-radius)] bg-[#F7DBBC] p-4 text-[13px] leading-6 text-[#7A4A0C]">
            <strong>Safeguarding rule:</strong> health concerns, incidents, and pickup issues must use direct message, not parent Feed.
          </div>

          <button className="hatua-focus inline-flex w-full items-center justify-center gap-2 rounded-[var(--dashboard-control-radius)] bg-[#3B93B0] px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#2D7691]">
            <Send className="h-4 w-4" />
            Save content item
          </button>
        </form>
      </section>

      <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
        <div className="border-b border-[#D9E4EA] p-4">
          <h2 className="text-[15px] font-semibold text-[#14233D]">Review queue</h2>
          <p className="mt-1 text-[13px] text-[#4B5F7A]">Teachers review queued items before the hourly parent notification window.</p>
        </div>
        <div className="divide-y divide-[#D9E4EA]">
          {queue.map((item) => (
            <article key={item.id} className="p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-semibold text-[#14233D]">{item.title}</h3>
                  <p className="mt-1 text-[13px] text-[#4B5F7A]">{item.childNames.join(", ")} · {item.capturedAt}</p>
                </div>
                <StatusBadge tone={item.status === "published" ? "success" : "info"}>{item.status}</StatusBadge>
              </div>
              <p className="mt-3 text-[13px] leading-6 text-[#4B5F7A]">{item.note}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <StatusBadge>{item.category}</StatusBadge>
                <StatusBadge tone={item.track === "direct_message" ? "warning" : "neutral"}>{item.track.replaceAll("_", " ")}</StatusBadge>
              </div>
            </article>
          ))}
        </div>
        <div className="m-5 flex items-start gap-3 rounded-[var(--dashboard-control-radius)] bg-[#EEF5F8] p-4 text-[13px] leading-6 text-[#1E3C72]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
          Director read access is disclosed for safeguarding and school operations.
        </div>
      </section>
    </div>
    <ContentArchive items={getContentArchive()} />
    </div>
  );
}
