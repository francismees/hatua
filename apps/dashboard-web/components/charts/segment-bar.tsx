// Pure server-rendered 100% horizontal stacked bar with an optional legend. Used for
// content output by type.

export function SegmentBar({
  segments,
  height = 10,
  showLegend = true
}: {
  segments: { label: string; value: number; color: string }[];
  height?: number;
  showLegend?: boolean;
}) {
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;
  return (
    <div>
      <div style={{ display: "flex", width: "100%", height, borderRadius: 999, overflow: "hidden", background: "#EEF5F8" }}>
        {segments.map((s) => (
          <div
            key={s.label}
            style={{ width: `${(s.value / total) * 100}%`, background: s.color }}
            title={`${s.label}: ${s.value}`}
          />
        ))}
      </div>
      {showLegend ? (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 14px", marginTop: 8 }}>
          {segments.map((s) => (
            <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11.5, color: "#4B5F7A" }}>
              <span style={{ width: 8, height: 8, borderRadius: 2, background: s.color, display: "inline-block" }} />
              {s.label} · {s.value}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
