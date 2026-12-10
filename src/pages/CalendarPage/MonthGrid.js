import { Pressable, Text, View } from "react-native"
import { formatDayLabel } from "../../utils/dates"
import styles, { progressFillHeight, statusStyles } from "./styles"

const weekdays = ["S", "M", "T", "W", "T", "F", "S"]

const MonthGrid = ({ days, today, onSelectDay }) => {
  return (
    <View style={styles.grid}>
      {weekdays.map((weekday, i) => {
        return (
          <View key={`weekday-${i}`} style={styles.dayCell}>
            <Text style={styles.weekday}>{weekday}</Text>
          </View>
        )
      })}

      {days.map((day, i) => {
        if (!day) return <View key={`blank-${i}`} style={styles.dayCell} />

        const isToday = day.date === today
        const isFuture = day.date > today

        return (
          <View key={day.date} style={styles.dayCell}>
            <Pressable
              style={[styles.day, statusStyles[day.status], isToday && styles.dayToday]}
              disabled={isFuture}
              onPress={() => onSelectDay(day.date)}
              accessibilityLabel={formatDayLabel(day.date)}
            >
              {day.status === "inProgress" && (
                <View style={[styles.progressFill, progressFillHeight(day.progress)]} />
              )}

              <Text
                style={[
                  styles.dayNumber,
                  isFuture && styles.dayNumberFuture,
                  isToday && styles.dayNumberToday,
                ]}
              >
                {Number(day.date.slice(-2))}
              </Text>
            </Pressable>
          </View>
        )
      })}
    </View>
  )
}

export default MonthGrid
