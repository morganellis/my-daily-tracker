export const rainbowArt = {
  width: 448,
  height: 997,
  radius: 684.1,
  pivot: { x: 224, y: 899.95 },
  squirrelOutline: [
    [42, 414],
    [60, 344],
    [92, 232],
    [94, 228],
    [102, 228],
    [356, 270],
    [366, 272],
    [384, 278],
    [388, 280],
    [394, 284],
    [402, 290],
    [408, 296],
    [414, 304],
    [418, 310],
    [420, 314],
    [426, 332],
    [426, 358],
    [424, 368],
    [422, 374],
    [418, 382],
    [410, 394],
    [252, 574],
    [248, 578],
    [244, 580],
    [234, 580],
    [230, 578],
    [48, 432],
    [42, 426],
  ],
}

const rotatePoint = ({ x, y }, pivot, degrees) => {
  const radians = (degrees * Math.PI) / 180
  const dx = x - pivot.x
  const dy = y - pivot.y

  return {
    x: pivot.x + dx * Math.cos(radians) - dy * Math.sin(radians),
    y: pivot.y + dx * Math.sin(radians) + dy * Math.cos(radians),
  }
}

export const offscreenAngle = ({ squirrelOutline, pivot, width }, direction, portion = 1) => {
  const points = squirrelOutline.map(([x, y]) => ({ x, y }))

  for (let step = 0; step <= 720; step++) {
    const degrees = direction * step * 0.25
    const xs = points.map((point) => rotatePoint(point, pivot, degrees).x)
    const left = Math.min(...xs)
    const right = Math.max(...xs)
    const passed = portion * (right - left)
    const isOffscreen = direction > 0 ? right - passed > width : left + passed < 0

    if (isOffscreen) return degrees
  }

  return direction * 180
}

export const rainbowFrame = ({ width, height }) => {
  const scale = width / rainbowArt.width
  const size = rainbowArt.radius * 2 * scale
  const pivotX = rainbowArt.pivot.x * scale
  const pivotY = height - (rainbowArt.height - rainbowArt.pivot.y) * scale

  return {
    left: pivotX - size / 2,
    top: pivotY - size / 2,
    width: size,
    height: size,
  }
}

export const confettiCannonDepth = 40

export const confettiCannons = [
  { name: "left", x: 0.1, aim: 0.35 },
  { name: "center", x: 0.5, aim: 0.5 },
  { name: "right", x: 0.9, aim: 0.65 },
]

const confettiDrag = 1.2
const confettiRiseSeconds = 0.9
const confettiApexReach = 1.3
const confettiMinFallSeconds = 0.6

export const confettiPhysicsFor = (duration) => {
  const fallSeconds = Math.max(duration / 1000 - confettiRiseSeconds, confettiMinFallSeconds)
  const gravity = confettiDrag / fallSeconds

  return {
    drag: confettiDrag,
    gravity,
    initialSpeed: confettiApexReach * confettiDrag + gravity / confettiDrag,
  }
}
