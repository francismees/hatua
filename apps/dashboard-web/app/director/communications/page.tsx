import { MessageSquare, Send, Timer } from "lucide-react";
import { MetricCard } from "../../../components/metric-card";
import { StatusBadge } from "../../../components/status-badge";
import { directorCommunications } from "../../../lib/operations-data";

export default function DirectorCommunicationsPage() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard label="Sent today" value={directorCommunications.metrics.sentToday} detail="Announcements and invite nudges" icon={Send} />
        <MetricCard label="Delivery" value={directorCommunications.metrics.delivered} detail="WhatsApp/app delivery" icon={MessageSquare} />
        <MetricCard label="Pending" value={directorCommunications.metrics.pending} detail="Queued communication events" icon={Timer} />
      </div>
      <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
        <div className="border-b border-[#D9E4EA] p-4">
          <h2 className="text-[15px] font-semibold text-[#14233D]">School communications</h2>
          <p className="mt-1 text-[13px] text-[#4B5F7A]">Operational announcements and invitation nudges only. School fee messages are out of scope.</p>
        </div>
        <div className="divide-y divide-[#D9E4EA]">
          {directorCommunications.announcements.map((item) => (
            <article key={item.title} className="grid gap-4 p-4 lg:grid-cols-[1fr_0.7fr_auto] lg:items-center">
              <div>
                <h3 className="font-semibold text-[#14233D]">{item.title}</h3>
                <p className="mt-1 text-[13px] text-[#4B5F7A]">{item.body}</p>
              </div>
              <div className="text-[13px] text-[#4B5F7A]">{item.audience}<br />{item.channel} · {item.sendAt}</div>
              <StatusBadge tone={item.status === "scheduled" ? "info" : "warning"}>{item.status}</StatusBadge>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
