"use client";

import { useState } from "react";
import { Clock, KeyRound, RefreshCw, Repeat, Smartphone, UserCog, X } from "lucide-react";
import type { TeacherPerformance } from "@hatua/demo-data";
import { MiniBars } from "../charts/mini-bars";

interface TeacherRow {
  id: string;
  name: string;
  role: string;
  classAssignments: string[];
  lastActive: string;
}

type ActionKey = "role" | "reassign" | "revoke" | "deactivate";

const ACTIONS: {
  key: ActionKey;
  label: string;
  danger?: boolean;
  title: string;
  body: string;
  confirmLabel: string;
  done: string;
}[] = [
  {
    key: "role",
    label: "Change role",
    title: "Change role",
    body: "Changing this teacher's role updates what they can see and do across the school. They keep all of their existing content attribution.",
    confirmLabel: "Update role",
    done: "Role updated. The teacher will see their new permissions on next sign-in."
  },
  {
    key: "reassign",
    label: "Reassign class",
    title: "Reassign class",
    body: "Moving this teacher to another class keeps their posting history intact and re-points new content to the new class.",
    confirmLabel: "Reassign",
    done: "Class reassigned. Existing content stays attributed to the original class."
  },
  {
    key: "revoke",
    label: "Revoke session",
    danger: true,
    title: "Revoke active session",
    body: "This signs the teacher out of every device immediately. They will need a fresh one-time code to sign back in. Use this if a device is lost or shared insecurely.",
    confirmLabel: "Revoke and require fresh OTP",
    done: "All sessions revoked. A fresh one-time code is now required to sign in."
  },
  {
    key: "deactivate",
    label: "Deactivate",
    danger: true,
    title: "Deactivate teacher",
    body: "Deactivating removes access but preserves every moment they posted, with their name still attached, so the children's history stays complete.",
    confirmLabel: "Deactivate teacher",
    done: "Teacher deactivated. All of their content attribution is preserved."
  }
];

export function TeacherDetail({
  teachers,
  performance
}: {
  teachers: TeacherRow[];
  performance: Record<string, TeacherPerformance>;
}) {
  const managed = teachers.filter((t) => performance[t.id]);
  const [selectedId, setSelectedId] = useState<string>(managed[0]?.id ?? "");
  const [action, setAction] = useState<ActionKey | null>(null);
  const [done, setDone] = useState<Record<string, string>>({});

  const teacher = managed.find((t) => t.id === selectedId);
  const perf = teacher ? performance[teacher.id] : null;
  const activeAction = ACTIONS.find((a) => a.key === action) ?? null;

  if (!teacher || !perf) return null;

  return (
    <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
      <div className="border-b border-[#E4ECF1] p-4">
        <h2 className="text-[15px] font-semibold text-[#14233D]">Teacher detail</h2>
        <p className="mt-0.5 text-[12.5px] text-[#4B5F7A]">Posting frequency, satisfaction, and management actions.</p>
      </div>
      <div className="grid gap-0 lg:grid-cols-[240px_1fr]">
        {/* Selector */}
        <div className="border-b border-[#E4ECF1] p-2 lg:border-b-0 lg:border-r">
          {managed.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => { setSelectedId(t.id); setAction(null); }}
              className={`hatua-focus mb-1 flex w-full flex-col rounded-[var(--dashboard-control-radius)] px-3 py-2 text-left transition ${
                t.id === selectedId ? "bg-[#EEF5F8]" : "hover:bg-[#F0F4F7]"
              }`}
            >
              <span className="text-[13.5px] font-semibold text-[#14233D]">{t.name}</span>
              <span className="text-[12px] text-[#4B5F7A]">{t.role}</span>
            </button>
          ))}
        </div>

        {/* Detail */}
        <div className="p-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="text-[16px] font-semibold text-[#14233D]">{teacher.name}</div>
              <div className="text-[12.5px] text-[#4B5F7A]">{perf.role} · {perf.classAssignments.join(", ")}</div>
            </div>
            <div className="flex gap-4 text-right">
              <div>
                <div className="text-[11px] text-[#4B5F7A]">Satisfaction</div>
                <div className="text-[15px] font-semibold text-[#14233D]">{perf.satisfaction}</div>
              </div>
              <div>
                <div className="text-[11px] text-[#4B5F7A]">Hand-overs</div>
                <div className="text-[15px] font-semibold text-[#14233D]">{perf.handOverCount}</div>
              </div>
            </div>
          </div>

          {/* Posting frequency vs school average */}
          <div className="mt-4 rounded-[var(--dashboard-control-radius)] bg-[#F8FAFC] p-3">
            <div className="flex items-center justify-between">
              <span className="text-[12.5px] font-semibold text-[#14233D]">Posting frequency this week</span>
              <span className="flex items-center gap-1 text-[11.5px] text-[#B7791F]">
                <span className="inline-block h-0 w-4 border-t-2 border-dashed border-[#B7791F]" /> School average {perf.schoolAverage}
              </span>
            </div>
            <div className="mt-2">
              <MiniBars data={perf.postingFrequency} average={perf.schoolAverage} height={56} />
            </div>
          </div>

          {/* Session activity */}
          <div className="mt-3 flex flex-wrap items-center gap-4 text-[12.5px] text-[#4B5F7A]">
            <span className="flex items-center gap-1.5"><Clock size={13} /> Last active {perf.session.lastActive}</span>
            {perf.session.devices.map((d) => (
              <span key={d} className="flex items-center gap-1.5"><Smartphone size={13} /> {d}</span>
            ))}
          </div>

          {/* Management actions */}
          <div className="mt-4 flex flex-wrap gap-2">
            {ACTIONS.map((a) => {
              const Icon = a.key === "revoke" ? KeyRound : a.key === "reassign" ? Repeat : a.key === "deactivate" ? RefreshCw : UserCog;
              return (
                <button
                  key={a.key}
                  type="button"
                  onClick={() => setAction(a.key)}
                  className={`hatua-focus inline-flex items-center gap-2 rounded-[var(--dashboard-control-radius)] border px-3 py-1.5 text-[12.5px] font-semibold transition ${
                    a.danger
                      ? "border-[#B42318] text-[#B42318] hover:bg-[#FBEEE9]"
                      : "border-[#D9E4EA] text-[#4B5F7A] hover:border-[#3B93B0] hover:text-[#3B93B0]"
                  }`}
                >
                  <Icon size={13} />
                  {a.label}
                </button>
              );
            })}
          </div>

          {done[teacher.id] ? (
            <p className="mt-3 rounded-[8px] bg-[#E4F2EB] px-3 py-2 text-[12.5px] font-semibold text-[#237A57]">{done[teacher.id]}</p>
          ) : null}
        </div>
      </div>

      {/* Confirmation modal */}
      {activeAction ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1730]/40 p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-md rounded-[var(--dashboard-card-radius)] bg-white p-5 shadow-lg">
            <div className="flex items-start justify-between">
              <h3 className={`text-[16px] font-semibold ${activeAction.danger ? "text-[#B42318]" : "text-[#14233D]"}`}>{activeAction.title}</h3>
              <button type="button" onClick={() => setAction(null)} aria-label="Close" className="hatua-focus rounded-full p-1 text-[#4B5F7A] hover:bg-[#F0F4F7]">
                <X size={18} />
              </button>
            </div>
            <p className="mt-2 text-[13px] leading-[1.6] text-[#4B5F7A]">{activeAction.body}</p>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setAction(null)}
                className="hatua-focus rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] px-4 py-2 text-[13px] font-semibold text-[#4B5F7A]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setDone((d) => ({ ...d, [teacher.id]: activeAction.done }));
                  setAction(null);
                }}
                className={`hatua-focus rounded-[var(--dashboard-control-radius)] px-4 py-2 text-[13px] font-semibold text-white transition ${
                  activeAction.danger ? "bg-[#B42318] hover:bg-[#992013]" : "bg-[#3B93B0] hover:bg-[#2D7691]"
                }`}
              >
                {activeAction.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
