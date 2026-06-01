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
    <article className="rounded-lg border border-[#D9E4EA] bg-white p-5 shadow-sm">
      <h3 className="font-semibold text-[#14233D]">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#4B5F7A]">{body}</p>
      <Link
        href={href}
        className="hatua-focus mt-5 inline-flex rounded-md bg-[#1E3C72] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#18325F]"
      >
        {action}
      </Link>
    </article>
  );
}

