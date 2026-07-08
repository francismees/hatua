import { BarChart3, Heart, School, TrendingUp, Users } from "lucide-react";
import { ActionCard } from "../../components/action-card";
import { AttentionList } from "../../components/attention-list";
import { MetricCard } from "../../components/metric-card";
import { SetupChecklist } from "../../components/setup-checklist";
import { Sparkline } from "../../components/charts/sparkline";
import { getDirectorOverview } from "../../lib/director-data";
import { getContentTrend, getSatisfactionTrend, getMorningDigest } from "@hatua/demo-data";

export default async function DirectorPage() {
  const overview = await getDirectorOverview();
  const { school } = overview;
  const contentTrend = getContentTrend();
  const satisfaction = getSatisfactionTrend();
  const digest = getMorningDigest();

  const attentionItems = [
    ...overview.attentionItems,
    {
      title: "Baraka John and Zawadi Bakari have no content this week",
      detail: "Two children have no captured moments in the last seven days. Open Children and Families to follow up.",
      tone: "warning" as const,
      href: "/director/families"
    }
  ];

  return (
    <div className="space-y-4">
      <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-[#3B93B0]">Launch readiness</div>
            <h2 className="mt-1.5 text-[19px] font-semibold text-[#14233D]">
              {school.name.split(" ")[0]} is almost ready for its first parent cohort.
            </h2>
            <p className="mt-2 text-[13px] leading-[1.5] text-[#4B5F7A]">
              The school profile, class, teachers, children, and trial subscription records are seeded. The remaining launch-critical action is parent activation.
            </p>
          </div>
          <div className="rounded-[10px] bg-[#F7DBBC] p-3.5 text-[#1E3C72]">
            <div className="text-[12px] font-semibold">Pilot target</div>
            <div className="mt-0.5 text-[22px] font-bold leading-none">{school.familyCount} families</div>
            <div className="mt-1 text-[12px]">Validate invite → Feed → trial conversion</div>
          </div>
        </div>
      </section>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Content posted today"
          value={school.contentPostedToday}
          detail="Across published, queued, and direct-message tracks"
          icon={BarChart3}
        />
        <MetricCard
          label="Parent satisfaction"
          value={school.parentSatisfaction}
          detail={satisfaction.movementLabel}
          icon={Heart}
        />
        <MetricCard label="Attendance today" value={school.attendanceToday} detail="Across Sunflowers and Sunbeams" icon={Users} />
        <MetricCard
          label="Active subscriptions"
          value={school.activeSubscriptions}
          detail="Includes trial and active families"
          icon={School}
        />
      </div>

      {/* Posting trend + morning digest preview */}
      <div className="grid gap-4 xl:grid-cols-[1fr_1fr]">
        <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white p-4 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wide text-[#3B93B0]">Posting trend</div>
              <div className="mt-1 text-[19px] font-semibold text-[#14233D]">{contentTrend.todayLabel}</div>
            </div>
            <div className="flex items-center gap-1 text-[12px] font-semibold text-[#237A57]">
              <TrendingUp size={14} /> {contentTrend.movement}
            </div>
          </div>
          <div className="mt-3">
            <Sparkline data={contentTrend.points} width={280} height={54} />
          </div>
          <p className="mt-2 text-[12px] text-[#4B5F7A]">Last 14 days of moments posted across both classes.</p>
        </section>

        <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="text-[15px] font-semibold text-[#14233D]">Morning digest</div>
            <span className="rounded-full bg-[#EEF5F8] px-2.5 py-1 text-[11px] font-semibold text-[#3B93B0]">
              {digest.sentLabel}
            </span>
          </div>
          <dl className="mt-3 grid grid-cols-2 gap-2">
            {digest.metrics.map((m) => (
              <div key={m.label} className="rounded-[8px] bg-[#F8FAFC] p-2.5">
                <dt className="text-[11px] text-[#4B5F7A]">{m.label}</dt>
                <dd className="mt-0.5 text-[14px] font-semibold text-[#14233D]">{m.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-[#3B93B0]">Needs attention</div>
          <ul className="mt-1.5 space-y-1">
            {digest.attention.map((a) => (
              <li key={a} className="text-[12.5px] leading-[1.5] text-[#4B5F7A]">· {a}</li>
            ))}
          </ul>
        </section>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.35fr_0.9fr]">
        <SetupChecklist items={overview.setupItems} />
        <AttentionList items={attentionItems} />
      </div>

      <section className="grid gap-3 lg:grid-cols-3">
        {overview.launchCards.map((card) => (
          <ActionCard key={card.title} {...card} />
        ))}
      </section>
    </div>
  );
}
