"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Car, Lock, MessageSquare, ShieldCheck } from "lucide-react";
import {
  deriveAdHocPickups,
  deriveIncidentStatuses,
  type AlertThreshold,
  type IncidentDetail,
  type PickupAuditEntry,
  type SafeguardingThread
} from "@hatua/demo-data";
import { useBusEvents } from "./use-bus";

type Tab = "threads" | "incident" | "pickups" | "alerts";
type ThreadType = SafeguardingThread["type"] | "all";

const TYPE_LABEL: Record<SafeguardingThread["type"], string> = {
  standard: "Standard",
  incident: "Incident",
  health: "Health",
  pickup: "Pickup"
};

export function SafeguardingBoard({
  threads,
  incident,
  pickups,
  thresholds
}: {
  threads: SafeguardingThread[];
  incident: IncidentDetail;
  pickups: PickupAuditEntry[];
  thresholds: AlertThreshold[];
}) {
  const events = useBusEvents();
  const [tab, setTab] = useState<Tab>("threads");
  const [filter, setFilter] = useState<ThreadType>("all");
  const [openThread, setOpenThread] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [escalated, setEscalated] = useState(false);
  const [toggles, setToggles] = useState<Record<string, boolean>>(
    Object.fromEntries(thresholds.map((t) => [t.key, t.enabled]))
  );

  // Live incident ack status (parent acknowledgements arrive over the bus).
  const incidentStatuses = deriveIncidentStatuses(events);
  const liveAck = incidentStatuses[incident.incidentId];
  const ackStatus = liveAck?.status === "acknowledged" ? "acknowledged" : incident.ackStatus;
  const ackBy = liveAck?.guardian ?? incident.ackBy;

  // Live ad-hoc pickups from the parent app merge into the audit.
  const livePickups = useMemo(
    () =>
      deriveAdHocPickups(events).map((p, i) => ({
        id: `live-${i}`,
        child: p.childName,
        collectedBy: p.pickupPerson,
        relationship: p.relationship,
        verifiedBy: "Awaiting gate check",
        method: "Photo authorised by parent",
        when: "Today",
        adHoc: true
      })),
    [events]
  );
  const allPickups = [...livePickups, ...pickups];

  const filtered = filter === "all" ? threads : threads.filter((t) => t.type === filter);
  const active = threads.find((t) => t.id === openThread) ?? null;

  return (
    <div className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
      {/* Tabs */}
      <div className="flex flex-wrap gap-1 border-b border-[#E4ECF1] p-2">
        {([
          ["threads", "Message threads", MessageSquare],
          ["incident", "Incident detail", AlertTriangle],
          ["pickups", "Pickup audit", Car],
          ["alerts", "Alert thresholds", ShieldCheck]
        ] as const).map(([key, label, Icon]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`hatua-focus inline-flex items-center gap-2 rounded-[var(--dashboard-control-radius)] px-3 py-1.5 text-[13px] font-semibold transition ${
              tab === key ? "bg-[#3B93B0] text-white" : "text-[#4B5F7A] hover:bg-[#F0F4F7]"
            }`}
          >
            <Icon size={14} />
            {label}
          </button>
        ))}
      </div>

      <div className="p-4">
        {/* THREADS */}
        {tab === "threads" ? (
          active ? (
            <div>
              <button
                type="button"
                onClick={() => setOpenThread(null)}
                className="hatua-focus text-[13px] font-semibold text-[#3B93B0]"
              >
                ← Back to all threads
              </button>
              <div className="mt-3 flex items-center gap-2 rounded-[8px] bg-[#EEF5F8] px-3 py-2">
                <Lock size={14} className="text-[#3B93B0]" />
                <span className="text-[12.5px] font-semibold text-[#2D7691]">Read-only: safeguarding oversight. You cannot reply.</span>
              </div>
              <div className="mt-3">
                <div className="text-[15px] font-semibold text-[#14233D]">{active.child} · {active.class}</div>
                <div className="text-[12.5px] text-[#4B5F7A]">{active.teacher} · {TYPE_LABEL[active.type]}</div>
              </div>
              <div className="mt-3 space-y-2">
                {active.messages.map((m, i) => (
                  <div
                    key={i}
                    className={`max-w-[85%] rounded-[12px] px-3 py-2 text-[13px] leading-[1.5] ${
                      m.from === "teacher" ? "bg-[#EAF2F6] text-[#14233D]" : "ml-auto bg-[#F0F4F7] text-[#14233D]"
                    }`}
                  >
                    <div className="text-[11px] font-semibold text-[#4B5F7A]">{m.from === "teacher" ? active.teacher : "Guardian"} · {m.time}</div>
                    <div className="mt-0.5">{m.text}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <div className="flex flex-wrap gap-2">
                {(["all", "incident", "health", "pickup", "standard"] as ThreadType[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setFilter(t)}
                    className={`hatua-focus rounded-full px-3 py-1 text-[12px] font-semibold transition ${
                      filter === t ? "bg-[#1E3C72] text-white" : "border border-[#D9E4EA] text-[#4B5F7A] hover:border-[#3B93B0]"
                    }`}
                  >
                    {t === "all" ? "All" : TYPE_LABEL[t as SafeguardingThread["type"]]}
                  </button>
                ))}
              </div>
              <ul className="mt-3 divide-y divide-[#F0F4F7]">
                {filtered.map((t) => (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => setOpenThread(t.id)}
                      className="hatua-focus flex w-full items-start gap-3 py-3 text-left"
                    >
                      <span className={`mt-0.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ${badgeClass(t.type)}`}>
                        {TYPE_LABEL[t.type]}
                      </span>
                      <span className="flex-1">
                        <span className="block text-[13.5px] font-semibold text-[#14233D]">{t.child} · {t.teacher}</span>
                        <span className="mt-0.5 block text-[12.5px] text-[#4B5F7A]">{t.preview}</span>
                      </span>
                      <span className="whitespace-nowrap text-[11.5px] text-[#8296A8]">{t.recency}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )
        ) : null}

        {/* INCIDENT DETAIL */}
        {tab === "incident" ? (
          <div className="space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-[15px] font-semibold text-[#14233D]">{incident.category} · {incident.child}</div>
                <div className="text-[12.5px] text-[#4B5F7A]">{incident.class} · filed by {incident.filedBy} · {incident.whenLabel}</div>
              </div>
              <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${ackStatus === "acknowledged" ? "bg-[#E4F2EB] text-[#237A57]" : "bg-[#FBF0DF] text-[#B7791F]"}`}>
                {ackStatus === "acknowledged" ? `Acknowledged by ${ackBy}` : "Awaiting acknowledgement"}
              </span>
            </div>
            <div className="rounded-[8px] bg-[#F8FAFC] p-3">
              <p className="text-[13px] leading-[1.6] text-[#14233D]">{incident.detail}</p>
              <dl className="mt-3 grid gap-2 sm:grid-cols-2">
                <Meta label="Body area" value={incident.bodyArea ?? "Not applicable"} />
                <Meta label="Current state" value={incident.currentState} />
                <Meta label="Actions taken" value={incident.actions.join(", ")} />
                <Meta label="Acknowledged" value={ackStatus === "acknowledged" ? `${incident.ackAt} by ${ackBy}` : "Pending"} />
              </dl>
            </div>
            <div>
              <label className="text-[11px] font-semibold uppercase tracking-wide text-[#3B93B0]">Internal notes (directors and admin only)</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Private notes for the leadership team. Never shared with families."
                className="hatua-focus mt-1.5 min-h-[80px] w-full rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] bg-white p-3 text-[13px] text-[#14233D]"
              />
            </div>
            {escalated ? (
              <div className="flex items-center gap-2 rounded-[8px] bg-[#FBEEE9] px-3 py-2 text-[12.5px] font-semibold text-[#B42318]">
                <AlertTriangle size={14} /> Escalated to formal review. An audit entry has been recorded.
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setEscalated(true)}
                className="hatua-focus inline-flex items-center gap-2 rounded-[var(--dashboard-control-radius)] border border-[#B42318] px-4 py-2 text-[13px] font-semibold text-[#B42318] transition hover:bg-[#FBEEE9]"
              >
                <AlertTriangle size={14} /> Escalate to formal review
              </button>
            )}
          </div>
        ) : null}

        {/* PICKUP AUDIT */}
        {tab === "pickups" ? (
          <ul className="divide-y divide-[#F0F4F7]">
            {allPickups.map((p) => (
              <li key={p.id} className="flex items-start gap-3 py-3">
                <span className={`mt-0.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ${p.adHoc ? "bg-[#FBF0DF] text-[#B7791F]" : "bg-[#EEF5F8] text-[#3B93B0]"}`}>
                  {p.adHoc ? "Ad-hoc" : "Regular"}
                </span>
                <div className="flex-1">
                  <div className="text-[13.5px] font-semibold text-[#14233D]">{p.child} collected by {p.collectedBy}</div>
                  <div className="text-[12.5px] text-[#4B5F7A]">{p.relationship} · {p.method} · verified by {p.verifiedBy}</div>
                </div>
                <span className="whitespace-nowrap text-[11.5px] text-[#8296A8]">{p.when}</span>
              </li>
            ))}
          </ul>
        ) : null}

        {/* ALERT THRESHOLDS */}
        {tab === "alerts" ? (
          <ul className="space-y-2">
            {thresholds.map((t) => (
              <li key={t.key} className="flex items-start justify-between gap-3 rounded-[8px] bg-[#F8FAFC] p-3">
                <div className="flex-1">
                  <div className="text-[13.5px] font-semibold text-[#14233D]">{t.label}</div>
                  <div className="text-[12.5px] text-[#4B5F7A]">{t.detail}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setToggles((s) => ({ ...s, [t.key]: !s[t.key] }))}
                  aria-pressed={toggles[t.key]}
                  className={`hatua-focus relative h-6 w-11 shrink-0 rounded-full transition ${toggles[t.key] ? "bg-[#3B93B0]" : "bg-[#CBD8E0]"}`}
                >
                  <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${toggles[t.key] ? "left-[22px]" : "left-0.5"}`} />
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[11px] text-[#4B5F7A]">{label}</dt>
      <dd className="mt-0.5 text-[13px] font-semibold text-[#14233D]">{value}</dd>
    </div>
  );
}

function badgeClass(type: SafeguardingThread["type"]): string {
  if (type === "incident") return "bg-[#FBEEE9] text-[#B42318]";
  if (type === "health") return "bg-[#FBF0DF] text-[#B7791F]";
  if (type === "pickup") return "bg-[#EEF5F8] text-[#3B93B0]";
  return "bg-[#F0F4F7] text-[#4B5F7A]";
}
