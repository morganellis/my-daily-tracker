import { Text } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import PageHeader from "../../components/PageHeader"
import styles from "./styles"

const ItemFormPage = ({ navigation, route }) => {
  const isEditing = Boolean(route.params?.itemId)
  const closeAction = { icon: "close", label: "Close", onPress: navigation.goBack }

  return (
    <SafeAreaView style={styles.page} edges={["top"]}>
      <PageHeader title={isEditing ? "Edit item" : "New item"} action={closeAction} />
      <Text style={styles.placeholder}>Item form coming next</Text>
    </SafeAreaView>
  )
}

export default ItemFormPage
