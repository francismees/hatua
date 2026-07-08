"use client";

import { useState } from "react";
import { Check, Clock, MessageSquarePlus, PinIcon, Send, X } from "lucide-react";
import type { ApprovalRequest } from "@hatua/demo-data";

type Decision = "approved" | "changes";

const AUDIENCES = ["Whole school", "Sunflowers class", "Sunbeams class", "Trial families"];
const CHANNELS = ["WhatsApp and app inbox", "App inbox only"];
const SCHEDULES = ["Send now", "Tomorrow, 07:30", "Monday, 07:30"];

export function CommunicationsPanel({ queue }: { queue: ApprovalRequest[] }) {
  const [decisions, setDecisions] = useState<Record<string, Decision>>({});
  const [changeNote, setChangeNote] = useState<Record<string, string>>({});
  const [noteOpen, setNoteOpen] = useState<string | null>(null);

  // Composer
  const [audience, setAudience] = useState(AUDIENCES[0]);
  const [channel, setChannel] = useState(CHANNELS[0]);
  const [schedule, setSchedule] = useState(SCHEDULES[0]);
  const [pin, setPin] = useState(false);
  const [message, setMessage] = useState("");
  const [scheduled, setScheduled] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      {/* Approval queue */}
      <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
        <div className="border-b border-[#E4ECF1] p-4">
          <h2 className="text-[15px] font-semibold text-[#14233D]">Approval queue</h2>
          <p className="mt-0.5 text-[12.5px] text-[#4B5F7A]">Teacher bulk messages awaiting your sign-off before they reach families.</p>
        </div>
        <div className="divide-y divide-[#F0F4F7]">
          {queue.map((req) => {
            const decision = decisions[req.id];
            return (
              <article key={req.id} className="p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="text-[13.5px] font-semibold text-[#14233D]">{req.teacher} · {req.class}</div>
                    <div className="text-[12px] text-[#4B5F7A]">{req.audience} · {req.channel} · {req.requestedAt}</div>
                  </div>
                  {decision === "approved" ? (
                    <span className="rounded-full bg-[#E4F2EB] px-2.5 py-1 text-[11px] font-semibold text-[#237A57]">Approved and sent</span>
                  ) : decision === "changes" ? (
                    <span className="rounded-full bg-[#FBF0DF] px-2.5 py-1 text-[11px] font-semibold text-[#B7791F]">Changes requested</span>
                  ) : (
                    <span className="rounded-full bg-[#EEF5F8] px-2.5 py-1 text-[11px] font-semibold text-[#3B93B0]">Awaiting approval</span>
                  )}
                </div>
                <p className="mt-2 rounded-[8px] bg-[#F8FAFC] p-3 text-[13px] leading-[1.6] text-[#14233D]">{req.message}</p>
                {decision === "changes" && changeNote[req.id] ? (
                  <p className="mt-2 text-[12.5px] text-[#B7791F]">Sent back to {req.teacher.split(" ")[0]}: “{changeNote[req.id]}”</p>
                ) : null}

                {!decision ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setDecisions((d) => ({ ...d, [req.id]: "approved" }))}
                      className="hatua-focus inline-flex items-center gap-2 rounded-[var(--dashboard-control-radius)] bg-[#3B93B0] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#2D7691]"
                    >
                      <Check size={14} /> Approve and send
                    </button>
                    <button
                      type="button"
                      onClick={() => setNoteOpen(noteOpen === req.id ? null : req.id)}
                      className="hatua-focus inline-flex items-center gap-2 rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] px-4 py-2 text-[13px] font-semibold text-[#4B5F7A] transition hover:border-[#3B93B0] hover:text-[#3B93B0]"
                    >
                      Request changes
                    </button>
                  </div>
                ) : null}

                {noteOpen === req.id && !decision ? (
                  <div className="mt-2 flex gap-2">
                    <input
                      value={changeNote[req.id] ?? ""}
                      onChange={(e) => setChangeNote((n) => ({ ...n, [req.id]: e.target.value }))}
                      placeholder="What should the teacher change?"
                      className="hatua-focus flex-1 rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] px-3 py-2 text-[13px]"
                    />
                    <button
                      type="button"
                      onClick={() => { setDecisions((d) => ({ ...d, [req.id]: "changes" })); setNoteOpen(null); }}
                      className="hatua-focus rounded-[var(--dashboard-control-radius)] bg-[#1E3C72] px-3 py-2 text-[13px] font-semibold text-white"
                    >
                      Send back
                    </button>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </section>

      {/* Composer */}
      <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
        <div className="flex items-center gap-2 border-b border-[#E4ECF1] p-4">
          <MessageSquarePlus size={16} className="text-[#3B93B0]" />
          <h2 className="text-[15px] font-semibold text-[#14233D]">New announcement</h2>
        </div>
        <div className="grid gap-3 p-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <Field label="Audience"><Select value={audience} onChange={setAudience} options={AUDIENCES} /></Field>
            <Field label="Channel"><Select value={channel} onChange={setChannel} options={CHANNELS} /></Field>
            <Field label="Schedule"><Select value={schedule} onChange={setSchedule} options={SCHEDULES} /></Field>
          </div>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your announcement to families"
            className="hatua-focus min-h-[88px] rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] p-3 text-[13px] text-[#14233D]"
          />
          <label className="flex cursor-pointer items-center gap-2 text-[13px] text-[#4B5F7A]">
            <button
              type="button"
              onClick={() => setPin((v) => !v)}
              aria-pressed={pin}
              className={`hatua-focus relative h-6 w-11 shrink-0 rounded-full transition ${pin ? "bg-[#3B93B0]" : "bg-[#CBD8E0]"}`}
            >
              <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${pin ? "left-[22px]" : "left-0.5"}`} />
            </button>
            <PinIcon size={13} /> Pin until acknowledged by every family
          </label>
          {scheduled ? (
            <div className="flex items-center gap-2 rounded-[8px] bg-[#E4F2EB] px-3 py-2 text-[12.5px] font-semibold text-[#237A57]">
              <Check size={14} /> {scheduled}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                if (!message.trim()) return;
                setScheduled(
                  `Announcement ${schedule === "Send now" ? "sent" : "scheduled"} to ${audience} via ${channel}${pin ? ", pinned until acknowledged" : ""}.`
                );
              }}
              className="hatua-focus inline-flex w-fit items-center gap-2 rounded-[var(--dashboard-control-radius)] bg-[#3B93B0] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#2D7691]"
            >
              {schedule === "Send now" ? <Send size={14} /> : <Clock size={14} />}
              {schedule === "Send now" ? "Send announcement" : "Schedule announcement"}
            </button>
          )}
        </div>
      </section>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#4B5F7A]">{label}</span>
      {children}
    </label>
  );
}

function Select({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="hatua-focus w-full rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] bg-white px-3 py-2 text-[13px] text-[#14233D]"
    >
      {options.map((o) => (
        <option key={o} value={o}>{o}</option>
      ))}
    </select>
  );
}
