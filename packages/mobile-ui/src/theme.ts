// Hatua Parent App design tokens — ported from the design prototype (icons-base.jsx)

export const HT = {
  primary: "#1E3C72",
  p900: "#0E1E3C",
  p800: "#15294F",
  p600: "#2A4E8C",
  p500: "#3A609F",
  p300: "#8AA0C4",
  p200: "#C2CFE3",
  p100: "#E5EBF3",
  p50: "#F2F5FA",
  secondary: "#3B93B0",
  s800: "#246076",
  s700: "#2D7691",
  s500: "#56A6BF",
  s300: "#9ACBDA",
  s100: "#DCEDF2",
  s50: "#EFF7F9",
  tertiary: "#F7DBBC",
  t700: "#E9B98A",
  t600: "#F2CBA1",
  t300: "#FBEAD7",
  t100: "#FEF6EE",
  canvas: "#F8FAFC",
  surface: "#FFFFFF",
  surfaceTint: "#EFF7F9",
  border: "#E3E9F1",
  borderStrong: "#CDD7E5",
  text: "#15294F",
  text2: "#4A5C78",
  text3: "#6B7A93",
  onDark: "#FFFFFF",
  onTertiary: "#1E3C72",
  success: "#2E8B6F",
  successBg: "#E6F2EE",
  warning: "#C98A3C",
  warningBg: "#FBF0DF",
  danger: "#C0492F",
  dangerBg: "#F8E7E2",
  info: "#3B93B0",
  infoBg: "#EFF7F9"
} as const;

// Arctic gradient stops (design HT.grad / HT.gradV)
export const GRADIENT = ["#1E3C72", "#3B93B0"] as const;
export const GRADIENT_SOFT = ["rgba(30,60,114,0.10)", "rgba(59,147,176,0.10)"] as const;

// Poppins font family names as registered by @expo-google-fonts/poppins
export const FONT = {
  regular: "Poppins_400Regular",
  medium: "Poppins_500Medium",
  semibold: "Poppins_600SemiBold",
  bold: "Poppins_700Bold"
} as const;

export const SHADOW_CARD = {
  shadowColor: "#15294F",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.06,
  shadowRadius: 10,
  elevation: 2
} as const;

export const SHADOW_MD = {
  shadowColor: "#15294F",
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.08,
  shadowRadius: 12,
  elevation: 4
} as const;
