import { BarChart3, BookOpen, MessageSquare } from "lucide-react";
import { MetricCard } from "../../../components/metric-card";
import { ReportComposer } from "../../../components/teacher/report-composer";
import { teacherReports } from "../../../lib/operations-data";

export default function TeacherReportsPage() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        {teacherReports.weekly.map((item, index) => (
          <MetricCard key={item.label} label={item.label} value={item.value} detail={item.detail} icon={index === 0 ? BookOpen : index === 1 ? BarChart3 : MessageSquare} />
        ))}
      </div>

      <ReportComposer />

      <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white p-4 shadow-sm">
        <h2 className="text-[15px] font-semibold text-[#14233D]">Development category mix</h2>
        <div className="mt-4 space-y-3">
          {teacherReports.categories.map((category) => (
            <div key={category.label} className="flex items-center justify-between rounded-[var(--dashboard-control-radius)] bg-[#F8FAFC] p-4">
              <span className="text-[13px] font-semibold text-[#14233D]">{category.label}</span>
              <span className="text-[13px] font-semibold text-[#1E3C72]">{category.value}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
