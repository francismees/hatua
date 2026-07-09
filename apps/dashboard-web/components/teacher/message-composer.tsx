"use client";

import { useState } from "react";
import { AlertTriangle, Check, HeartPulse, MessageSquare, Send, ShieldAlert } from "lucide-react";

type MsgType = "standard" | "incident" | "health" | "pickup";

const TYPES: { key: MsgType; label: string; icon: typeof MessageSquare; note: string }[] = [
  { key: "standard", label: "Standard", icon: MessageSquare, note: "A normal message to the family." },
  { key: "incident", label: "Incident", icon: AlertTriangle, note: "Private incident report. Never appears in the Feed." },
  { key: "health", label: "Health concern", icon: HeartPulse, note: "Private health note. Never appears in the Feed." },
  { key: "pickup", label: "Pickup request", icon: ShieldAlert, note: "Private pickup arrangement. Never appears in the Feed." }
];

const CHILDREN = ["Leo Mwangi", "Amani Hassan", "Zawadi Bakari", "Imani Temu"];

export function MessageComposer() {
  const [type, setType] = useState<MsgType>("standard");
  const [child, setChild] = useState(CHILDREN[0]);
  const [body, setBody] = useState("");
  const [sent, setSent] = useState<string | null>(null);
  const meta = TYPES.find((t) => t.key === type)!;

  return (
    <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
      <div className="border-b border-[#E4ECF1] p-4">
        <h2 className="text-[15px] font-semibold text-[#14233D]">New message</h2>
        <p className="mt-0.5 text-[12.5px] text-[#4B5F7A]">Pick a type. Incident, health, and pickup messages are private to the guardian and director.</p>
      </div>
      <div className="p-4">
        <div className="flex flex-wrap gap-2">
          {TYPES.map((t) => {
            const Icon = t.icon;
            const on = t.key === type;
            const danger = t.key !== "standard";
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => { setType(t.key); setSent(null); }}
                className={`hatua-focus inline-flex items-center gap-2 rounded-[var(--dashboard-control-radius)] border px-3 py-1.5 text-[12.5px] font-semibold transition ${
                  on
                    ? danger ? "border-[#B42318] bg-[#FBEEE9] text-[#B42318]" : "border-[#3B93B0] bg-[#EEF5F8] text-[#3B93B0]"
                    : "border-[#D9E4EA] text-[#4B5F7A] hover:border-[#3B93B0]"
                }`}
              >
                <Icon size={13} /> {t.label}
              </button>
            );
          })}
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-[200px_1fr]">
          <label className="block">
            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-[#4B5F7A]">Child</span>
            <select value={child} onChange={(e) => setChild(e.target.value)} className="hatua-focus w-full rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] px-3 py-2 text-[13px]">
              {CHILDREN.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
          <div className="rounded-[8px] bg-[#F8FAFC] p-3 text-[12.5px] text-[#4B5F7A]">{meta.note}</div>
        </div>

        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder={type === "standard" ? "Write your message" : "Describe it factually for the guardian"}
          className="hatua-focus mt-3 min-h-[96px] w-full rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] p-3 text-[13px]"
        />

        {sent ? (
          <div className="mt-3 flex items-center gap-2 rounded-[8px] bg-[#E4F2EB] p-3 text-[13px] font-semibold text-[#237A57]">
            <Check size={15} /> {sent}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => {
              if (!body.trim()) return;
              setSent(
                type === "standard"
                  ? `Message sent to ${child.split(" ")[0]}'s family.`
                  : `${meta.label} sent privately to ${child.split(" ")[0]}'s guardian and the director.`
              );
              setBody("");
            }}
            className="hatua-focus mt-3 inline-flex items-center gap-2 rounded-[var(--dashboard-control-radius)] bg-[#3B93B0] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#2D7691]"
          >
            <Send size={14} /> Send {type === "standard" ? "message" : meta.label.toLowerCase()}
          </button>
        )}
      </div>
    </section>
  );
}
