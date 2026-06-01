import { Send, ShieldAlert } from "lucide-react";
import { StatusBadge } from "../../../components/status-badge";
import { captureObservationAction } from "../actions";
import { getTeacherQueue, getTeacherRoster } from "../../../lib/teacher-data";

export default function TeacherContentPage() {
  const roster = getTeacherRoster();
  const queue = getTeacherQueue();

  return (
    <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <section className="rounded-lg border border-[#D9E4EA] bg-white shadow-sm">
        <div className="border-b border-[#D9E4EA] p-5">
          <h2 className="text-lg font-semibold text-[#14233D]">Capture observation</h2>
          <p className="mt-1 text-sm text-[#4B5F7A]">Fast text capture for the teacher web surface. Mobile will add camera, voice, and offline queue.</p>
        </div>
        <form action={captureObservationAction} className="space-y-5 p-5">
          <label className="block">
            <span className="text-sm font-semibold text-[#14233D]">Children</span>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {roster.map((child) => (
                <label key={child.id} className="flex items-center gap-2 rounded-md border border-[#D9E4EA] px-3 py-2 text-sm text-[#14233D]">
                  <input name="childId" type="checkbox" value={child.id} className="h-4 w-4 accent-[#1E3C72]" />
                  {child.name}
                </label>
              ))}
            </div>
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-[#14233D]">Title</span>
            <input name="title" required placeholder="Aisha counted independently" className="hatua-focus mt-2 w-full rounded-md border border-[#D9E4EA] px-3 py-2.5 text-sm text-[#14233D]" />
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-[#14233D]">Observation</span>
            <textarea name="note" required rows={5} placeholder="Write what happened, what the child tried, and why it matters." className="hatua-focus mt-2 w-full rounded-md border border-[#D9E4EA] px-3 py-2.5 text-sm leading-6 text-[#14233D]" />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-semibold text-[#14233D]">Development category</span>
              <select name="category" required className="hatua-focus mt-2 w-full rounded-md border border-[#D9E4EA] bg-white px-3 py-2.5 text-sm text-[#14233D]">
                <option value="numeracy_and_reasoning">Numeracy and reasoning</option>
                <option value="language_and_literacy">Language and literacy</option>
                <option value="kindness">Kindness</option>
                <option value="creative_expression">Creative expression</option>
                <option value="motor_skills">Motor skills</option>
              </select>
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-[#14233D]">Publish track</span>
              <select name="publishTrack" required className="hatua-focus mt-2 w-full rounded-md border border-[#D9E4EA] bg-white px-3 py-2.5 text-sm text-[#14233D]">
                <option value="hourly_queue">Hourly queue</option>
                <option value="publish_now_to_feed">Publish now to Feed</option>
                <option value="direct_message">Direct message</option>
              </select>
            </label>
          </div>

          <div className="rounded-md bg-[#F7DBBC] p-4 text-sm leading-6 text-[#7A4A0C]">
            <strong>Safeguarding rule:</strong> health concerns, incidents, and pickup issues must use direct message, not parent Feed.
          </div>

          <button className="hatua-focus inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#1E3C72] px-4 py-2.5 text-sm font-semibold text-white">
            <Send className="h-4 w-4" />
            Save content item
          </button>
        </form>
      </section>

      <section className="rounded-lg border border-[#D9E4EA] bg-white shadow-sm">
        <div className="border-b border-[#D9E4EA] p-5">
          <h2 className="text-lg font-semibold text-[#14233D]">Review queue</h2>
          <p className="mt-1 text-sm text-[#4B5F7A]">Teachers review queued items before the hourly parent notification window.</p>
        </div>
        <div className="divide-y divide-[#D9E4EA]">
          {queue.map((item) => (
            <article key={item.id} className="p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-semibold text-[#14233D]">{item.title}</h3>
                  <p className="mt-1 text-sm text-[#4B5F7A]">{item.childNames.join(", ")} · {item.capturedAt}</p>
                </div>
                <StatusBadge tone={item.status === "published" ? "success" : "info"}>{item.status}</StatusBadge>
              </div>
              <p className="mt-3 text-sm leading-6 text-[#4B5F7A]">{item.note}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <StatusBadge>{item.category}</StatusBadge>
                <StatusBadge tone={item.track === "direct_message" ? "warning" : "neutral"}>{item.track.replaceAll("_", " ")}</StatusBadge>
              </div>
            </article>
          ))}
        </div>
        <div className="m-5 flex items-start gap-3 rounded-md bg-[#EEF5F8] p-4 text-sm leading-6 text-[#1E3C72]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
          Director read access is disclosed for safeguarding and school operations.
        </div>
      </section>
    </div>
  );
}
