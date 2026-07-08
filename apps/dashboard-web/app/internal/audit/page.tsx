import { ShieldCheck } from "lucide-react";
import { MetricCard } from "../../../components/metric-card";
import { internalAudit } from "../../../lib/operations-data";

export default function InternalAuditPage() {
  return (
    <div className="space-y-4">
      <MetricCard label="Audit events" value={internalAudit.length} detail="Recent immutable operational events" icon={ShieldCheck} />
      <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
        <div className="border-b border-[#D9E4EA] p-4"><h2 className="text-[15px] font-semibold text-[#14233D]">Audit trail</h2></div>
        <div className="divide-y divide-[#D9E4EA]">
          {internalAudit.map((event) => (
            <article key={`${event.actor}-${event.time}`} className="grid gap-4 p-4 lg:grid-cols-[1fr_1fr_auto] lg:items-center">
              <div><h3 className="font-semibold text-[#14233D]">{event.action}</h3><p className="mt-1 text-[13px] text-[#4B5F7A]">Actor: {event.actor}</p></div>
              <div className="text-[13px] text-[#4B5F7A]">Target: {event.target}</div>
              <div className="text-[13px] font-semibold text-[#1E3C72]">{event.time}</div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
