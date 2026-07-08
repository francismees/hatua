import { BarChart3, Heart, Users } from "lucide-react";
import { MetricCard } from "../../../components/metric-card";
import { PrintButton } from "../../../components/print-button";
import { directorReports } from "../../../lib/operations-data";
import { getWeeklyDigest, getMonthlyComparisons } from "@hatua/demo-data";

export default function DirectorReportsPage() {
  const digest = getWeeklyDigest();
  const monthly = getMonthlyComparisons();

  return (
    <div className="space-y-4">
      {/* Weekly health digest */}
      <section className="dashboard-print-report rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-[#3B93B0]">Weekly health digest</div>
            <h2 className="mt-1 text-[19px] font-semibold text-[#14233D]">{digest.periodLabel}</h2>
          </div>
          <PrintButton />
        </div>

        {/* Section jump links */}
        <nav className="mt-4 flex flex-wrap gap-2">
          {digest.sections.map((s) => (
            <a
              key={s.key}
              href={`#report-${s.key}`}
              className="rounded-full border border-[#D9E4EA] px-3 py-1 text-[12px] font-semibold text-[#4B5F7A] transition hover:border-[#3B93B0] hover:text-[#3B93B0]"
            >
              {s.title}
            </a>
          ))}
        </nav>

        <div className="mt-4 space-y-3">
          {digest.sections.map((s) => (
            <article key={s.key} id={`report-${s.key}`} className="rounded-[var(--dashboard-control-radius)] bg-[#F8FAFC] p-4">
              <div className="flex items-baseline justify-between">
                <h3 className="text-[15px] font-semibold text-[#14233D]">{s.title}</h3>
              </div>
              <p className="mt-1 text-[13px] text-[#4B5F7A]">{s.summary}</p>
              <dl className="mt-3 grid gap-2 sm:grid-cols-3">
                {s.rows.map((r) => (
                  <div key={r.label} className="rounded-[8px] border border-[#E4ECF1] bg-white p-3">
                    <dt className="text-[11px] text-[#4B5F7A]">{r.label}</dt>
                    <dd className="mt-0.5 text-[15px] font-semibold text-[#14233D]">{r.value}</dd>
                    {r.delta ? <dd className="mt-0.5 text-[11.5px] font-semibold text-[#237A57]">{r.delta}</dd> : null}
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </section>

      {/* Monthly comparison */}
      <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white p-4 shadow-sm">
        <h2 className="text-[15px] font-semibold text-[#14233D]">This month versus last month</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left">
            <thead>
              <tr className="border-b border-[#E4ECF1] text-[11px] uppercase tracking-wide text-[#4B5F7A]">
                <th className="pb-2 font-semibold">Measure</th>
                <th className="pb-2 font-semibold">This month</th>
                <th className="pb-2 font-semibold">Last month</th>
                <th className="pb-2 font-semibold">Change</th>
              </tr>
            </thead>
            <tbody>
              {monthly.map((m) => (
                <tr key={m.label} className="border-b border-[#F0F4F7] last:border-0">
                  <td className="py-2.5 text-[13px] font-semibold text-[#14233D]">{m.label}</td>
                  <td className="py-2.5 text-[13px] text-[#4B5F7A]">{m.thisMonth}</td>
                  <td className="py-2.5 text-[13px] text-[#4B5F7A]">{m.lastMonth}</td>
                  <td className="py-2.5 text-[13px] font-semibold text-[#237A57]">{m.delta}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Trial conversion + content coverage (kept from the original) */}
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
