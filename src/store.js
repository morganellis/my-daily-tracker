import { create } from "zustand"
import { todayKey } from "./utils/dates"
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

const now = new Date()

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
    calendarMonth: { year: now.getFullYear(), month: now.getMonth() },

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

    createItem: (item) => withReload(db.createItem(item)),

    updateItem: (id, changes) => {
      return withReload(db.updateItem(id, changes, get().selectedDate))
    },

    discontinueItem: (id) => {
      return withReload(db.discontinueItem(id, get().selectedDate))
    },

    reorderItems: (ids) => withReload(db.reorderItems(ids)),

    toggleCompletion: (itemId, slot) => {
      const { selectedDate: date, completions } = get()
      const slots = completions[date]?.[itemId] ?? []
      const done = slots.includes(slot)
      const next = done ? slots.filter((s) => s !== slot) : [...slots, slot]
      set({
        completions: {
          ...completions,
          [date]: {
            ...completions[date],
            [itemId]: next,
          },
        },
      })
      return (done ? db.removeCompletion : db.addCompletion)(itemId, date, slot)
    },
  }
})
