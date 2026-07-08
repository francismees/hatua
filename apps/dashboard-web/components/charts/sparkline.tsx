// Pure server-rendered sparkline. No client JS. Used for posting trend and satisfaction
// trend. Renders a smooth-ish polyline with an optional soft area fill and end dot.

export function Sparkline({
  data,
  width = 140,
  height = 36,
  stroke = "#3B93B0",
  fill = "rgba(59,147,176,0.12)",
  showDot = "last",
  domain
}: {
  data: number[];
  width?: number;
  height?: number;
  stroke?: string;
  fill?: string;
  showDot?: "last" | "all" | "none";
  domain?: [number, number];
}) {
  if (data.length === 0) return null;
  const pad = 3;
  const min = domain ? domain[0] : Math.min(...data);
  const max = domain ? domain[1] : Math.max(...data);
  const span = max - min || 1;
  const stepX = data.length > 1 ? (width - pad * 2) / (data.length - 1) : 0;
  const points = data.map((v, i) => {
    const x = pad + i * stepX;
    const y = height - pad - ((v - min) / span) * (height - pad * 2);
    return [x, y] as const;
  });
  const line = points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${pad},${height - pad} ${line} ${(width - pad).toFixed(1)},${height - pad}`;
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-hidden="true">
      {fill ? <polyline points={area} fill={fill} stroke="none" /> : null}
      <polyline points={line} fill="none" stroke={stroke} strokeWidth={1.75} strokeLinejoin="round" strokeLinecap="round" />
      {showDot === "all"
        ? points.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1.8} fill={stroke} />)
        : showDot === "last"
          ? (() => {
              const [x, y] = points[points.length - 1];
              return <circle cx={x} cy={y} r={2.4} fill={stroke} />;
            })()
          : null}
    </svg>
  );
}
