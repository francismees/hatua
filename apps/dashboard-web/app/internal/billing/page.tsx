import { CreditCard, RefreshCcw } from "lucide-react";
import { MetricCard } from "../../../components/metric-card";
import { StatusBadge } from "../../../components/status-badge";
import { internalBilling } from "../../../lib/operations-data";

export default function InternalBillingPage() {
  return (
    <div className="space-y-4">
      <div className="rounded-[var(--dashboard-card-radius)] border border-[#B42318]/20 bg-[#B42318]/10 p-4 text-[13px] text-[#7A271A]">
        Hatua internal billing supports parent Hatua subscriptions only. No school tuition, fee invoices, or bursar actions.
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <MetricCard label="Subscriptions" value={internalBilling.subscriptions.length} detail="Pilot billing records" icon={CreditCard} />
        <MetricCard label="Payment attempts" value={internalBilling.attempts.length} detail="Recent provider events" icon={RefreshCcw} />
      </div>
      <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
        <div className="border-b border-[#D9E4EA] p-4"><h2 className="text-[15px] font-semibold text-[#14233D]">Subscription support</h2></div>
        <div className="divide-y divide-[#D9E4EA]">
          {internalBilling.subscriptions.map((sub) => (
            <article key={`${sub.school}-${sub.family}`} className="grid gap-4 p-4 lg:grid-cols-[1fr_0.8fr_0.8fr_auto] lg:items-center">
              <div><h3 className="font-semibold text-[#14233D]">{sub.family}</h3><p className="mt-1 text-[13px] text-[#4B5F7A]">{sub.guardian}</p></div>
              <div className="text-[13px] text-[#4B5F7A]">{sub.school}</div>
              <div className="text-[13px] text-[#4B5F7A]">{sub.amount}<br />Next billing: {sub.nextBilling}</div>
              <StatusBadge tone={sub.status === "active" ? "success" : "info"}>{sub.status}</StatusBadge>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
