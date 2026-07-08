import Link from "next/link";

interface AttentionItem {
  title: string;
  detail: string;
  tone: "warning" | "info" | "success";
  href: string;
}

export function AttentionList({ items }: { items: readonly AttentionItem[] }) {
  return (
    <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white p-4 shadow-sm">
      <h2 className="text-[15px] font-semibold text-[#14233D]">Attention today</h2>
      <div className="mt-3 space-y-2.5">
        {items.map((item) => {
          const toneClass = {
            warning: "border-[#B7791F]/30 bg-[#F7DBBC]/60",
            info: "border-[#3B93B0]/25 bg-[#EEF5F8]",
            success: "border-[#237A57]/20 bg-[#237A57]/10"
          }[item.tone];

          return (
            <article key={item.title} className={`rounded-[10px] border px-3 py-2.5 ${toneClass}`}>
              <h3 className="text-[13px] font-semibold text-[#14233D]">{item.title}</h3>
              <p className="mt-0.5 text-[12.5px] text-[#4B5F7A]">{item.detail}</p>
              <Link href={item.href} className="mt-1.5 inline-flex text-[12.5px] font-semibold text-[#1E3C72]">
                Review
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
