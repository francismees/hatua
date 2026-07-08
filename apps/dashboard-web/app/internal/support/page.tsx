import { Ticket } from "lucide-react";
import { MetricCard } from "../../../components/metric-card";
import { StatusBadge } from "../../../components/status-badge";
import { internalSupport } from "../../../lib/operations-data";

export default function InternalSupportPage() {
  const open = internalSupport.filter((ticket) => ticket.status !== "resolved").length;
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <MetricCard label="Open tickets" value={open} detail="Needs Hatua support action" icon={Ticket} />
        <MetricCard label="Resolved" value={internalSupport.length - open} detail="Closed support cases" icon={Ticket} />
      </div>
      <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
        <div className="border-b border-[#D9E4EA] p-4"><h2 className="text-[15px] font-semibold text-[#14233D]">Support queue</h2></div>
        <div className="divide-y divide-[#D9E4EA]">
          {internalSupport.map((ticket) => (
            <article key={ticket.ticket} className="grid gap-4 p-4 lg:grid-cols-[1fr_0.8fr_auto] lg:items-center">
              <div><h3 className="font-semibold text-[#14233D]">{ticket.ticket} · {ticket.category}</h3><p className="mt-1 text-[13px] text-[#4B5F7A]">{ticket.summary}</p></div>
              <div className="text-[13px] text-[#4B5F7A]">{ticket.family}</div>
              <StatusBadge tone={ticket.status === "resolved" ? "success" : "warning"}>{ticket.status}</StatusBadge>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
