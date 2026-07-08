"use client";

import { Printer } from "lucide-react";

// Export-to-PDF via the browser print dialog. A print stylesheet in globals.css strips the
// dashboard chrome so the report prints cleanly.
export function PrintButton({ label = "Export to PDF" }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="hatua-focus inline-flex items-center gap-2 rounded-[var(--dashboard-control-radius)] bg-[#3B93B0] px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-[#2D7691]"
    >
      <Printer size={15} />
      {label}
    </button>
  );
}
