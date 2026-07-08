import Link from "next/link";
import { statusIcon } from "../lib/mock-data";

type SetupStatus = keyof typeof statusIcon | "blocked";

interface SetupItem {
  id: string;
  title: string;
  description: string;
  status: SetupStatus;
  time: string;
  href: string;
}

export function SetupChecklist({ items }: { items: readonly SetupItem[] }) {
  const completeCount = items.filter((item) => item.status === "complete").length;

  return (
    <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-[15px] font-semibold text-[#14233D]">Continue school setup</h2>
          <p className="mt-1 text-[12.5px] text-[#4B5F7A]">
            {completeCount} of {items.length} items complete. Finish the launch-critical items before inviting the next parent group.
          </p>
        </div>
        <div className="rounded-full bg-[#EEF5F8] px-2.5 py-0.5 text-[12px] font-semibold text-[#1E3C72]">
          {Math.round((completeCount / items.length) * 100)}%
        </div>
      </div>
      <div className="mt-3.5 h-1.5 rounded-full bg-[#EEF5F8]">
        <div
          className="h-1.5 rounded-full bg-[#3B93B0]"
          style={{ width: `${(completeCount / items.length) * 100}%` }}
        />
      </div>
      <div className="mt-3.5 divide-y divide-[#D9E4EA]">
        {items.map((item) => {
          const Icon = item.status === "blocked" ? statusIcon.attention : statusIcon[item.status];
          const tone =
            item.status === "complete"
              ? "text-[#237A57]"
              : item.status === "attention" || item.status === "blocked"
                ? "text-[#B7791F]"
                : "text-[#4B5F7A]";

          return (
            <div key={item.id} className="flex gap-2.5 py-3 first:pt-0 last:pb-0">
              <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${tone}`} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-[13px] font-semibold text-[#14233D]">{item.title}</h3>
                  <span className="text-[12px] text-[#4B5F7A]">{item.time}</span>
                </div>
                <p className="mt-0.5 text-[12.5px] text-[#4B5F7A]">{item.description}</p>
                <Link href={item.href} className="mt-1.5 inline-flex text-[12.5px] font-semibold text-[#1E3C72]">
                  Open
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
