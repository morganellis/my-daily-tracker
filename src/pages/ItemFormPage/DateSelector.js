import { Pressable, Text, View } from "react-native"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import { DateTimePickerAndroid } from "@react-native-community/datetimepicker"
import { formatShortDate, fromDateKey, toDateKey, todayKey } from "../../utils/dates"
import { colors } from "../../theme"
import styles from "./styles"

const DateSelector = ({ dates, onChange }) => {
  const addDate = () => {
    DateTimePickerAndroid.open({
      value: fromDateKey(dates.at(-1) ?? todayKey()),
      mode: "date",
      onChange: (event, date) => {
        const key = toDateKey(date)
        if (event.type === "set" && !dates.includes(key)) onChange([...dates, key].sort())
      },
    })
  }

  const removeDate = (date) => onChange(dates.filter((d) => d !== date))

  return (
    <View>
      <Text style={styles.helperText}>On these dates:</Text>

      <View style={styles.dateChips}>
        {dates.map((date) => {
          return (
            <Pressable
              key={date}
              style={styles.dateChip}
              onPress={() => removeDate(date)}
              accessibilityLabel={`Remove ${formatShortDate(date)}`}
            >
              <Text style={styles.dateChipText}>{formatShortDate(date)}</Text>
              <MaterialCommunityIcons name="close-thick" size={20} color={colors.text.secondary} />
            </Pressable>
          )
        })}
      </View>

      <Pressable style={styles.secondaryButton} onPress={addDate}>
        <MaterialCommunityIcons name="plus-thick" size={24} color={colors.text.primary} />
        <Text style={styles.secondaryButtonText}>Add date</Text>
      </Pressable>
    </View>
  )
}

export default DateSelector
