import { StyleSheet } from "react-native"
import { borderRadius, colors, fontFamily, fontSize, spacing } from "../../theme"

export default StyleSheet.create({
  nav: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },

  navButton: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: borderRadius.button,
    backgroundColor: colors.background.button,
  },

  label: {
    color: colors.text.primary,
    fontSize: fontSize.body,
    fontFamily: fontFamily.bold,
  },
})
