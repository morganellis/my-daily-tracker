import { addDays, addMonths, monthDays } from "./dates"

describe("addDays", () => {
  it("crosses month and year boundaries", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01")
    expect(addDays("2026-03-01", -1)).toBe("2026-02-28")
  })
})

describe("monthDays", () => {
  it("pads to the first weekday and lists every day", () => {
    const days = monthDays(2026, 11)
    expect(days.slice(0, 3)).toEqual([null, null, "2026-12-01"])
    expect(days.at(-1)).toBe("2026-12-31")
    expect(days).toHaveLength(33)
  })
})

describe("addMonths", () => {
  it("crosses year boundaries in both directions", () => {
    expect(addMonths({ year: 2026, month: 11 }, 1)).toEqual({ year: 2027, month: 0 })
    expect(addMonths({ year: 2026, month: 0 }, -1)).toEqual({ year: 2025, month: 11 })
  })
})
