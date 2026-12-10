import { StyleSheet } from "react-native"
import { colors, fontSize, spacing } from "../../theme"

export default StyleSheet.create({
  page: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    backgroundColor: colors.background.page,
  },

  placeholder: {
    marginTop: spacing.lg,
    color: colors.text.secondary,
    fontSize: fontSize.body,
  },
})
