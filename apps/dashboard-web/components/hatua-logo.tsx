export function HatuaLogo({ label = "Hatua" }: { label?: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[linear-gradient(135deg,#1E3C72_0%,#3B93B0_100%)] text-sm font-bold text-white">
        H
      </div>
      <div>
        <div className="text-sm font-semibold text-[#14233D]">{label}</div>
        <div className="text-xs text-[#4B5F7A]">School life, clearly held</div>
      </div>
    </div>
  );
}

