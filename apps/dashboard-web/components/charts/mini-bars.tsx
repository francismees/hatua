// Pure server-rendered mini bar chart with an optional dashed average reference line.
// Used for teacher posting frequency vs school average.

export function MiniBars({
  data,
  height = 48,
  color = "#3B93B0",
  average,
  highlightIndex
}: {
  data: { label: string; value: number }[];
  height?: number;
  color?: string;
  average?: number;
  highlightIndex?: number;
}) {
  if (data.length === 0) return null;
  const width = Math.max(120, data.length * 22);
  const pad = 4;
  const max = Math.max(average ?? 0, ...data.map((d) => d.value)) || 1;
  const gap = 6;
  const barW = (width - pad * 2 - gap * (data.length - 1)) / data.length;
  const scaleY = (v: number) => (v / max) * (height - pad * 2);
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-hidden="true">
      {data.map((d, i) => {
        const h = Math.max(2, scaleY(d.value));
        const x = pad + i * (barW + gap);
        return (
          <rect
            key={d.label}
            x={x}
            y={height - pad - h}
            width={barW}
            height={h}
            rx={2}
            fill={color}
            opacity={highlightIndex === undefined || i === highlightIndex ? 1 : 0.45}
          />
        );
      })}
      {average !== undefined ? (
        (() => {
          const y = height - pad - scaleY(average);
          return <line x1={pad} y1={y} x2={width - pad} y2={y} stroke="#B7791F" strokeWidth={1} strokeDasharray="3 3" />;
        })()
      ) : null}
    </svg>
  );
}
