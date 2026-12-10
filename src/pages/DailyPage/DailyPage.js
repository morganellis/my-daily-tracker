import { useCallback, useMemo } from "react"
import { Text } from "react-native"
import Animated, { useAnimatedRef } from "react-native-reanimated"
import { SafeAreaView } from "react-native-safe-area-context"
import Sortable from "react-native-sortables"
import PageHeader from "../../components/PageHeader"
import PrevNextNav from "../../components/PrevNextNav"
import { addDays, formatDayLabel } from "../../utils/dates"
import { completedCount, itemsOn } from "../../utils/status"
import { useStore } from "../../store"
import { mergeVisibleOrder } from "./dailyPageUtils"
import ListItem from "./ListItem"
import styles from "./styles"

const DailyPage = ({ navigation }) => {
  const items = useStore((s) => s.items)
  const schedules = useStore((s) => s.schedules)
  const completions = useStore((s) => s.completions)
  const selectedDate = useStore((s) => s.selectedDate)
  const setSelectedDate = useStore((s) => s.setSelectedDate)
  const toggleCompletion = useStore((s) => s.toggleCompletion)
  const reorderItems = useStore((s) => s.reorderItems)
  const scrollRef = useAnimatedRef()

  const addAction = {
    icon: "plus-thick",
    label: "Add item",
    onPress: () => navigation.navigate("ItemForm"),
  }

  const dayItems = useMemo(
    () => itemsOn(items, schedules, selectedDate),
    [items, schedules, selectedDate],
  )

  const renderItem = useCallback(
    ({ item }) => {
      return (
        <ListItem
          item={item}
          completedSlots={completions[selectedDate]?.[item.id] ?? []}
          count={completedCount(completions, item.id, selectedDate, item.goal)}
          onToggle={(slot) => toggleCompletion(item.id, slot, item.goal)}
          onEdit={() => navigation.navigate("ItemForm", { itemId: item.id })}
        />
      )
    },
    [completions, selectedDate, toggleCompletion, navigation],
  )

  const saveOrder = ({ data }) => {
    const allIds = items.map((item) => item.id)
    reorderItems(
      mergeVisibleOrder(
        allIds,
        data.map((item) => item.id),
      ),
    )
  }

  return (
    <SafeAreaView style={styles.page} edges={["top"]}>
      <Animated.ScrollView ref={scrollRef} contentContainerStyle={styles.content}>
        <PageHeader title="Daily" action={addAction} />

        <PrevNextNav
          label={formatDayLabel(selectedDate)}
          onPrev={() => setSelectedDate(addDays(selectedDate, -1))}
          onNext={() => setSelectedDate(addDays(selectedDate, 1))}
        />

        {!dayItems.length && (
          <Text style={styles.emptyMessage}>Nothing scheduled for this day.</Text>
        )}

        <Sortable.Grid
          columns={1}
          data={dayItems}
          renderItem={renderItem}
          keyExtractor={(item) => String(item.id)}
          onDragEnd={saveOrder}
          scrollableRef={scrollRef}
          dragActivationDelay={300}
          overDrag="vertical"
          activeItemScale={1.03}
          inactiveItemOpacity={0.4}
        />
      </Animated.ScrollView>
    </SafeAreaView>
  )
}

export default DailyPage
