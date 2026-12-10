import { Pressable, Text, View } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { colors } from "../../theme"
import styles from "./styles"

const PageHeader = ({ title, action }) => {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>{title}</Text>
      {action && (
        <Pressable
          style={styles.actionButton}
          onPress={action.onPress}
          accessibilityLabel={action.label}
        >
          <Ionicons name={action.icon} size={32} color={colors.text.primary} />
        </Pressable>
      )}
    </View>
  )
}

export default PageHeader
