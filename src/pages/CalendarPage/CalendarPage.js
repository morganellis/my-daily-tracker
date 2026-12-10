import { useMemo } from "react"
import { ScrollView } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import PageHeader from "../../components/PageHeader"
import PrevNextNav from "../../components/PrevNextNav"
import { addMonths, formatMonthLabel, monthDays, todayKey } from "../../utils/dates"
import { dayStatus, minimumProgress } from "../../utils/status"
import { useStore } from "../../store"
import CalendarLegend from "./CalendarLegend"
import MonthGrid from "./MonthGrid"
import styles from "./styles"

const CalendarPage = ({ navigation }) => {
  const items = useStore((s) => s.items)
  const schedules = useStore((s) => s.schedules)
  const completions = useStore((s) => s.completions)
  const calendarMonth = useStore((s) => s.calendarMonth)
  const setCalendarMonth = useStore((s) => s.setCalendarMonth)
  const setSelectedDate = useStore((s) => s.setSelectedDate)

  const today = todayKey()
  const { year, month } = calendarMonth

  const days = useMemo(() => {
    const state = { items, schedules, completions }

    return monthDays(year, month).map((date) => {
      if (!date) return null

      return {
        date,
        status: dayStatus(state, date, today),
        progress: minimumProgress(state, date),
      }
    })
  }, [items, schedules, completions, year, month, today])

  const addAction = {
    icon: "plus-thick",
    label: "Add item",
    onPress: () => navigation.navigate("ItemForm", { date: today }),
  }

  const openDay = (date) => {
    setSelectedDate(date)
    navigation.navigate("Daily")
  }

  return (
    <SafeAreaView style={styles.page} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <PageHeader title="Calendar" action={addAction} />
        <PrevNextNav
          label={formatMonthLabel(year, month)}
          onPrev={() => setCalendarMonth(addMonths(calendarMonth, -1))}
          onNext={() => setCalendarMonth(addMonths(calendarMonth, 1))}
        />
        <MonthGrid days={days} today={today} onSelectDay={openDay} />
        <CalendarLegend />
      </ScrollView>
    </SafeAreaView>
  )
}

export default CalendarPage
