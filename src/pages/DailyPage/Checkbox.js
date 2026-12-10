import { Pressable, View } from "react-native"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import { colors } from "../../theme"
import styles from "./styles"

const checkedStyle = (isGoalSlot) => {
  return isGoalSlot ? styles.checkboxGoalChecked : styles.checkboxMinimumChecked
}

const Checkbox = ({ checked, isGoalSlot, onPress }) => {
  return (
    <View style={styles.checkboxCell}>
      <Pressable
        style={[
          styles.checkbox,
          isGoalSlot && styles.checkboxGoalSlot,
          checked && checkedStyle(isGoalSlot),
        ]}
        onPress={onPress}
        accessibilityRole="checkbox"
        accessibilityState={{ checked }}
      >
        {checked && (
          <MaterialCommunityIcons name="check-bold" size={24} color={colors.text.primary} />
        )}
      </Pressable>
    </View>
  )
}

export default Checkbox
