// Warm, lightweight charts for the mobile apps, built on the already-installed
// react-native-svg. Intentionally not clinical: soft arcs and mini bars for the parent
// Growth domain trends.

import { View, Text } from "react-native";
import Svg, { Circle, Rect } from "react-native-svg";
import { FONT, HT } from "./theme";

export function ProgressArc({
  value,
  size = 72,
  strokeWidth = 8,
  color = HT.secondary,
  trackColor = "rgba(21,41,79,0.08)",
  label,
  sublabel
}: {
  value: number; // 0..1
  size?: number;
  strokeWidth?: number;
  color?: string;
  trackColor?: string;
  label?: string;
  sublabel?: string;
}) {
  const clamped = Math.max(0, Math.min(1, value));
  const r = (size - strokeWidth) / 2;
  const c = 2 * Math.PI * r;
  const center = size / 2;
  return (
    <View style={{ alignItems: "center", width: size }}>
      <View style={{ width: size, height: size }}>
        <Svg width={size} height={size}>
          <Circle cx={center} cy={center} r={r} stroke={trackColor} strokeWidth={strokeWidth} fill="none" />
          <Circle
            cx={center}
            cy={center}
            r={r}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={`${c} ${c}`}
            strokeDashoffset={c * (1 - clamped)}
            transform={`rotate(-90 ${center} ${center})`}
          />
        </Svg>
        {label ? (
          <View style={{ position: "absolute", inset: 0, alignItems: "center", justifyContent: "center" }}>
            <Text style={{ fontFamily: FONT.bold, fontSize: size * 0.24, color: HT.text }}>{label}</Text>
          </View>
        ) : null}
      </View>
      {sublabel ? (
        <Text style={{ fontFamily: FONT.medium, fontSize: 11, color: HT.text3, marginTop: 6, textAlign: "center" }}>
          {sublabel}
        </Text>
      ) : null}
    </View>
  );
}

export function MiniBarRow({
  data,
  width = 120,
  height = 36,
  color = HT.secondary,
  activeIndex
}: {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  activeIndex?: number;
}) {
  const max = Math.max(1, ...data);
  const gap = 3;
  const barW = data.length > 0 ? (width - gap * (data.length - 1)) / data.length : width;
  return (
    <Svg width={width} height={height}>
      {data.map((v, i) => {
        const h = Math.max(2, (v / max) * height);
        return (
          <Rect
            key={i}
            x={i * (barW + gap)}
            y={height - h}
            width={barW}
            height={h}
            rx={2}
            fill={i === activeIndex ? HT.primary : color}
            opacity={i === activeIndex ? 1 : 0.55}
          />
        );
      })}
    </Svg>
  );
}
