"use client";

import { useState } from "react";
import { Check, FileText, Printer, Send, Sparkles } from "lucide-react";
import { draftWeeklySummary, draftTermReport, type TermReportDraft } from "@hatua/shared-utils";

type Tab = "weekly" | "term";
const CHILDREN = ["Leo Mwangi", "Amani Hassan", "Zawadi Bakari", "Imani Temu"];

export function ReportComposer() {
  const [tab, setTab] = useState<Tab>("weekly");

  // Weekly
  const [drafting, setDrafting] = useState(false);
  const [weekly, setWeekly] = useState("");
  const [sent, setSent] = useState(false);

  // Term
  const [child, setChild] = useState(CHILDREN[0]);
  const [termDrafting, setTermDrafting] = useState(false);
  const [term, setTerm] = useState<TermReportDraft | null>(null);
  const [published, setPublished] = useState(false);

  const draftWeekly = async () => {
    setDrafting(true);
    setWeekly(await draftWeeklySummary());
    setDrafting(false);
  };
  const draftTerm = async () => {
    setTermDrafting(true);
    setTerm(await draftTermReport({ childName: child }));
    setPublished(false);
    setTermDrafting(false);
  };

  return (
    <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
      <div className="flex gap-1 border-b border-[#E4ECF1] p-3">
        {([["weekly", "Weekly summary"], ["term", "Term report"]] as const).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`hatua-focus rounded-[var(--dashboard-control-radius)] px-3 py-1.5 text-[13px] font-semibold transition ${tab === key ? "bg-[#3B93B0] text-white" : "text-[#4B5F7A] hover:bg-[#F0F4F7]"}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="p-4">
        {tab === "weekly" ? (
          <div>
            <h3 className="text-[14px] font-semibold text-[#14233D]">Weekly summary for all Sunflowers families</h3>
            <p className="mt-0.5 text-[12.5px] text-[#4B5F7A]">Hatua drafts from this week's captures. Edit freely before sending.</p>
            {!weekly ? (
              <button
                type="button"
                onClick={draftWeekly}
                disabled={drafting}
                className="hatua-focus mt-3 inline-flex items-center gap-2 rounded-[var(--dashboard-control-radius)] bg-[#1E3C72] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#16305C] disabled:opacity-60"
              >
                <Sparkles size={14} /> {drafting ? "Hatua is drafting…" : "Draft with Hatua"}
              </button>
            ) : (
              <>
                <textarea value={weekly} onChange={(e) => setWeekly(e.target.value)} className="hatua-focus mt-3 min-h-[160px] w-full rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] p-3 text-[13px] leading-[1.6] text-[#14233D]" />
                {sent ? (
                  <div className="mt-2 flex items-center gap-2 rounded-[8px] bg-[#E4F2EB] p-3 text-[13px] font-semibold text-[#237A57]"><Check size={15} /> Weekly summary sent to all Sunflowers families.</div>
                ) : (
                  <button type="button" onClick={() => setSent(true)} className="hatua-focus mt-2 inline-flex items-center gap-2 rounded-[var(--dashboard-control-radius)] bg-[#3B93B0] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#2D7691]"><Send size={14} /> Send to all parents</button>
                )}
              </>
            )}
          </div>
        ) : (
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-[14px] font-semibold text-[#14233D]">Term report</h3>
              <select value={child} onChange={(e) => { setChild(e.target.value); setTerm(null); }} className="hatua-focus rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] px-3 py-1.5 text-[13px]">
                {CHILDREN.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            {!term ? (
              <button
                type="button"
                onClick={draftTerm}
                disabled={termDrafting}
                className="hatua-focus mt-3 inline-flex items-center gap-2 rounded-[var(--dashboard-control-radius)] bg-[#1E3C72] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#16305C] disabled:opacity-60"
              >
                <Sparkles size={14} /> {termDrafting ? "Hatua is drafting…" : "Draft term report"}
              </button>
            ) : (
              <div className="dashboard-print-report mt-3">
                <div className="text-[15px] font-semibold text-[#14233D]">{term.childName} · Term 1 report</div>
                <div className="mt-2 space-y-3">
                  {term.domains.map((d) => (
                    <div key={d.domain} className="rounded-[var(--dashboard-control-radius)] bg-[#F8FAFC] p-3">
                      <div className="flex items-center gap-2 text-[13px] font-semibold text-[#3B93B0]"><FileText size={13} /> {d.domain}</div>
                      <p className="mt-1 text-[13px] leading-[1.6] text-[#14233D]">{d.narrative}</p>
                    </div>
                  ))}
                  <p className="text-[13px] italic leading-[1.6] text-[#4B5F7A]">{term.closing}</p>
                </div>
                {published ? (
                  <div className="mt-3 flex items-center gap-2 rounded-[8px] bg-[#E4F2EB] p-3 text-[13px] font-semibold text-[#237A57]"><Check size={15} /> Report published to {term.childName.split(" ")[0]}'s family.</div>
                ) : (
                  <div className="mt-3 flex gap-2">
                    <button type="button" onClick={() => setPublished(true)} className="hatua-focus inline-flex items-center gap-2 rounded-[var(--dashboard-control-radius)] bg-[#3B93B0] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#2D7691]"><Send size={14} /> Publish to family</button>
                    <button type="button" onClick={() => window.print()} className="hatua-focus inline-flex items-center gap-2 rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] px-4 py-2 text-[13px] font-semibold text-[#4B5F7A] transition hover:border-[#3B93B0] hover:text-[#3B93B0]"><Printer size={14} /> Print as PDF</button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
