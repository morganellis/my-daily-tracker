import { Pressable, Text, View } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { itemStatus } from "../../utils/status"
import { colors } from "../../theme"
import Checkbox from "./Checkbox"
import styles from "./styles"

const statusMessage = (status, remaining) => {
  if (status === "goal") return "Stretch goal achieved!"
  if (status === "minimum") return "Daily minimum complete!"

  return `${remaining} remaining until your daily minimum.`
}

const ListItem = ({ item, completedSlots, count, onToggle, onEdit }) => {
  const { title, minimum, goal } = item
  const slots = [...Array(goal).keys()]

  return (
    <View style={styles.listItem}>

      <View style={styles.listItemHeader}>

        <View style={styles.listItemTitleGroup}>
          <Text style={styles.listItemTitle}>{title}</Text>
          <Pressable onPress={onEdit} hitSlop={12} accessibilityLabel={`Edit ${title}`}>
            <Ionicons name="pencil" size={14} color={colors.text.secondary} />
          </Pressable>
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
          Minimum {minimum} · Goal {goal}
        </Text>
        <Text style={styles.listItemCaption}>
          {statusMessage(itemStatus(count, item), minimum - count)}
        </Text>
      </View>

    </View>
  )
}

export default ListItem
