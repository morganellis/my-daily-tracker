import { Text, View } from "react-native"
import styles, { statusStyles } from "./styles"

const legendEntries = [
  { status: "goal", label: "Stretch goal achieved" },
  { status: "minimum", label: "Daily minimum complete" },
  { status: "inProgress", label: "In progress" },
  { status: "incomplete", label: "Incomplete" },
]

const CalendarLegend = () => {
  return (
    <View style={styles.legend}>
      {legendEntries.map(({ status, label }) => {
        return (
          <View key={status} style={styles.legendEntry}>
            <View style={[styles.legendSwatch, statusStyles[status]]} />
            <Text style={styles.legendLabel}>{label}</Text>
          </View>
        )
      })}
    </View>
  )
}

export default CalendarLegend
