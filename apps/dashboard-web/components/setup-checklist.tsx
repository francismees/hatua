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
    <section className="rounded-lg border border-[#D9E4EA] bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-[#14233D]">Continue school setup</h2>
          <p className="mt-1 text-sm text-[#4B5F7A]">
            {completeCount} of {items.length} items complete. Finish the launch-critical items before inviting the next parent group.
          </p>
        </div>
        <div className="rounded-full bg-[#EEF5F8] px-3 py-1 text-sm font-semibold text-[#1E3C72]">
          {Math.round((completeCount / items.length) * 100)}%
        </div>
      </div>
      <div className="mt-5 h-2 rounded-full bg-[#EEF5F8]">
        <div
          className="h-2 rounded-full bg-[#3B93B0]"
          style={{ width: `${(completeCount / items.length) * 100}%` }}
        />
      </div>
      <div className="mt-5 divide-y divide-[#D9E4EA]">
        {items.map((item) => {
          const Icon = item.status === "blocked" ? statusIcon.attention : statusIcon[item.status];
          const tone =
            item.status === "complete"
              ? "text-[#237A57]"
              : item.status === "attention" || item.status === "blocked"
                ? "text-[#B7791F]"
                : "text-[#4B5F7A]";

          return (
            <div key={item.id} className="flex gap-3 py-4 first:pt-0 last:pb-0">
              <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${tone}`} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="font-semibold text-[#14233D]">{item.title}</h3>
                  <span className="text-sm text-[#4B5F7A]">{item.time}</span>
                </div>
                <p className="mt-1 text-sm text-[#4B5F7A]">{item.description}</p>
                <Link href={item.href} className="mt-2 inline-flex text-sm font-semibold text-[#1E3C72]">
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
