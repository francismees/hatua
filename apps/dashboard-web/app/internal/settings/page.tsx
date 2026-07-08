import { ShieldCheck } from "lucide-react";
import { StatusBadge } from "../../../components/status-badge";
import { internalSettings } from "../../../lib/operations-data";

export default function InternalSettingsPage() {
  return (
    <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
      <div className="border-b border-[#D9E4EA] p-4">
        <h2 className="text-[15px] font-semibold text-[#14233D]">Internal controls</h2>
        <p className="mt-1 text-[13px] text-[#4B5F7A]">Controls for billing support, impersonation, and access boundaries.</p>
      </div>
      <div className="divide-y divide-[#D9E4EA]">
        {internalSettings.map((setting) => (
          <article key={setting.label} className="grid gap-4 p-4 lg:grid-cols-[auto_1fr_auto] lg:items-center">
            <ShieldCheck className="h-5 w-5 text-[#1E3C72]" />
            <div><h3 className="font-semibold text-[#14233D]">{setting.label}</h3><p className="mt-1 text-[13px] text-[#4B5F7A]">{setting.detail}</p></div>
            <StatusBadge tone="info">{setting.value}</StatusBadge>
          </article>
        ))}
      </div>
    </section>
  );
}
