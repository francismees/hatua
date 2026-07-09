"use client";

import { useMemo, useState } from "react";
import { Camera, Clock, FileText, Grid3x3, Heart, List, Mic, ScanLine, Search, ShieldCheck, X, type LucideIcon } from "lucide-react";
import type { ArchiveItem, ArchiveType } from "@hatua/demo-data";

const TYPE_LABEL: Record<ArchiveType, string> = { photo: "Photo", work_scan: "Work scan", voice: "Voice", text: "Note" };
const TYPE_ICON: Record<ArchiveType, LucideIcon> = { photo: Camera, work_scan: ScanLine, voice: Mic, text: FileText };

export function ContentArchive({ items }: { items: ArchiveItem[] }) {
  const [query, setQuery] = useState("");
  const [child, setChild] = useState("all");
  const [type, setType] = useState<ArchiveType | "all">("all");
  const [view, setView] = useState<"list" | "grid">("list");
  const [open, setOpen] = useState<ArchiveItem | null>(null);

  const children = useMemo(() => ["all", ...Array.from(new Set(items.map((i) => i.childName)))], [items]);
  const types: (ArchiveType | "all")[] = ["all", "photo", "work_scan", "voice", "text"];

  const filtered = items.filter((i) => {
    if (child !== "all" && i.childName !== child) return false;
    if (type !== "all" && i.type !== type) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      if (!(`${i.title} ${i.note} ${i.category} ${i.childName} ${i.teacher}`.toLowerCase().includes(q))) return false;
    }
    return true;
  });

  return (
    <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white shadow-sm">
      <div className="border-b border-[#E4ECF1] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[15px] font-semibold text-[#14233D]">Content archive</h2>
          <div className="flex gap-1">
            <button type="button" onClick={() => setView("list")} aria-label="List view" className={`hatua-focus rounded-[6px] p-1.5 ${view === "list" ? "bg-[#EEF5F8] text-[#3B93B0]" : "text-[#4B5F7A]"}`}><List size={16} /></button>
            <button type="button" onClick={() => setView("grid")} aria-label="Grid view" className={`hatua-focus rounded-[6px] p-1.5 ${view === "grid" ? "bg-[#EEF5F8] text-[#3B93B0]" : "text-[#4B5F7A]"}`}><Grid3x3 size={16} /></button>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <div className="flex flex-1 items-center gap-2 rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] px-3 py-2">
            <Search size={15} className="text-[#4B5F7A]" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search captions, notes, categories" className="hatua-focus w-full text-[13px] outline-none" />
          </div>
          <select value={child} onChange={(e) => setChild(e.target.value)} className="hatua-focus rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] px-3 py-2 text-[13px]">
            {children.map((c) => <option key={c} value={c}>{c === "all" ? "All children" : c}</option>)}
          </select>
          <select value={type} onChange={(e) => setType(e.target.value as ArchiveType | "all")} className="hatua-focus rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] px-3 py-2 text-[13px]">
            {types.map((t) => <option key={t} value={t}>{t === "all" ? "All types" : TYPE_LABEL[t]}</option>)}
          </select>
        </div>
        <div className="mt-2 text-[12px] text-[#4B5F7A]">{filtered.length} of {items.length} items</div>
      </div>

      {view === "list" ? (
        <ul className="divide-y divide-[#F0F4F7]">
          {filtered.map((i) => (
            <li key={i.id}>
              <button type="button" onClick={() => setOpen(i)} className="hatua-focus flex w-full items-center gap-3 p-3 text-left">
                <span className="rounded-full bg-[#EEF5F8] px-2 py-0.5 text-[11px] font-semibold text-[#3B93B0]">{TYPE_LABEL[i.type]}</span>
                <span className="flex-1">
                  <span className="block text-[13.5px] font-semibold text-[#14233D]">{i.title}</span>
                  <span className="text-[12px] text-[#4B5F7A]">{i.childName} · {i.category} · {i.teacher} · {i.date}</span>
                </span>
                <span className="flex items-center gap-1 text-[12px] text-[#4B5F7A]"><Heart size={12} /> {i.reactions}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((i) => {
            const Icon = TYPE_ICON[i.type];
            return (
              <button key={i.id} type="button" onClick={() => setOpen(i)} className="hatua-focus overflow-hidden rounded-[var(--dashboard-control-radius)] border border-[#E4ECF1] text-left">
                <div className="flex aspect-square items-center justify-center bg-[#EEF5F8]">
                  <Icon size={26} className="text-[#3B93B0]" />
                </div>
                <div className="p-2">
                  <div className="truncate text-[12px] font-semibold text-[#14233D]">{i.title}</div>
                  <div className="text-[11px] text-[#4B5F7A]">{i.childName.split(" ")[0]} · {i.date}</div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1730]/40 p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-md rounded-[var(--dashboard-card-radius)] bg-white p-5 shadow-lg">
            <div className="flex items-start justify-between">
              <div>
                <span className="rounded-full bg-[#EEF5F8] px-2 py-0.5 text-[11px] font-semibold text-[#3B93B0]">{TYPE_LABEL[open.type]}</span>
                <h3 className="mt-2 text-[16px] font-semibold text-[#14233D]">{open.title}</h3>
                <p className="text-[12.5px] text-[#4B5F7A]">{open.childName} · {open.category} · {open.teacher} · {open.date}</p>
              </div>
              <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="hatua-focus rounded-full p-1 text-[#4B5F7A] hover:bg-[#F0F4F7]"><X size={18} /></button>
            </div>
            <p className="mt-3 text-[13px] leading-[1.6] text-[#14233D]">{open.note}</p>
            <div className="mt-3 flex items-center gap-2 text-[12.5px] text-[#4B5F7A]"><Heart size={13} /> {open.reactions} reactions from families</div>
            <div className="mt-3 rounded-[8px] bg-[#F8FAFC] p-3">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-[#4B5F7A]">Audit trail</div>
              <ul className="mt-1 text-[12px] text-[#4B5F7A]">
                <li>· Captured by {open.teacher} on {open.date}</li>
                <li>· Reviewed and published in the hourly queue</li>
                <li>· Visible to {open.childName.split(" ")[0]}'s guardians</li>
              </ul>
            </div>
            <div className="mt-3 flex items-center gap-2 rounded-[8px] bg-[#EEF5F8] px-3 py-2 text-[12px] text-[#2D7691]">
              <Clock size={13} /> Edits are open for 30 seconds after publishing. This item is now locked.
              <ShieldCheck size={13} className="ml-auto" />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
