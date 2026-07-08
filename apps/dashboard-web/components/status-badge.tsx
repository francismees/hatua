import { cn } from "../lib/utils";

const tones = {
  success: "border-[#237A57]/20 bg-[#237A57]/10 text-[#237A57]",
  warning: "border-[#B7791F]/25 bg-[#F7DBBC] text-[#7A4A0C]",
  neutral: "border-[#D9E4EA] bg-[#F8FAFC] text-[#4B5F7A]",
  danger: "border-[#B42318]/20 bg-[#B42318]/10 text-[#B42318]",
  info: "border-[#3B93B0]/20 bg-[#EEF5F8] text-[#1E3C72]"
} as const;

export function StatusBadge({
  children,
  tone = "neutral"
}: {
  children: React.ReactNode;
  tone?: keyof typeof tones;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold",
        tones[tone]
      )}
    >
      {children}
    </span>
  );
}

