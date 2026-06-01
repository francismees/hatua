import { ClipboardList, ShieldCheck } from "lucide-react";
import { StatusBadge } from "../../../components/status-badge";
import { directorSettings } from "../../../lib/operations-data";

export default function DirectorSettingsPage() {
  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
      <section className="rounded-lg border border-[#D9E4EA] bg-white shadow-sm">
        <div className="border-b border-[#D9E4EA] p-5">
          <h2 className="text-lg font-semibold text-[#14233D]">School settings</h2>
        </div>
        <div className="divide-y divide-[#D9E4EA]">
          {directorSettings.school.map((item) => (
            <article key={item.label} className="p-5">
              <div className="text-sm font-semibold text-[#4B5F7A]">{item.label}</div>
              <div className="mt-1 text-lg font-semibold text-[#14233D]">{item.value}</div>
              <p className="mt-1 text-sm text-[#4B5F7A]">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="rounded-lg border border-[#D9E4EA] bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2 text-lg font-semibold text-[#14233D]">
          <ShieldCheck className="h-5 w-5 text-[#1E3C72]" />
          Launch controls
        </div>
        <div className="mt-4 space-y-3">
          {directorSettings.launchControls.map((control) => (
            <div key={control} className="flex gap-3 rounded-md bg-[#F8FAFC] p-3 text-sm text-[#4B5F7A]">
              <ClipboardList className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3C72]" />
              {control}
            </div>
          ))}
        </div>
        <div className="mt-5"><StatusBadge tone="success">V1 boundary enforced</StatusBadge></div>
      </section>
    </div>
  );
}
