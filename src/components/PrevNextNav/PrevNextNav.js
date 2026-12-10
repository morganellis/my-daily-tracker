import { Pressable, Text, View } from "react-native"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import { colors } from "../../theme"
import styles from "./styles"

const PrevNextNav = ({ label, onPrev, onNext }) => {
  return (
    <View style={styles.nav}>
      <Pressable style={styles.navButton} onPress={onPrev} accessibilityLabel="Previous">
        <MaterialCommunityIcons name="chevron-left" size={36} color={colors.text.primary} />
      </Pressable>
      <Text style={styles.label}>{label}</Text>
      <Pressable style={styles.navButton} onPress={onNext} accessibilityLabel="Next">
        <MaterialCommunityIcons name="chevron-right" size={36} color={colors.text.primary} />
      </Pressable>
    </View>
  )
}

export default PrevNextNav
