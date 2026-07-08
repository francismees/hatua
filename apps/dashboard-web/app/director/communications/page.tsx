import { MessageSquare, Send, Timer } from "lucide-react";
import { MetricCard } from "../../../components/metric-card";
import { StatusBadge } from "../../../components/status-badge";
import { CommunicationsPanel } from "../../../components/live/communications-panel";
import { directorCommunications } from "../../../lib/operations-data";
import { getApprovalQueue } from "@hatua/demo-data";

export default function DirectorCommunicationsPage() {
  const queue = getApprovalQueue();
  const ackRates = ["94%", "88%", "76%", "100%"];
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard label="Sent today" value={directorCommunications.metrics.sentToday} detail="Announcements and invite nudges" icon={Send} />
        <MetricCard label="Delivery" value={directorCommunications.metrics.delivered} detail="WhatsApp and app delivery" icon={MessageSquare} />
        <MetricCard label="Awaiting approval" value={queue.length} detail="Teacher messages need sign-off" icon={Timer} />
      </div>

      <CommunicationsPanel queue={queue} />

      <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
        <div className="border-b border-[#D9E4EA] p-4">
          <h2 className="text-[15px] font-semibold text-[#14233D]">Sent and scheduled</h2>
          <p className="mt-1 text-[13px] text-[#4B5F7A]">Operational announcements and invitation nudges only. Hatua never handles school fees.</p>
        </div>
        <div className="divide-y divide-[#D9E4EA]">
          {directorCommunications.announcements.map((item, i) => (
            <article key={item.title} className="grid gap-4 p-4 lg:grid-cols-[1fr_0.7fr_auto] lg:items-center">
              <div>
                <h3 className="font-semibold text-[#14233D]">{item.title}</h3>
                <p className="mt-1 text-[13px] text-[#4B5F7A]">{item.body}</p>
              </div>
              <div className="text-[13px] text-[#4B5F7A]">{item.audience}<br />{item.channel} · {item.sendAt}</div>
              <div className="flex flex-col items-start gap-1.5 lg:items-end">
                <StatusBadge tone={item.status === "scheduled" ? "info" : "warning"}>{item.status}</StatusBadge>
                <span className="text-[11.5px] text-[#4B5F7A]">{ackRates[i % ackRates.length]} acknowledged</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
