import { StyleSheet } from "react-native"
import { borderRadius, colors, fontSize } from "../../theme"

export default StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  title: {
    color: colors.text.primary,
    fontSize: fontSize.pageTitle,
    fontWeight: "700",
    letterSpacing: -0.8,
  },

  actionButton: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: borderRadius.button,
    backgroundColor: colors.background.button,
  },
})
