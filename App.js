import { StyleSheet, Text, View } from "react-native"
import { StatusBar } from "expo-status-bar"

const App = () => (
  <View style={styles.container}>
    <Text style={styles.text}>My Daily Tracker</Text>
    <StatusBar style="light" />
  </View>
)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#101012",
  },
  text: { color: "#f4f4f5", fontSize: 20 },
})

export default App
