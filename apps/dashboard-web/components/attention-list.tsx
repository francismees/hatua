import Link from "next/link";

interface AttentionItem {
  title: string;
  detail: string;
  tone: "warning" | "info" | "success";
  href: string;
}

export function AttentionList({ items }: { items: readonly AttentionItem[] }) {
  return (
    <section className="rounded-lg border border-[#D9E4EA] bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-[#14233D]">Attention today</h2>
      <div className="mt-4 space-y-3">
        {items.map((item) => {
          const toneClass = {
            warning: "border-[#B7791F]/30 bg-[#F7DBBC]/60",
            info: "border-[#3B93B0]/25 bg-[#EEF5F8]",
            success: "border-[#237A57]/20 bg-[#237A57]/10"
          }[item.tone];

          return (
            <article key={item.title} className={`rounded-md border px-4 py-3 ${toneClass}`}>
              <h3 className="text-sm font-semibold text-[#14233D]">{item.title}</h3>
              <p className="mt-1 text-sm text-[#4B5F7A]">{item.detail}</p>
              <Link href={item.href} className="mt-2 inline-flex text-sm font-semibold text-[#1E3C72]">
                Review
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
