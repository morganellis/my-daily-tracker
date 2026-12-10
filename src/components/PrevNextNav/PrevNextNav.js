import { Pressable, Text, View } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { colors } from "../../theme"
import styles from "./styles"

const PrevNextNav = ({ label, onPrev, onNext }) => {
  return (
    <View style={styles.nav}>
      <Pressable style={styles.navButton} onPress={onPrev} accessibilityLabel="Previous">
        <Ionicons name="chevron-back" size={26} color={colors.text.primary} />
      </Pressable>
      <Text style={styles.label}>{label}</Text>
      <Pressable style={styles.navButton} onPress={onNext} accessibilityLabel="Next">
        <Ionicons name="chevron-forward" size={26} color={colors.text.primary} />
      </Pressable>
    </View>
  )
}

export default PrevNextNav
