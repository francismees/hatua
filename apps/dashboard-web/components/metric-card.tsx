import type { LucideIcon } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string | number;
  detail: string;
  icon: LucideIcon;
}

export function MetricCard({ label, value, detail, icon: Icon }: MetricCardProps) {
  return (
    <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[12.5px] font-medium text-[#4B5F7A]">{label}</div>
          <div className="mt-1.5 text-[length:var(--dashboard-font-kpi)] font-semibold leading-none text-[#14233D]">
            {value}
          </div>
        </div>
        <div className="rounded-[8px] bg-[#EEF5F8] p-1.5 text-[#1E3C72]">
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <p className="mt-2.5 text-[12px] text-[#4B5F7A]">{detail}</p>
    </section>
  );
}

