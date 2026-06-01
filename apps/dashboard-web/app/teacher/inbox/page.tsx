import { Inbox, MessageSquare } from "lucide-react";
import { MetricCard } from "../../../components/metric-card";
import { StatusBadge } from "../../../components/status-badge";
import { teacherInbox } from "../../../lib/operations-data";

export default function TeacherInboxPage() {
  const unread = teacherInbox.threads.filter((thread) => thread.status === "unread").length;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <MetricCard label="Threads" value={teacherInbox.threads.length} detail="Family and school conversations" icon={Inbox} />
        <MetricCard label="Unread" value={unread} detail="Needs teacher response" icon={MessageSquare} />
      </div>
      <section className="rounded-lg border border-[#D9E4EA] bg-white shadow-sm">
        <div className="border-b border-[#D9E4EA] p-5">
          <h2 className="text-lg font-semibold text-[#14233D]">Parent messages</h2>
          <p className="mt-1 text-sm text-[#4B5F7A]">Sensitive health, incident, and pickup messages stay out of the Feed.</p>
        </div>
        <div className="divide-y divide-[#D9E4EA]">
          {teacherInbox.threads.map((thread) => (
            <article key={`${thread.family}-${thread.subject}`} className="grid gap-4 p-5 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <h3 className="font-semibold text-[#14233D]">{thread.subject}</h3>
                <p className="mt-1 text-sm text-[#4B5F7A]">{thread.family} · {thread.child}</p>
                <p className="mt-3 text-sm leading-6 text-[#4B5F7A]">{thread.lastMessage}</p>
              </div>
              <StatusBadge tone={thread.status === "unread" ? "warning" : "success"}>{thread.status}</StatusBadge>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
