import type { LucideIcon } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string | number;
  detail: string;
  icon: LucideIcon;
}

export function MetricCard({ label, value, detail, icon: Icon }: MetricCardProps) {
  return (
    <section className="rounded-lg border border-[#D9E4EA] bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm font-medium text-[#4B5F7A]">{label}</div>
          <div className="mt-2 text-3xl font-semibold text-[#14233D]">{value}</div>
        </div>
        <div className="rounded-md bg-[#EEF5F8] p-2 text-[#1E3C72]">
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <p className="mt-3 text-sm text-[#4B5F7A]">{detail}</p>
    </section>
  );
}

