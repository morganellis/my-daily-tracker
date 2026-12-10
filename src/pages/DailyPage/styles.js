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

  emptyMessage: {
    marginTop: spacing.xl,
    color: colors.text.secondary,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.body,
    textAlign: "center",
  },

  listItem: {
    marginHorizontal: -spacing.md,
    padding: spacing.md,
    borderRadius: borderRadius.card,
  },

  listItemDivider: {
    position: "absolute",
    left: spacing.md,
    right: spacing.md,
    bottom: 0,
    height: 1,
    backgroundColor: colors.border.divider,
  },

  listItemHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  listItemTitleGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },

  listItemTitle: {
    color: colors.text.primary,
    fontSize: fontSize.itemTitle,
    fontFamily: fontFamily.bold,
  },

  listItemCount: {
    color: colors.text.secondary,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.caption,
  },

  listItemFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.sm,
  },

  listItemCaption: {
    color: colors.text.secondary,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.caption,
  },

  checkboxGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -spacing.xs / 2,
    marginVertical: spacing.sm,
  },

  checkboxCell: {
    width: "12.5%",
    padding: spacing.xs / 2,
  },

  checkbox: {
    aspectRatio: 1,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border.outline,
    borderRadius: borderRadius.checkbox,
  },

  checkboxGoalSlot: {
    borderColor: palette.raspberryMuted,
  },

  checkboxMinimumChecked: {
    backgroundColor: colors.status.minimum,
    borderColor: colors.status.minimum,
  },

  checkboxGoalChecked: {
    backgroundColor: colors.status.goal,
    borderColor: colors.status.goal,
  },
})
