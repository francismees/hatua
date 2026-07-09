"use client";

import { useState } from "react";
import { Check, Copy, FileText, Minus, Plus, Send, Star } from "lucide-react";
import type { LessonTemplate, LessonWeekDay, TeacherHomeworkAssignment } from "@hatua/demo-data";

type Tab = "week" | "templates" | "homework";

export function LessonPlanner({
  week,
  templates,
  homework
}: {
  week: LessonWeekDay[];
  templates: LessonTemplate[];
  homework: TeacherHomeworkAssignment[];
}) {
  const [tab, setTab] = useState<Tab>("week");
  const [published, setPublished] = useState(false);

  // Templates state
  const [tpls, setTpls] = useState(templates);
  const [editing, setEditing] = useState<string | null>(null);

  // Homework composer
  const [hwTitle, setHwTitle] = useState("");
  const [hwInstructions, setHwInstructions] = useState("");
  const [hwDue, setHwDue] = useState("Tomorrow");
  const [assigned, setAssigned] = useState<{ title: string } | null>(null);
  const [list, setList] = useState(homework);

  const editingTpl = tpls.find((t) => t.id === editing) ?? null;

  const shiftTime = (time: string, delta: number) => {
    const [h, m] = time.split(":").map((n) => parseInt(n, 10));
    let total = (h * 60 + m + delta + 24 * 60) % (24 * 60);
    return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
  };

  return (
    <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4ECF1] p-3">
        <div className="flex gap-1">
          {([
            ["week", "This week"],
            ["templates", "Templates"],
            ["homework", "Homework"]
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`hatua-focus rounded-[var(--dashboard-control-radius)] px-3 py-1.5 text-[13px] font-semibold transition ${
                tab === key ? "bg-[#3B93B0] text-white" : "text-[#4B5F7A] hover:bg-[#F0F4F7]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        {tab === "week" ? (
          published ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E4F2EB] px-3 py-1 text-[12px] font-semibold text-[#237A57]">
              <Check size={13} /> Week published to parents
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setPublished(true)}
              className="hatua-focus inline-flex items-center gap-2 rounded-[var(--dashboard-control-radius)] bg-[#3B93B0] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#2D7691]"
            >
              <Send size={14} /> Publish week
            </button>
          )
        ) : null}
      </div>

      <div className="p-4">
        {/* THIS WEEK */}
        {tab === "week" ? (
          <div className="overflow-x-auto">
            <div className="grid min-w-[820px] grid-cols-5 gap-3">
              {week.map((d) => (
                <div key={d.day} className={`rounded-[var(--dashboard-control-radius)] border p-2 ${d.isToday ? "border-[#3B93B0] bg-[#EEF5F8]" : "border-[#E4ECF1] bg-white"}`}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[13px] font-semibold text-[#14233D]">{d.label}</span>
                    {d.isToday ? <span className="rounded-full bg-[#3B93B0] px-2 py-0.5 text-[10px] font-semibold text-white">Today</span> : null}
                  </div>
                  <div className="space-y-1.5">
                    {d.blocks.map((b, i) => (
                      <div key={i} className="rounded-[6px] bg-white p-2 shadow-sm">
                        <div className="text-[11px] font-semibold text-[#3B93B0]">{b.time}</div>
                        <div className="text-[12.5px] font-semibold text-[#14233D]">{b.title}</div>
                        <div className="text-[11px] text-[#4B5F7A]">{b.focus}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* TEMPLATES */}
        {tab === "templates" ? (
          editingTpl ? (
            <div>
              <button type="button" onClick={() => setEditing(null)} className="hatua-focus text-[13px] font-semibold text-[#3B93B0]">← Back to templates</button>
              <div className="mt-2 text-[15px] font-semibold text-[#14233D]">{editingTpl.name}</div>
              <div className="mt-3 space-y-2">
                {editingTpl.blocks.map((b, i) => (
                  <div key={i} className="flex items-center gap-3 rounded-[var(--dashboard-control-radius)] bg-[#F8FAFC] p-2.5">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        aria-label="Earlier"
                        onClick={() => setTpls((s) => s.map((t) => t.id === editingTpl.id ? { ...t, blocks: t.blocks.map((bl, bi) => bi === i ? { ...bl, time: shiftTime(bl.time, -30) } : bl) } : t))}
                        className="hatua-focus flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#4B5F7A]"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-10 text-center text-[12.5px] font-semibold text-[#14233D]">{b.time}</span>
                      <button
                        type="button"
                        aria-label="Later"
                        onClick={() => setTpls((s) => s.map((t) => t.id === editingTpl.id ? { ...t, blocks: t.blocks.map((bl, bi) => bi === i ? { ...bl, time: shiftTime(bl.time, 30) } : bl) } : t))}
                        className="hatua-focus flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#4B5F7A]"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <div>
                      <div className="text-[13px] font-semibold text-[#14233D]">{b.title}</div>
                      <div className="text-[11.5px] text-[#4B5F7A]">{b.focus}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-[#F0F4F7]">
              {tpls.map((t) => (
                <li key={t.id} className="flex items-center gap-3 py-3">
                  <FileText size={16} className="text-[#3B93B0]" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[#14233D]">
                      {t.name}
                      {t.isDefault ? <span className="rounded-full bg-[#EEF5F8] px-2 py-0.5 text-[10px] font-semibold text-[#3B93B0]">Default</span> : null}
                    </div>
                    <div className="text-[11.5px] text-[#4B5F7A]">{t.blocks.length} activities</div>
                  </div>
                  <div className="flex gap-1">
                    <button type="button" onClick={() => setEditing(t.id)} className="hatua-focus rounded-[6px] px-2 py-1 text-[12px] font-semibold text-[#4B5F7A] hover:bg-[#F0F4F7]">Edit</button>
                    <button
                      type="button"
                      onClick={() => setTpls((s) => [...s, { ...t, id: `${t.id}-copy-${s.length}`, name: `${t.name} (copy)`, isDefault: false }])}
                      className="hatua-focus inline-flex items-center gap-1 rounded-[6px] px-2 py-1 text-[12px] font-semibold text-[#4B5F7A] hover:bg-[#F0F4F7]"
                    >
                      <Copy size={12} /> Duplicate
                    </button>
                    {!t.isDefault ? (
                      <button
                        type="button"
                        onClick={() => setTpls((s) => s.map((x) => ({ ...x, isDefault: x.id === t.id })))}
                        className="hatua-focus inline-flex items-center gap-1 rounded-[6px] px-2 py-1 text-[12px] font-semibold text-[#3B93B0] hover:bg-[#EEF5F8]"
                      >
                        <Star size={12} /> Set default
                      </button>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          )
        ) : null}

        {/* HOMEWORK */}
        {tab === "homework" ? (
          <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
            <div>
              <h3 className="text-[14px] font-semibold text-[#14233D]">Assign homework</h3>
              <p className="mt-0.5 text-[12.5px] text-[#4B5F7A]">Goes to every family in the class.</p>
              {assigned ? (
                <div className="mt-3 flex items-center gap-2 rounded-[8px] bg-[#E4F2EB] p-3 text-[13px] font-semibold text-[#237A57]">
                  <Check size={15} /> “{assigned.title}” assigned to all Sunflowers families.
                </div>
              ) : (
                <div className="mt-3 space-y-2">
                  <input value={hwTitle} onChange={(e) => setHwTitle(e.target.value)} placeholder="Title" className="hatua-focus w-full rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] px-3 py-2 text-[13px]" />
                  <textarea value={hwInstructions} onChange={(e) => setHwInstructions(e.target.value)} placeholder="Instructions for families" className="hatua-focus min-h-[72px] w-full rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] p-3 text-[13px]" />
                  <input value={hwDue} onChange={(e) => setHwDue(e.target.value)} placeholder="Due" className="hatua-focus w-full rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] px-3 py-2 text-[13px]" />
                  <button
                    type="button"
                    onClick={() => {
                      if (!hwTitle.trim()) return;
                      setList((l) => [{ id: `hw-${l.length}`, title: hwTitle.trim(), instructions: hwInstructions.trim(), dueLabel: hwDue, assignedAt: "Just now", families: list[0]?.families.map((f) => ({ ...f, done: false })) ?? [] }, ...l]);
                      setAssigned({ title: hwTitle.trim() });
                    }}
                    className="hatua-focus inline-flex items-center gap-2 rounded-[var(--dashboard-control-radius)] bg-[#3B93B0] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#2D7691]"
                  >
                    <Send size={14} /> Assign to class
                  </button>
                </div>
              )}
            </div>
            <div>
              <h3 className="text-[14px] font-semibold text-[#14233D]">Assignments</h3>
              <div className="mt-3 space-y-3">
                {list.map((hw) => {
                  const done = hw.families.filter((f) => f.done).length;
                  return (
                    <div key={hw.id} className="rounded-[var(--dashboard-control-radius)] bg-[#F8FAFC] p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[13.5px] font-semibold text-[#14233D]">{hw.title}</span>
                        <span className="text-[11.5px] font-semibold text-[#3B93B0]">{done} of {hw.families.length} done</span>
                      </div>
                      <div className="mt-1 text-[11.5px] text-[#4B5F7A]">{hw.dueLabel} · set {hw.assignedAt}</div>
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {hw.families.map((f) => (
                          <li key={f.child} className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${f.done ? "bg-[#E4F2EB] text-[#237A57]" : "bg-[#F0F4F7] text-[#4B5F7A]"}`}>
                            {f.child.split(" ")[0]}{f.done ? " ✓" : ""}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
