import { CreditCard, RefreshCcw, School, ShieldCheck, Ticket } from "lucide-react";
import { MetricCard } from "../../components/metric-card";
import { internalOverview } from "../../lib/operations-data";

export default function InternalPage() {
  const { metrics, schools } = internalOverview;

  return (
    <div className="space-y-4">
      <div className="rounded-[var(--dashboard-card-radius)] border border-[#B42318]/20 bg-[#B42318]/10 p-4 text-[13px] text-[#7A271A]">
        <strong>Internal surface.</strong> This route is for Hatua staff only and supports parent Hatua subscription billing. It must never become a school tuition or bursar surface.
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Active subscriptions" value={metrics.activeSubscriptions} detail="Trial and paying families" icon={CreditCard} />
        <MetricCard label="Failed payments today" value={metrics.failedPaymentsToday} detail="No support action needed" icon={RefreshCcw} />
        <MetricCard label="Open support tickets" value={metrics.openSupportTickets} detail="Billing support queue" icon={Ticket} />
        <MetricCard label="Impersonation sessions" value={metrics.impersonationSessions} detail="No active diagnostic sessions" icon={ShieldCheck} />
      </div>
      <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
        <div className="border-b border-[#D9E4EA] p-4">
          <h2 className="text-[15px] font-semibold text-[#14233D]">Schools</h2>
          <p className="mt-1 text-[13px] text-[#4B5F7A]">All tenant schools visible to Hatua internal admin.</p>
        </div>
        <div className="divide-y divide-[#D9E4EA]">
          {schools.map((school) => (
            <article key={school.name} className="grid gap-4 p-4 lg:grid-cols-[auto_1fr_auto_auto] lg:items-center">
              <School className="h-5 w-5 text-[#1E3C72]" />
              <div>
                <h3 className="font-semibold text-[#14233D]">{school.name}</h3>
                <p className="mt-1 text-[13px] text-[#4B5F7A]">{school.location}</p>
              </div>
              <div className="text-[13px] text-[#4B5F7A]">{school.families} families</div>
              <div className="text-[13px] font-semibold text-[#1E3C72]">{school.status}</div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
