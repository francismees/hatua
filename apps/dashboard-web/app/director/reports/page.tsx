import { BarChart3, Heart, Users } from "lucide-react";
import { MetricCard } from "../../../components/metric-card";
import { directorReports } from "../../../lib/operations-data";

export default function DirectorReportsPage() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        {directorReports.conversion.map((item, index) => (
          <MetricCard key={item.label} label={item.label} value={item.value} detail={item.detail} icon={index === 0 ? Heart : index === 1 ? BarChart3 : Users} />
        ))}
      </div>
      <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white p-4 shadow-sm">
        <h2 className="text-[15px] font-semibold text-[#14233D]">Content coverage</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {directorReports.contentCoverage.map((item) => (
            <article key={item.label} className="rounded-[var(--dashboard-control-radius)] bg-[#F8FAFC] p-4">
              <div className="text-[13px] font-semibold text-[#4B5F7A]">{item.label}</div>
              <div className="mt-2 text-[17px] font-semibold text-[#14233D]">{item.value}</div>
              <p className="mt-1 text-[13px] text-[#4B5F7A]">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
