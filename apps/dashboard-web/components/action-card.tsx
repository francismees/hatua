import Link from "next/link";

export function ActionCard({
  title,
  body,
  action,
  href
}: {
  title: string;
  body: string;
  action: string;
  href: string;
}) {
  return (
    <article className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white p-4 shadow-sm">
      <h3 className="text-[13.5px] font-semibold text-[#14233D]">{title}</h3>
      <p className="mt-1.5 text-[12.5px] leading-[1.5] text-[#4B5F7A]">{body}</p>
      <Link
        href={href}
        className="hatua-focus mt-3.5 inline-flex rounded-[var(--dashboard-control-radius)] bg-[#3B93B0] px-3.5 py-1.5 text-[12.5px] font-semibold text-white transition hover:bg-[#2D7691]"
      >
        {action}
      </Link>
    </article>
  );
}

