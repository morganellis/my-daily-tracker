import { Pressable, Text, View } from "react-native"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import { colors } from "../../theme"
import styles from "./styles"

const CountStepper = ({ label, value, min, onChange }) => {
  const atMin = value <= min

  return (
    <View style={styles.countStepper}>
      <Text style={styles.countStepperLabel}>{label}</Text>

      <View style={styles.countStepperControls}>
        <Pressable
          style={[styles.countStepperButton, atMin && styles.disabled]}
          disabled={atMin}
          onPress={() => onChange(value - 1)}
          accessibilityLabel={`Decrease ${label}`}
        >
          <MaterialCommunityIcons name="minus-thick" size={30} color={colors.text.primary} />
        </Pressable>

        <Text style={styles.countStepperValue}>{value}</Text>

        <Pressable
          style={styles.countStepperButton}
          onPress={() => onChange(value + 1)}
          accessibilityLabel={`Increase ${label}`}
        >
          <MaterialCommunityIcons name="plus-thick" size={30} color={colors.text.primary} />
        </Pressable>
      </View>
    </View>
  )
}

export default CountStepper
