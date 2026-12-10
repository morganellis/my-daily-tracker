import { create } from "zustand"
import { fromDateKey, todayKey } from "./utils/dates"
import { celebrationFor, dayStatus, slotToToggle } from "./utils/status"
import * as db from "./db"

const groupCompletions = (rows) => {
  const grouped = {}
  for (const { itemId, date, slot } of rows) {
    grouped[date] ??= {}
    grouped[date][itemId] ??= []
    grouped[date][itemId].push(slot)
  }
  return grouped
}

const today = fromDateKey(todayKey())

export const useStore = create((set, get) => {
  const withReload = async (op) => {
    await op
    await get().reload()
  }

  return {
    loading: true,
    items: [],
    schedules: [],
    completions: {},
    selectedDate: todayKey(),
    calendarMonth: { year: today.getFullYear(), month: today.getMonth() },
    celebration: null,

    initialize: async () => {
      await db.initDb()
      await get().reload()
      set({ loading: false })
    },

    reload: async () => {
      const { items, schedules, completions } = await db.loadAll()
      set({ items, schedules, completions: groupCompletions(completions) })
    },

    setSelectedDate: (selectedDate) => set({ selectedDate }),

    setCalendarMonth: (calendarMonth) => set({ calendarMonth }),

    clearCelebration: () => set({ celebration: null }),

    createItem: (item) => withReload(db.createItem(item)),

    updateItem: (id, changes) => {
      return withReload(db.updateItem(id, changes, get().selectedDate))
    },

    discontinueItem: (id) => {
      return withReload(db.discontinueItem(id, get().selectedDate))
    },

    reorderItems: (ids) => withReload(db.reorderItems(ids)),

    toggleCompletion: (itemId, tappedSlot, goal) => {
      const { selectedDate: date, items, schedules, completions } = get()
      const slots = completions[date]?.[itemId] ?? []
      const { slot, checked } = slotToToggle(slots, tappedSlot, goal)
      const next = checked ? [...slots, slot] : slots.filter((s) => s !== slot)

      const nextCompletions = {
        ...completions,
        [date]: {
          ...completions[date],
          [itemId]: next,
        },
      }

      const today = todayKey()
      const statusBefore = dayStatus({ items, schedules, completions }, date, today)
      const statusAfter = dayStatus({ items, schedules, completions: nextCompletions }, date, today)
      const level = celebrationFor(statusBefore, statusAfter)

      set({ completions: nextCompletions })
      if (level) set({ celebration: { level, id: Date.now() } })

      return (checked ? db.addCompletion : db.removeCompletion)(itemId, date, slot)
    },
  }
})
