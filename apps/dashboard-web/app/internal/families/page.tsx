import { Users } from "lucide-react";
import { MetricCard } from "../../../components/metric-card";
import { StatusBadge } from "../../../components/status-badge";
import { internalFamilies } from "../../../lib/operations-data";

export default function InternalFamiliesPage() {
  return (
    <div className="space-y-4">
      <MetricCard label="Families" value={internalFamilies.length} detail="Visible for billing support context" icon={Users} />
      <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
        <div className="border-b border-[#D9E4EA] p-4">
          <h2 className="text-[15px] font-semibold text-[#14233D]">Family lookup</h2>
          <p className="mt-1 text-[13px] text-[#4B5F7A]">Internal users get billing context, not casual access to child Feed content.</p>
        </div>
        <div className="divide-y divide-[#D9E4EA]">
          {internalFamilies.map((family) => (
            <article key={family.family} className="grid gap-4 p-4 lg:grid-cols-[1fr_1fr_auto] lg:items-center">
              <div><h3 className="font-semibold text-[#14233D]">{family.family}</h3><p className="mt-1 text-[13px] text-[#4B5F7A]">{family.guardian}</p></div>
              <div className="text-[13px] text-[#4B5F7A]">{family.childContext}<br />{family.billing}</div>
              <StatusBadge tone="info">{family.boundary}</StatusBadge>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
