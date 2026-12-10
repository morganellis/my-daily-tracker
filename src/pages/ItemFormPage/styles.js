import { StyleSheet } from "react-native"
import { borderRadius, colors, fontFamily, fontSize, palette, spacing } from "../../theme"

export default StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: colors.background.page,
  },

  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
  },

  section: {
    marginTop: spacing.lg,
    gap: spacing.md,
  },

  fieldLabel: {
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
    color: colors.text.label,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.caption,
  },

  textInput: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    color: colors.text.primary,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.body,
    backgroundColor: colors.background.card,
    borderWidth: 1,
    borderColor: colors.border.outline,
    borderRadius: borderRadius.button,
  },

  countStepper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: spacing.lg,
  },

  countStepperLabel: {
    color: colors.text.primary,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.body,
  },

  countStepperControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },

  countStepperButton: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: borderRadius.button,
    backgroundColor: colors.background.button,
  },

  countStepperValue: {
    minWidth: 40,
    color: colors.text.primary,
    fontSize: fontSize.body,
    fontFamily: fontFamily.bold,
    textAlign: "center",
  },

  recurringToggle: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },

  recurringLabel: {
    color: colors.text.primary,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.body,
  },

  helperText: {
    color: colors.text.secondary,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.caption,
  },

  dateChips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
    marginVertical: spacing.md,
  },

  dateChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.button,
    backgroundColor: colors.background.button,
  },

  dateChipText: {
    color: colors.text.primary,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.caption,
  },

  buttonRow: {
    flexDirection: "row",
    gap: spacing.sm,
  },

  secondaryButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    minHeight: 52,
    borderRadius: borderRadius.button,
    backgroundColor: colors.background.button,
  },

  secondaryButtonText: {
    color: colors.text.primary,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.caption,
  },

  saveButton: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 56,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderRadius: borderRadius.button,
    backgroundColor: palette.jade,
  },

  saveButtonText: {
    color: colors.text.primary,
    fontSize: fontSize.body,
    fontFamily: fontFamily.bold,
  },

  disabled: {
    opacity: 0.4,
  },
})
