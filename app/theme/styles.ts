import { ViewStyle } from "react-native"

import { colors } from "./colors"
import { spacing } from "./spacing"

/* Use this file to define styles that are used in multiple places in your app. */
export const $styles = {
  row: { flexDirection: "row" } as ViewStyle,
  flex1: { flex: 1 } as ViewStyle,
  flexWrap: { flexWrap: "wrap" } as ViewStyle,

  container: {
    paddingTop: spacing.lg + spacing.xl,
    paddingHorizontal: spacing.lg,
  } as ViewStyle,

  toggleInner: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  } as ViewStyle,

  // Avchetana Custom Shadows
  customShadow: {
    shadowColor: colors.avchetana.forestGreen,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  } as ViewStyle,

  fabShadow: {
    shadowColor: colors.avchetana.forestGreen,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  } as ViewStyle,

  // Avchetana Rounded Corners
  roundedCard: {
    borderRadius: 12,
  } as ViewStyle,

  roundedFull: {
    borderRadius: 9999,
  } as ViewStyle,

  // Avchetana Border Styles
  borderAccent: {
    borderWidth: 1,
    borderColor: colors.avchetana.softGold,
  } as ViewStyle,

  borderAccentThick: {
    borderWidth: 4,
    borderColor: colors.avchetana.softGold,
  } as ViewStyle,

  // Avchetana Background Styles
  bgMain: {
    backgroundColor: colors.avchetana.softSage,
  } as ViewStyle,

  bgSecondary: {
    backgroundColor: colors.avchetana.mistGray,
  } as ViewStyle,

  bgPrimary: {
    backgroundColor: colors.avchetana.forestGreen,
  } as ViewStyle,

  bgAccent: {
    backgroundColor: colors.avchetana.refinedGold,
  } as ViewStyle,
}
