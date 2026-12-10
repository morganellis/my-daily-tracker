import { useMemo } from "react"
import { ScrollView, Text } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import PageHeader from "../../components/PageHeader"
import PrevNextNav from "../../components/PrevNextNav"
import { addDays, formatDayLabel } from "../../utils/dates"
import { completedCount, itemsOn } from "../../utils/status"
import { useStore } from "../../store"
import ListItem from "./ListItem"
import styles from "./styles"

const DailyPage = ({ navigation }) => {
  const items = useStore((s) => s.items)
  const schedules = useStore((s) => s.schedules)
  const completions = useStore((s) => s.completions)
  const selectedDate = useStore((s) => s.selectedDate)
  const setSelectedDate = useStore((s) => s.setSelectedDate)
  const toggleCompletion = useStore((s) => s.toggleCompletion)

  const addAction = {
    icon: "plus-thick",
    label: "Add item",
    onPress: () => navigation.navigate("ItemForm"),
  }

  const dayItems = useMemo(
    () => itemsOn(items, schedules, selectedDate),
    [items, schedules, selectedDate],
  )

  return (
    <SafeAreaView style={styles.page} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <PageHeader title="Daily" action={addAction} />

        <PrevNextNav
          label={formatDayLabel(selectedDate)}
          onPrev={() => setSelectedDate(addDays(selectedDate, -1))}
          onNext={() => setSelectedDate(addDays(selectedDate, 1))}
        />

        {!dayItems.length && (
          <Text style={styles.emptyMessage}>Nothing scheduled for this day.</Text>
        )}

        {dayItems.map((item) => {
          return (
            <ListItem
              key={item.id}
              item={item}
              completedSlots={completions[selectedDate]?.[item.id] ?? []}
              count={completedCount(completions, item.id, selectedDate, item.goal)}
              onToggle={(slot) => toggleCompletion(item.id, slot, item.goal)}
              onEdit={() => navigation.navigate("ItemForm", { itemId: item.id })}
            />
          )
        })}
      </ScrollView>
    </SafeAreaView>
  )
}

export default DailyPage
