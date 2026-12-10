import { StyleSheet } from "react-native"
import { borderRadius, colors, fontFamily, fontSize, spacing } from "../../theme"

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: colors.background.page,
  },

  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -spacing.xs / 2,
  },

  dayCell: {
    width: `${100 / 7}%`,
    padding: spacing.xs / 2,
  },

  weekday: {
    paddingVertical: spacing.xs,
    color: colors.text.secondary,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.caption,
    textAlign: "center",
  },

  day: {
    aspectRatio: 1,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    borderRadius: borderRadius.calendarDay,
  },

  progressFill: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.status.minimum,
  },

  dayToday: {
    borderWidth: 2,
    borderColor: colors.text.primary,
  },

  dayNumber: {
    color: colors.text.primary,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.caption,
  },

  dayNumberToday: {
    fontFamily: fontFamily.bold,
  },

  dayNumberFuture: {
    color: colors.text.disabled,
  },

  goal: {
    backgroundColor: colors.status.goal,
  },

  minimum: {
    backgroundColor: colors.status.minimum,
  },

  inProgress: {
    borderWidth: 1,
    borderColor: colors.status.minimum,
  },

  incomplete: {
    borderWidth: 1,
    borderColor: colors.border.incompleteDay,
  },

  legend: {
    gap: spacing.sm,
    marginTop: spacing.xl,
  },

  legendEntry: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },

  legendSwatch: {
    width: 18,
    height: 18,
    borderRadius: borderRadius.checkbox / 2,
  },

  legendLabel: {
    color: colors.text.label,
    fontFamily: fontFamily.regular,
    fontSize: fontSize.caption,
  },
})

export const progressFillHeight = (progress) => ({ height: `${progress * 100}%` })

export const statusStyles = {
  goal: styles.goal,
  minimum: styles.minimum,
  inProgress: styles.inProgress,
  incomplete: styles.incomplete,
}

export default styles
