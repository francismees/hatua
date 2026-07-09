"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import type { AttendanceWeek } from "@hatua/demo-data";

type Mark = "present" | "late" | "absent" | "none";
const CYCLE: Record<Mark, Mark> = { none: "present", present: "late", late: "absent", absent: "none" };
const STYLE: Record<Mark, string> = {
  present: "bg-[#E4F2EB] text-[#237A57]",
  late: "bg-[#FBF0DF] text-[#B7791F]",
  absent: "bg-[#FBEEE9] text-[#B42318]",
  none: "bg-[#F0F4F7] text-[#8296A8]"
};
const GLYPH: Record<Mark, string> = { present: "P", late: "L", absent: "A", none: "·" };

export function AttendanceGrid({ week }: { week: AttendanceWeek }) {
  const [rows, setRows] = useState(week.rows);

  const cycle = (ri: number, ci: number) =>
    setRows((s) => s.map((r, i) => (i === ri ? { ...r, marks: r.marks.map((m, j) => (j === ci ? CYCLE[m] : m)) } : r)));

  return (
    <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
      <div className="border-b border-[#E4ECF1] p-4">
        <h2 className="text-[15px] font-semibold text-[#14233D]">Attendance this week</h2>
        <p className="mt-0.5 text-[12.5px] text-[#4B5F7A]">Tap a cell to change it: present, late, absent, or clear.</p>
      </div>
      <div className="overflow-x-auto p-4">
        <table className="w-full min-w-[520px] border-collapse text-left">
          <thead>
            <tr className="text-[11px] uppercase tracking-wide text-[#4B5F7A]">
              <th className="pb-2 font-semibold">Child</th>
              {week.days.map((d) => (
                <th key={d} className="pb-2 text-center font-semibold">{d}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, ri) => (
              <tr key={r.child} className="border-t border-[#F0F4F7]">
                <td className="py-2 pr-3 text-[13px] font-semibold text-[#14233D]">{r.child}</td>
                {r.marks.map((m, ci) => (
                  <td key={ci} className="py-1.5 text-center">
                    <button
                      type="button"
                      onClick={() => cycle(ri, ci)}
                      aria-label={`${r.child} ${week.days[ci]}: ${m}`}
                      className={`hatua-focus mx-auto flex h-8 w-8 items-center justify-center rounded-full text-[12px] font-bold ${STYLE[m]}`}
                    >
                      {GLYPH[m]}
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mx-4 mb-4 flex items-start gap-2 rounded-[8px] bg-[#FBF0DF] p-3 text-[12.5px] text-[#B7791F]">
        <Info size={14} className="mt-0.5 shrink-0" /> {week.hint}
      </div>
    </section>
  );
}
