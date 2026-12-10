import {
  celebrationFor,
  completedCount,
  dayStatus,
  itemStatus,
  itemsOn,
  minimumProgress,
  scheduleFor,
  slotToToggle,
} from "./status"

const items = [
  { id: 1, title: "A" },
  { id: 2, title: "B" },
]
const schedules = [
  { itemId: 1, minimum: 6, goal: 8, effectiveFrom: "2026-12-09", effectiveTo: "2026-12-12" },
  { itemId: 1, minimum: 8, goal: 10, effectiveFrom: "2026-12-12", effectiveTo: "2026-12-20" },
  { itemId: 2, minimum: 3, goal: 3, effectiveFrom: "2026-12-12", effectiveTo: null },
]
const slots = (n) => [...Array(n).keys()]
const today = "2026-12-31"

describe("scheduleFor", () => {
  it("includes the start date and excludes the end date", () => {
    expect(scheduleFor(schedules, 1, "2026-12-09").goal).toBe(8)
    expect(scheduleFor(schedules, 1, "2026-12-11").goal).toBe(8)
    expect(scheduleFor(schedules, 1, "2026-12-12").goal).toBe(10)
  })

  it("returns nothing outside every range", () => {
    expect(scheduleFor(schedules, 1, "2026-12-08")).toBeUndefined()
    expect(scheduleFor(schedules, 1, "2026-12-20")).toBeUndefined()
  })

  it("treats a null end as ongoing", () => {
    expect(scheduleFor(schedules, 2, "2030-01-01").goal).toBe(3)
  })
})

describe("itemsOn", () => {
  it("only lists items scheduled that day, with that day's requirements", () => {
    const expected = { id: 1, title: "A", minimum: 6, goal: 8 }

    expect(itemsOn(items, schedules, "2026-12-10")).toEqual([expected])
    expect(itemsOn(items, schedules, "2026-12-15").map((i) => i.goal)).toEqual([10, 3])
    expect(itemsOn(items, schedules, "2026-12-25").map((i) => i.id)).toEqual([2])
  })
})

describe("completedCount", () => {
  it("ignores slots past a lowered goal", () => {
    expect(completedCount({ d: { 1: [0, 1, 7, 9] } }, 1, "d", 8)).toBe(3)
  })

  it("is zero with no records", () => {
    expect(completedCount({}, 1, "d", 8)).toBe(0)
  })
})

describe("itemStatus", () => {
  const req = { minimum: 6, goal: 8 }
  it.each([
    [5, "incomplete"],
    [6, "minimum"],
    [8, "goal"],
  ])("%i completions is %s", (count, status) => {
    expect(itemStatus(count, req)).toBe(status)
  })

  it("meets both when minimum equals goal", () => {
    expect(itemStatus(3, { minimum: 3, goal: 3 })).toBe("goal")
  })
})

describe("dayStatus", () => {
  const status = (date, completions) => {
    return dayStatus({ items, schedules, completions }, date, today)
  }

  it("is none for future dates and days with nothing scheduled", () => {
    const state = { items, schedules, completions: {} }

    expect(dayStatus(state, "2026-12-10", "2026-12-09")).toBe("none")
    expect(status("2026-12-01", {})).toBe("none")
  })

  it("stays complete after a new item is introduced later", () => {
    expect(status("2026-12-10", { "2026-12-10": { 1: slots(6) } })).toBe("minimum")
  })

  it("judges a past day by its own requirements, not later ones", () => {
    expect(status("2026-12-11", { "2026-12-11": { 1: slots(8) } })).toBe("goal")
  })

  it("is goal only when every item hits its goal", () => {
    expect(status("2026-12-15", { "2026-12-15": { 1: slots(10), 2: slots(3) } })).toBe("goal")
    expect(status("2026-12-15", { "2026-12-15": { 1: slots(8), 2: slots(3) } })).toBe("minimum")
  })

  it("does not let one item make up for another", () => {
    const completions = { "2026-12-15": { 1: slots(10), 2: slots(2) } }

    expect(status("2026-12-15", completions)).toBe("inProgress")
  })

  it("is in progress with some completions and incomplete with none", () => {
    expect(status("2026-12-10", { "2026-12-10": { 1: slots(2) } })).toBe("inProgress")
    expect(status("2026-12-10", {})).toBe("incomplete")
  })
})

describe("slotToToggle", () => {
  it("checks the next slot in sequence no matter which box is tapped", () => {
    expect(slotToToggle([0, 1], 6, 8)).toEqual({ slot: 2, checked: true })
  })

  it("unchecks the last checked slot no matter which checked box is tapped", () => {
    expect(slotToToggle([0, 1, 2, 3, 4, 5, 6], 1, 8)).toEqual({ slot: 6, checked: false })
  })

  it("ignores hidden slots past a lowered goal", () => {
    expect(slotToToggle([0, 1, 2, 9], 0, 8)).toEqual({ slot: 2, checked: false })
  })
})

describe("minimumProgress", () => {
  const progress = (date, completions) => minimumProgress({ items, schedules, completions }, date)

  it("is the share of all minimums met that day", () => {
    expect(progress("2026-12-15", { "2026-12-15": { 1: slots(4), 2: slots(1) } })).toBe(5 / 11)
  })

  it("caps each item at its minimum so one item can't fill in for another", () => {
    expect(progress("2026-12-15", { "2026-12-15": { 1: slots(10) } })).toBe(8 / 11)
  })

  it("is zero when nothing is scheduled", () => {
    expect(progress("2026-12-01", {})).toBe(0)
  })
})

describe("celebrationFor", () => {
  it("celebrates when the day first reaches minimum or goal", () => {
    expect(celebrationFor("inProgress", "minimum")).toBe("minimum")
    expect(celebrationFor("minimum", "goal")).toBe("goal")
    expect(celebrationFor("inProgress", "goal")).toBe("goal")
  })

  it("stays quiet when nothing new was reached", () => {
    expect(celebrationFor("goal", "minimum")).toBeNull()
    expect(celebrationFor("minimum", "minimum")).toBeNull()
    expect(celebrationFor("incomplete", "inProgress")).toBeNull()
  })
})
