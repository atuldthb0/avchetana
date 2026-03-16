const palette = {
  // Avchetana Dark Theme Colors
  forestGreen: "#2E4A34",
  refinedGold: "#B89666",
  softSage: "#2A3A33",
  mistGray: "#2F3A36",
  mutedSage: "#8A9A8A",
  softGold: "#A68F73",

  // Original dark palette for fallback
  neutral900: "#FFFFFF",
  neutral800: "#F4F2F1",
  neutral700: "#D7CEC9",
  neutral600: "#B6ACA6",
  neutral500: "#978F8A",
  neutral400: "#564E4A",
  neutral300: "#3C3836",
  neutral200: "#191015",
  neutral100: "#000000",

  primary600: "#F4E0D9",
  primary500: "#E8C1B4",
  primary400: "#DDA28E",
  primary300: "#D28468",
  primary200: "#C76542",
  primary100: "#A54F31",

  secondary500: "#DCDDE9",
  secondary400: "#BCC0D6",
  secondary300: "#9196B9",
  secondary200: "#626894",
  secondary100: "#41476E",

  accent500: "#FFEED4",
  accent400: "#FFE1B2",
  accent300: "#FDD495",
  accent200: "#FBC878",
  accent100: "#FFBB50",

  angry100: "#F2D6CD",
  angry500: "#C03403",

  overlay20: "rgba(25, 16, 21, 0.2)",
  overlay50: "rgba(25, 16, 21, 0.5)",
} as const

export const colors = {
  palette,
  transparent: "rgba(0, 0, 0, 0)",
  text: palette.forestGreen,
  textDim: palette.mutedSage,
  background: palette.softSage,
  border: palette.softGold,
  tint: palette.refinedGold,
  tintInactive: palette.mutedSage,
  separator: palette.softGold,
  error: palette.angry500,
  errorBackground: palette.angry100,
  /**
   * Avchetana Theme Specific Colors
   */
  avchetana: {
    forestGreen: palette.forestGreen,
    refinedGold: palette.refinedGold,
    softSage: palette.softSage,
    mistGray: palette.mistGray,
    mutedSage: palette.mutedSage,
    softGold: palette.softGold,
  },
} as const
