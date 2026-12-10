const pad = (n) => String(n).padStart(2, "0")

export const toDateKey = (d) => {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export const fromDateKey = (key) => {
  const [y, m, d] = key.split("-").map(Number)
  return new Date(y, m - 1, d)
}

const todayOffset = __DEV__ ? Number(process.env.EXPO_PUBLIC_TODAY_OFFSET ?? 0) : 0

export const todayKey = () => addDays(toDateKey(new Date()), todayOffset)

export const addDays = (key, n) => {
  const d = fromDateKey(key)
  d.setDate(d.getDate() + n)
  return toDateKey(d)
}

export const monthDays = (year, month) => {
  const offset = new Date(year, month, 1).getDay()
  const count = new Date(year, month + 1, 0).getDate()

  const days = Array.from({ length: count }, (_, i) => {
    return toDateKey(new Date(year, month, i + 1))
  })

  return [...Array(offset).fill(null), ...days]
}

const dayLabelFormat = { weekday: "short", month: "long", day: "numeric" }
const monthLabelFormat = { month: "long", year: "numeric" }

export const formatDayLabel = (key) => {
  return fromDateKey(key).toLocaleDateString("en-US", dayLabelFormat)
}

export const formatMonthLabel = (year, month) => {
  return new Date(year, month, 1).toLocaleDateString("en-US", monthLabelFormat)
}

const shortDateFormat = { month: "short", day: "numeric" }

export const formatShortDate = (key) => {
  return fromDateKey(key).toLocaleDateString("en-US", shortDateFormat)
}

export const addMonths = ({ year, month }, n) => {
  const d = new Date(year, month + n, 1)
  return { year: d.getFullYear(), month: d.getMonth() }
}
