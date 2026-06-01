export const colors = {
  brand: {
    primary: "#1E3C72",
    secondary: "#3B93B0",
    tertiary: "#F7DBBC",
    neutral: "#F8FAFC"
  },
  text: {
    primary: "#14233D",
    secondary: "#4B5F7A",
    inverse: "#FFFFFF",
    muted: "#6B7C93"
  },
  surface: {
    canvas: "#F8FAFC",
    card: "#FFFFFF",
    subtle: "#EEF5F8",
    warm: "#F7DBBC"
  },
  border: {
    default: "#D9E4EA",
    strong: "#AFC5D1"
  },
  status: {
    success: "#237A57",
    warning: "#B7791F",
    danger: "#B42318",
    info: "#3B93B0"
  }
} as const;

export const gradients = {
  arctic: "linear-gradient(135deg, #1E3C72 0%, #3B93B0 100%)",
  arcticSoft: "linear-gradient(135deg, rgba(30, 60, 114, 0.12) 0%, rgba(59, 147, 176, 0.12) 100%)"
} as const;

export const spacing = {
  0: "0px",
  1: "4px",
  2: "8px",
  3: "12px",
  4: "16px",
  5: "20px",
  6: "24px",
  8: "32px",
  10: "40px",
  12: "48px",
  16: "64px"
} as const;

export const radius = {
  sm: "6px",
  md: "8px",
  lg: "12px",
  xl: "16px",
  full: "9999px"
} as const;

export const typography = {
  fontFamily: {
    sans: "Poppins, ui-sans-serif, system-ui, sans-serif"
  },
  fontSize: {
    xs: "12px",
    sm: "14px",
    base: "16px",
    lg: "18px",
    xl: "20px",
    "2xl": "24px",
    "3xl": "30px"
  },
  fontWeight: {
    regular: "400",
    medium: "500",
    semibold: "600",
    bold: "700"
  }
} as const;

export const motion = {
  fast: "120ms",
  normal: "180ms",
  slow: "260ms"
} as const;

export const density = {
  parentMobile: 4.5,
  teacherMobile: 5.5,
  directorDashboard: 7,
  internalAdmin: 7
} as const;

export const hatuaTokens = {
  colors,
  gradients,
  spacing,
  radius,
  typography,
  motion,
  density
} as const;

export type HatuaTokens = typeof hatuaTokens;

