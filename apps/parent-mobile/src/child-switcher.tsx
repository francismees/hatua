// Child switcher — Instagram-style bottom sheet for flipping between sibling profiles.

import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Check, Settings, UserPlus } from "lucide-react-native";
import { FONT, HT, Avatar, demoMedia } from "@hatua/mobile-ui";
import { parentChildren, type ParentChildId } from "@hatua/demo-data";
import type { Nav } from "./navigation";
import { useActiveChild } from "./child-context";

const CHILD_COLORS: Record<ParentChildId, { bg: string; fg: string }> = {
  leo: { bg: HT.s100, fg: HT.s800 },
  maya: { bg: HT.t300, fg: HT.primary }
};

export function ChildSwitcher({ nav }: { nav: Nav }) {
  const insets = useSafeAreaInsets();
  const active = useActiveChild();
  return (
    <View style={StyleSheet.absoluteFill}>
      <Pressable
        onPress={nav.closeChildSwitcher}
        style={[StyleSheet.absoluteFill, { backgroundColor: "rgba(14,30,60,0.55)" }]}
      />
      <View style={[styles.sheet, { paddingBottom: insets.bottom + 12 }]}>
        <View style={{ alignItems: "center", paddingTop: 12, paddingBottom: 6 }}>
          <View style={{ width: 36, height: 4, borderRadius: 99, backgroundColor: HT.border }} />
        </View>
        <Text style={styles.title}>Switch child</Text>
        {parentChildren.map((child) => {
          const on = child.id === active;
          const colors = CHILD_COLORS[child.id];
          return (
            <Pressable
              key={child.id}
              onPress={() => {
                nav.setChild(child.id);
                nav.closeChildSwitcher();
              }}
              accessibilityRole="button"
              accessibilityState={{ selected: on }}
              style={styles.row}
            >
              <Avatar initial={child.initial} size={48} bg={colors.bg} fg={colors.fg} source={demoMedia(child.avatarKey)} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: FONT.bold, fontSize: 16, color: HT.text }}>{child.name}</Text>
                <Text style={{ fontFamily: FONT.regular, fontSize: 13, color: HT.text3, marginTop: 1 }}>
                  {child.classLabel}
                </Text>
              </View>
              <View style={[styles.radio, on ? styles.radioOn : null]}>
                {on ? <Check size={13} color="#fff" /> : null}
              </View>
            </Pressable>
          );
        })}
        <View style={styles.divider} />
        <Pressable style={styles.row}>
          <View style={styles.utilIcon}>
            <UserPlus size={20} color={HT.secondary} />
          </View>
          <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: HT.text2, flex: 1 }}>
            Link another child
          </Text>
        </Pressable>
        <Pressable
          onPress={() => {
            nav.closeChildSwitcher();
            nav.openProfile();
          }}
          style={styles.row}
        >
          <View style={styles.utilIcon}>
            <Settings size={20} color={HT.secondary} />
          </View>
          <Text style={{ fontFamily: FONT.semibold, fontSize: 15, color: HT.text2, flex: 1 }}>
            Account & settings
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: HT.surface,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    shadowColor: "#15294F",
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.18,
    shadowRadius: 40,
    elevation: 20
  },
  title: {
    fontFamily: FONT.bold,
    fontSize: 17,
    color: HT.text,
    textAlign: "center",
    paddingVertical: 10
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingHorizontal: 20,
    paddingVertical: 12
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: HT.borderStrong,
    alignItems: "center",
    justifyContent: "center"
  },
  radioOn: {
    backgroundColor: HT.secondary,
    borderColor: HT.secondary
  },
  divider: {
    height: 1,
    backgroundColor: HT.border,
    marginVertical: 6,
    marginHorizontal: 20
  },
  utilIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: HT.s50,
    alignItems: "center",
    justifyContent: "center"
  }
});
