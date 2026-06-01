import { CreditCard, RefreshCcw, ShieldCheck, Ticket } from "lucide-react";
import { MetricCard } from "../../components/metric-card";

export default function InternalPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-[#B42318]/20 bg-[#B42318]/10 p-4 text-sm text-[#7A271A]">
        <strong>Internal surface.</strong> This route is for Hatua staff only and supports parent Hatua subscription billing. It must never become a school tuition or bursar surface.
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Active subscriptions" value="2" detail="Pilot seed families" icon={CreditCard} />
        <MetricCard label="Failed payments today" value="0" detail="No support action needed" icon={RefreshCcw} />
        <MetricCard label="Open support tickets" value="0" detail="Billing queue is clear" icon={Ticket} />
        <MetricCard label="Impersonation sessions" value="0" detail="No active diagnostic sessions" icon={ShieldCheck} />
      </div>
    </div>
  );
}

