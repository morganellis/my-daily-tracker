import { mergeVisibleOrder } from "./dailyPageUtils"

describe("mergeVisibleOrder", () => {
  it("reorders the visible items in place", () => {
    expect(mergeVisibleOrder([1, 2, 3], [3, 1, 2])).toEqual([3, 1, 2])
  })

  it("keeps hidden items in their positions", () => {
    expect(mergeVisibleOrder([1, 9, 2, 3, 8], [3, 2, 1])).toEqual([3, 9, 2, 1, 8])
  })
})
