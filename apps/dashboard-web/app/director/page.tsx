import { BarChart3, Heart, School, Users } from "lucide-react";
import { ActionCard } from "../../components/action-card";
import { AttentionList } from "../../components/attention-list";
import { MetricCard } from "../../components/metric-card";
import { SetupChecklist } from "../../components/setup-checklist";
import { getDirectorOverview } from "../../lib/director-data";

export default async function DirectorPage() {
  const overview = await getDirectorOverview();
  const { school } = overview;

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
          detail="Seed placeholder for director health view"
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

      <div className="grid gap-4 xl:grid-cols-[1.35fr_0.9fr]">
        <SetupChecklist items={overview.setupItems} />
        <AttentionList items={overview.attentionItems} />
      </div>

      <section className="grid gap-3 lg:grid-cols-3">
        {overview.launchCards.map((card) => (
          <ActionCard key={card.title} {...card} />
        ))}
      </section>
    </div>
  );
}
