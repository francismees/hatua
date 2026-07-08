"use client";

import { useState } from "react";
import { UserCog } from "lucide-react";
import type { ClassDetail } from "@hatua/demo-data";
import { SegmentBar } from "../charts/segment-bar";
import { Sparkline } from "../charts/sparkline";

export function ClassDetailPanel({ classes }: { classes: ClassDetail[] }) {
  const [id, setId] = useState(classes[0]?.id ?? "");
  const detail = classes.find((c) => c.id === id) ?? classes[0];
  if (!detail) return null;

  return (
    <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4ECF1] p-4">
        <h2 className="text-[15px] font-semibold text-[#14233D]">Class detail</h2>
        <div className="flex gap-1">
          {classes.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setId(c.id)}
              className={`hatua-focus rounded-[var(--dashboard-control-radius)] px-3 py-1.5 text-[13px] font-semibold transition ${
                c.id === id ? "bg-[#3B93B0] text-white" : "text-[#4B5F7A] hover:bg-[#F0F4F7]"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 p-4 lg:grid-cols-2">
        {/* Roster + team */}
        <div className="space-y-4">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-[#3B93B0]">Teaching team</div>
            <ul className="mt-1.5 space-y-1">
              {detail.team.map((m) => (
                <li key={m.name} className="text-[13px] text-[#14233D]"><span className="font-semibold">{m.name}</span> · {m.role}</li>
              ))}
            </ul>
            {detail.handOverHistory.length > 0 ? (
              <div className="mt-2 space-y-1">
                {detail.handOverHistory.map((h, i) => (
                  <div key={i} className="flex items-start gap-1.5 text-[12px] text-[#4B5F7A]">
                    <UserCog size={12} className="mt-0.5 shrink-0" /> {h.time}: {h.from} → {h.to} ({h.note})
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-[#3B93B0]">Roster</div>
            <ul className="mt-1.5 divide-y divide-[#F0F4F7]">
              {detail.roster.map((r) => (
                <li key={r.name} className="flex items-center justify-between py-1.5 text-[13px]">
                  <span className="text-[#14233D]">{r.name}</span>
                  <span className="text-[#4B5F7A]">{r.attendance} · {r.contentToday} today</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-[#3B93B0]">Lesson plan (read-only)</div>
            <ul className="mt-1.5 space-y-1">
              {detail.lessonPlan.map((b) => (
                <li key={b.time} className="text-[12.5px] text-[#4B5F7A]"><span className="font-semibold text-[#14233D]">{b.time}</span> {b.title} · {b.focus}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Charts + engagement + incidents */}
        <div className="space-y-4">
          <div className="rounded-[var(--dashboard-control-radius)] bg-[#F8FAFC] p-3">
            <div className="text-[12.5px] font-semibold text-[#14233D]">Content output this month</div>
            <div className="mt-2">
              <SegmentBar segments={detail.contentByType} />
            </div>
          </div>

          <div className="rounded-[var(--dashboard-control-radius)] bg-[#F8FAFC] p-3">
            <div className="text-[12.5px] font-semibold text-[#14233D]">Parent engagement</div>
            <div className="mt-1 text-[13px] text-[#4B5F7A]">{detail.engagement.opened} · {detail.engagement.reacted}</div>
          </div>

          <div className="rounded-[var(--dashboard-control-radius)] bg-[#F8FAFC] p-3">
            <div className="flex items-center justify-between">
              <span className="text-[12.5px] font-semibold text-[#14233D]">Satisfaction trend</span>
            </div>
            <div className="mt-2"><Sparkline data={detail.satisfactionTrend} width={240} height={40} domain={[4, 5]} /></div>
          </div>

          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-[#3B93B0]">Incidents this term</div>
            {detail.incidents.length === 0 ? (
              <p className="mt-1.5 text-[13px] text-[#4B5F7A]">No incidents this term.</p>
            ) : (
              <ul className="mt-1.5 space-y-1">
                {detail.incidents.map((inc, i) => (
                  <li key={i} className="flex items-center justify-between text-[13px]">
                    <span className="text-[#14233D]">{inc.child} · {inc.type}</span>
                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${inc.status === "acknowledged" ? "bg-[#E4F2EB] text-[#237A57]" : "bg-[#FBF0DF] text-[#B7791F]"}`}>
                      {inc.status === "acknowledged" ? "Acknowledged" : "Awaiting"}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
