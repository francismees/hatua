import { ShieldAlert, ShieldCheck, UserCheck } from "lucide-react";
import { MetricCard } from "../../../components/metric-card";
import { StatusBadge } from "../../../components/status-badge";
import { directorSafeguarding } from "../../../lib/operations-data";

export default function DirectorSafeguardingPage() {
  return (
    <div className="space-y-4">
      <div className="rounded-[var(--dashboard-card-radius)] border border-[#3B93B0]/20 bg-[#EEF5F8] p-4 text-[13px] text-[#1E3C72]">
        Director read access exists for safeguarding and school operations. Sensitive items stay outside the parent Feed.
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard label="Sensitive threads" value={directorSafeguarding.metrics.openSensitiveThreads} detail="Open direct-message issues" icon={ShieldAlert} />
        <MetricCard label="Acknowledgements" value={directorSafeguarding.metrics.pendingAcknowledgements} detail="Pending parent acknowledgement" icon={ShieldCheck} />
        <MetricCard label="Pickup alerts" value={directorSafeguarding.metrics.pickupAlerts} detail="Active verification requests" icon={UserCheck} />
      </div>
      <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
        <div className="border-b border-[#D9E4EA] p-4">
          <h2 className="text-[15px] font-semibold text-[#14233D]">Safeguarding queue</h2>
        </div>
        <div className="divide-y divide-[#D9E4EA]">
          {directorSafeguarding.incidents.map((item) => (
            <article key={`${item.child}-${item.type}`} className="grid gap-4 p-4 lg:grid-cols-[1fr_0.8fr_auto] lg:items-center">
              <div>
                <h3 className="font-semibold text-[#14233D]">{item.child}</h3>
                <p className="mt-1 text-[13px] text-[#4B5F7A]">{item.detail}</p>
              </div>
              <div className="text-[13px] text-[#4B5F7A]">{item.type}<br />Owner: {item.owner}</div>
              <StatusBadge tone={item.status === "clear" || item.status === "acknowledged" ? "success" : "warning"}>{item.status}</StatusBadge>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
