const covers = (s, date) => {
  return s.effectiveFrom <= date && (!s.effectiveTo || s.effectiveTo > date)
}

export const scheduleFor = (schedules, itemId, date) => {
  return schedules.find((s) => s.itemId === itemId && covers(s, date))
}

export const itemsOn = (items, schedules, date) => {
  return items.flatMap((item) => {
    const schedule = scheduleFor(schedules, item.id, date)
    if (!schedule) return []

    const { minimum, goal } = schedule
    return [{ ...item, minimum, goal }]
  })
}

export const completedCount = (completions, itemId, date, goal) => {
  return (completions[date]?.[itemId] ?? []).filter((slot) => slot < goal).length
}

export const itemStatus = (count, { minimum, goal }) => {
  if (count >= goal) return "goal"
  return count >= minimum ? "minimum" : "incomplete"
}

export const dayStatus = ({ items, schedules, completions }, date, today) => {
  const active = itemsOn(items, schedules, date)
  if (date > today || !active.length) return "none"

  const counts = active.map((item) => completedCount(completions, item.id, date, item.goal))
  const statuses = active.map((item, i) => itemStatus(counts[i], item))

  if (statuses.every((s) => s === "goal")) return "goal"
  if (!statuses.includes("incomplete")) return "minimum"

  return counts.some((count) => count > 0) ? "inProgress" : "incomplete"
}

export const slotToToggle = (slots, tappedSlot, goal) => {
  const visibleSlots = slots.filter((slot) => slot < goal)
  if (visibleSlots.includes(tappedSlot)) return { slot: Math.max(...visibleSlots), checked: false }

  const nextSlot = [...Array(goal).keys()].find((slot) => !slots.includes(slot))
  return { slot: nextSlot, checked: true }
}

export const minimumProgress = ({ items, schedules, completions }, date) => {
  const active = itemsOn(items, schedules, date)
  if (!active.length) return 0

  const required = active.reduce((sum, item) => sum + item.minimum, 0)
  const done = active.reduce((sum, item) => {
    return sum + Math.min(completedCount(completions, item.id, date, item.goal), item.minimum)
  }, 0)

  return done / required
}

const celebrationRank = { minimum: 1, goal: 2 }

export const celebrationFor = (statusBefore, statusAfter) => {
  const rankBefore = celebrationRank[statusBefore] ?? 0
  const rankAfter = celebrationRank[statusAfter] ?? 0

  return rankAfter > rankBefore ? statusAfter : null
}
