"use client";

import { useState } from "react";
import { Check, Download, FileSpreadsheet, Upload, X } from "lucide-react";

interface Row {
  childName: string;
  dateOfBirth: string;
  className: string;
  parentName: string;
  parentPhone: string;
  error?: string;
}

const TEMPLATE = "Child name,Date of birth,Class,Parent name,Parent phone\nAisha Kimaro,2021-06-14,Sunflowers,Neema Kimaro,+255 712 000 111\nJuma Ally,2022-02-03,Sunbeams,Rukia Ally,+255 713 000 222";

function parseCsv(text: string): Row[] {
  const lines = text.trim().split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length === 0) return [];
  // Drop an optional header row.
  const start = /child name/i.test(lines[0]) ? 1 : 0;
  return lines.slice(start).map((line) => {
    const cols = line.split(",").map((c) => c.trim());
    const [childName, dateOfBirth, className, parentName, parentPhone] = cols;
    const row: Row = {
      childName: childName ?? "",
      dateOfBirth: dateOfBirth ?? "",
      className: className ?? "",
      parentName: parentName ?? "",
      parentPhone: parentPhone ?? ""
    };
    if (!row.childName || !row.className) row.error = "Missing child name or class";
    else if (cols.length < 5) row.error = "Row is missing columns";
    return row;
  });
}

export function BulkEnrol() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [rows, setRows] = useState<Row[] | null>(null);
  const [committed, setCommitted] = useState<Row[]>([]);

  const valid = rows?.filter((r) => !r.error) ?? [];
  const invalid = rows?.filter((r) => r.error) ?? [];

  const downloadTemplate = () => {
    const blob = new Blob([TEMPLATE], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "hatua-enrolment-template.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    file.text().then((t) => { setText(t); setRows(parseCsv(t)); });
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="hatua-focus inline-flex items-center gap-2 rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] px-4 py-2 text-[13px] font-semibold text-[#4B5F7A] transition hover:border-[#3B93B0] hover:text-[#3B93B0]"
      >
        <FileSpreadsheet size={15} /> Add children in bulk
      </button>
    );
  }

  return (
    <section className="rounded-[var(--dashboard-card-radius)] border border-[#D9E4EA] bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-[15px] font-semibold text-[#14233D]">Add children in bulk</h2>
        <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="hatua-focus rounded-full p-1 text-[#4B5F7A] hover:bg-[#F0F4F7]">
          <X size={18} />
        </button>
      </div>

      {committed.length > 0 ? (
        <div className="mt-3 rounded-[8px] bg-[#E4F2EB] p-3">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-[#237A57]">
            <Check size={15} /> Added {committed.length} {committed.length === 1 ? "child" : "children"} to the school
          </div>
          <ul className="mt-1.5 text-[12.5px] text-[#237A57]">
            {committed.map((r, i) => (
              <li key={i}>· {r.childName} to {r.className}, guardian {r.parentName}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={downloadTemplate}
          className="hatua-focus inline-flex items-center gap-2 rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] px-3 py-1.5 text-[12.5px] font-semibold text-[#4B5F7A] transition hover:border-[#3B93B0] hover:text-[#3B93B0]"
        >
          <Download size={14} /> Download CSV template
        </button>
        <label className="hatua-focus inline-flex cursor-pointer items-center gap-2 rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] px-3 py-1.5 text-[12.5px] font-semibold text-[#4B5F7A] transition hover:border-[#3B93B0] hover:text-[#3B93B0]">
          <Upload size={14} /> Upload a file
          <input type="file" accept=".csv,text/csv" onChange={onFile} className="hidden" />
        </label>
      </div>

      <textarea
        value={text}
        onChange={(e) => { setText(e.target.value); setRows(null); }}
        placeholder="Or paste rows here: Child name, Date of birth, Class, Parent name, Parent phone"
        className="hatua-focus mt-3 min-h-[92px] w-full rounded-[var(--dashboard-control-radius)] border border-[#D9E4EA] p-3 text-[13px] text-[#14233D]"
      />

      <div className="mt-2 flex gap-2">
        <button
          type="button"
          onClick={() => setRows(parseCsv(text))}
          className="hatua-focus rounded-[var(--dashboard-control-radius)] border border-[#1E3C72] px-4 py-2 text-[13px] font-semibold text-[#1E3C72] transition hover:bg-[#EEF2F8]"
        >
          Preview rows
        </button>
      </div>

      {rows ? (
        <div className="mt-3">
          <div className="text-[12.5px] text-[#4B5F7A]">{valid.length} ready, {invalid.length} with problems</div>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-[12.5px]">
              <thead>
                <tr className="border-b border-[#E4ECF1] text-[11px] uppercase tracking-wide text-[#4B5F7A]">
                  <th className="pb-2 font-semibold">Child</th>
                  <th className="pb-2 font-semibold">Class</th>
                  <th className="pb-2 font-semibold">Guardian</th>
                  <th className="pb-2 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} className="border-b border-[#F0F4F7] last:border-0">
                    <td className="py-2 text-[#14233D]">{r.childName || "Not set"}</td>
                    <td className="py-2 text-[#4B5F7A]">{r.className || "Not set"}</td>
                    <td className="py-2 text-[#4B5F7A]">{r.parentName || "Not set"}</td>
                    <td className="py-2">
                      {r.error ? (
                        <span className="text-[#B42318]">{r.error}</span>
                      ) : (
                        <span className="text-[#237A57]">Ready</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {valid.length > 0 ? (
            <button
              type="button"
              onClick={() => { setCommitted(valid); setRows(null); setText(""); }}
              className="hatua-focus mt-3 inline-flex items-center gap-2 rounded-[var(--dashboard-control-radius)] bg-[#3B93B0] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#2D7691]"
            >
              <Check size={14} /> Add {valid.length} {valid.length === 1 ? "child" : "children"}
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
