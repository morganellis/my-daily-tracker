import { confettiPhysicsFor, offscreenAngle, rainbowArt, rainbowFrame } from "./celebrationUtils"

describe("offscreenAngle", () => {
  it("rotates clockwise until the squirrel is fully past the right edge", () => {
    expect(offscreenAngle(rainbowArt, 1)).toBe(47.25)
  })

  it("rotates counterclockwise until the squirrel is fully past the left edge", () => {
    expect(offscreenAngle(rainbowArt, -1)).toBe(-48.25)
  })

  it("stops sooner when only part of the squirrel needs to pass the edge", () => {
    const halfwayOut = offscreenAngle(rainbowArt, -1, 0.5)

    expect(halfwayOut).toBeGreaterThan(offscreenAngle(rainbowArt, -1))
    expect(halfwayOut).toBeLessThan(0)
  })
})

describe("rainbowFrame", () => {
  it("centers the art on the pivot, anchored to the bottom of the viewport", () => {
    const frame = rainbowFrame({ width: 448, height: 997 })

    expect(frame.left + frame.width / 2).toBeCloseTo(rainbowArt.pivot.x)
    expect(frame.top + frame.height / 2).toBeCloseTo(rainbowArt.pivot.y)
  })

  it("scales with the viewport width", () => {
    const frame = rainbowFrame({ width: 224, height: 500 })

    expect(frame.width).toBeCloseTo(rainbowArt.radius)
    expect(frame.top + frame.height / 2).toBeCloseTo(500 - (997 - 899.95) / 2)
  })
})

describe("confettiPhysicsFor", () => {
  const fallSpeed = ({ gravity, drag }) => gravity / drag

  it("falls one screen height over the time left after the rise", () => {
    expect(1 / fallSpeed(confettiPhysicsFor(3000))).toBeCloseTo(2.1)
    expect(1 / fallSpeed(confettiPhysicsFor(5000))).toBeCloseTo(4.1)
  })

  it("falls slower for longer celebrations", () => {
    expect(confettiPhysicsFor(5000).gravity).toBeLessThan(confettiPhysicsFor(3000).gravity)
  })

  it("never falls a screen height in less than 0.6 seconds", () => {
    expect(1 / fallSpeed(confettiPhysicsFor(500))).toBeCloseTo(0.6)
  })
})
