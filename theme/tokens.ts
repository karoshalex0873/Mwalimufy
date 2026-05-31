export const colors = {
  primary: {
    purple: "#6C4EF5",
    deepPurple: "#5B38F6",
    blue: "#4D8BFF",
    green: "#21C168",
  },
  semantic: {
    success: "#21C168",
    warning: "#FFC800",
    streak: "#FF8A00",
    error: "#FF4D4F",
    info: "#4D8BFF",
  },
  neutral: {
    textPrimary: "#0D132B",
    textSecondary: "#6B7280",
    border: "#E5E7EB",
    surface: "#F6F7FB",
    background: "#FFFFFF",
  },
} as const;

export const typography = {
  h1: {
    fontFamily: "Poppins-Bold",
    fontSize: 32,
    lineHeight: 38.4,
  },
  h2: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 24,
    lineHeight: 31.2,
  },
  h3: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 20,
    lineHeight: 26,
  },
  h4: {
    fontFamily: "Poppins-Medium",
    fontSize: 16,
    lineHeight: 22.4,
  },
  bodyLarge: {
    fontFamily: "Poppins-Regular",
    fontSize: 16,
    lineHeight: 25.6,
  },
  bodyMedium: {
    fontFamily: "Poppins-Regular",
    fontSize: 14,
    lineHeight: 22.4,
  },
  bodySmall: {
    fontFamily: "Poppins-Regular",
    fontSize: 13,
    lineHeight: 20.8,
  },
  caption: {
    fontFamily: "Poppins-Regular",
    fontSize: 11,
    lineHeight: 15.4,
  },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
} as const;

export const shadows = {
  card: "0px 2px 8px rgba(108, 78, 245, 0.08)",
  floating: "0px 8px 24px rgba(108, 78, 245, 0.12)",
} as const;

export const designTokens = {
  colors,
  typography,
  spacing,
  radius,
  shadows,
} as const;
