import { Text, View } from "react-native"
import Animated, { interpolateColor, useAnimatedStyle } from "react-native-reanimated"
import Sortable, { useItemContext } from "react-native-sortables"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import { itemStatus } from "../../utils/status"
import { colors } from "../../theme"
import Checkbox from "./Checkbox"
import styles from "./styles"

const statusMessage = (status, remaining, hasStretchGoal) => {
  if (status === "goal") return hasStretchGoal ? "Stretch goal achieved!" : "Goal achieved!"
  if (status === "minimum") return "Daily complete!"

  return `${remaining} min remaining`
}

const ListItem = ({ item, completedSlots, count, onToggle, onEdit }) => {
  const { title, minimum, goal } = item
  const slots = [...Array(goal).keys()]
  const { activationAnimationProgress } = useItemContext()

  const dragHighlight = useAnimatedStyle(() => {
    const background = [colors.background.page, colors.background.card]

    return {
      backgroundColor: interpolateColor(activationAnimationProgress.value, [0, 1], background),
    }
  })

  return (
    <Animated.View style={[styles.listItem, dragHighlight]}>
      <View style={styles.listItemHeader}>
        <View style={styles.listItemTitleGroup}>
          <Text style={styles.listItemTitle}>{title}</Text>
          <Sortable.Touchable onTap={onEdit} accessibilityLabel={`Edit ${title}`}>
            <MaterialCommunityIcons name="pencil" size={20} color={colors.text.secondary} />
          </Sortable.Touchable>
        </View>

        <Text style={styles.listItemCount}>
          {count} / {goal}
        </Text>
      </View>

      <View style={styles.checkboxGrid}>
        {slots.map((slot) => {
          return (
            <Checkbox
              key={slot}
              checked={completedSlots.includes(slot)}
              isGoalSlot={slot >= minimum}
              onPress={() => onToggle(slot)}
            />
          )
        })}
      </View>

      <View style={styles.listItemFooter}>
        <Text style={styles.listItemCaption}>
          Min {minimum} · Goal {goal}
        </Text>
        <Text style={styles.listItemCaption}>
          {statusMessage(itemStatus(count, item), minimum - count, goal > minimum)}
        </Text>
      </View>

      <View style={styles.listItemDivider} />
    </Animated.View>
  )
}

export default ListItem
