// Watermarked image. A render-time overlay (not pixel compositing) so any surface that
// shows a captured photo renders it watermarked: the live camera preview, the teacher
// queue thumbnail, and the parent feed card all pass through this one component.

import type { ReactNode } from "react";
import { Image, StyleSheet, Text, View, type ImageSourcePropType, type StyleProp, type ViewStyle } from "react-native";
import { FONT } from "./theme";

export function Watermarked({
  source,
  style,
  label,
  timestamp,
  compact = false,
  children
}: {
  source: ImageSourcePropType;
  style?: StyleProp<ViewStyle>;
  label?: string;
  timestamp?: string;
  compact?: boolean;
  children?: ReactNode;
}) {
  return (
    <View style={[{ overflow: "hidden" }, style]}>
      <Image source={source} style={StyleSheet.absoluteFill} resizeMode="cover" />
      {label || timestamp ? (
        <View style={[styles.mark, compact ? styles.markCompact : null]}>
          {label ? (
            <Text style={[styles.markText, compact ? styles.markTextCompact : null]} numberOfLines={1}>
              {label}
            </Text>
          ) : null}
          {timestamp ? (
            <Text style={[styles.markSub, compact ? styles.markSubCompact : null]} numberOfLines={1}>
              {timestamp}
            </Text>
          ) : null}
        </View>
      ) : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  mark: {
    position: "absolute",
    right: 8,
    bottom: 8,
    backgroundColor: "rgba(21,41,79,0.42)",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignItems: "flex-end"
  },
  markCompact: {
    right: 5,
    bottom: 5,
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 6
  },
  markText: {
    fontFamily: FONT.semibold,
    fontSize: 11,
    color: "rgba(255,255,255,0.92)"
  },
  markTextCompact: {
    fontSize: 8
  },
  markSub: {
    fontFamily: FONT.regular,
    fontSize: 9.5,
    color: "rgba(255,255,255,0.72)",
    marginTop: 1
  },
  markSubCompact: {
    fontSize: 7
  }
});
