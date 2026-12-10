import { Pressable, Text, View } from "react-native"
import { MaterialCommunityIcons } from "@expo/vector-icons"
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
          <MaterialCommunityIcons name={action.icon} size={34} color={colors.text.primary} />
        </Pressable>
      )}
    </View>
  )
}

export default PageHeader
