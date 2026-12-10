import { SafeAreaView } from "react-native-safe-area-context"
import PageHeader from "../../components/PageHeader"
import styles from "./styles"

const CalendarPage = () => {
  return (
    <SafeAreaView style={styles.page} edges={["top"]}>
      <PageHeader title="Calendar" />
    </SafeAreaView>
  )
}

export default CalendarPage
