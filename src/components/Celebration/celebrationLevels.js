import ConfettiLayer from "./ConfettiLayer"
import UnicornSquirrelCelebration from "./UnicornSquirrelCelebration"

const unicornTiming = {
  delay: 50,
  sweep: 2250,
  hold: 100,
  fade: 1000,
}

export const celebrationLevels = {
  minimum: {
    duration: 1000,
    layers: [{ Layer: ConfettiLayer }],
  },

  goal: {
    duration: unicornTiming.delay + unicornTiming.sweep + unicornTiming.hold + unicornTiming.fade,
    layers: [
      { Layer: ConfettiLayer },
      { Layer: UnicornSquirrelCelebration, props: { timing: unicornTiming, exitPortion: 1 } },
    ],
  },
}
