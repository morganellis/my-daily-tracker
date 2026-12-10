import { useEffect, useRef } from "react"
import { Animated, Easing } from "react-native"
import unicornSquirrel from "../../../assets/celebration/unicorn-squirrel.png"
import { offscreenAngle, rainbowArt, rainbowFrame } from "./celebrationUtils"
import styles from "./styles"

const startAngle = offscreenAngle(rainbowArt, 1)

const UnicornSquirrelCelebration = ({ timing, exitPortion = 1, width, height, onDone }) => {
  const endAngle = offscreenAngle(rainbowArt, -1, exitPortion)
  const sweep = useRef(new Animated.Value(0)).current
  const fade = useRef(new Animated.Value(1)).current
  const onDoneRef = useRef(onDone)
  onDoneRef.current = onDone

  useEffect(() => {
    Animated.sequence([
      Animated.delay(timing.delay),
      Animated.timing(sweep, {
        toValue: 1,
        duration: timing.sweep,
        easing: Easing.out(Easing.sin),
        useNativeDriver: true,
      }),
      Animated.delay(timing.hold),
      Animated.timing(fade, { toValue: 0, duration: timing.fade, useNativeDriver: true }),
    ]).start(({ finished }) => {
      if (finished) onDoneRef.current()
    })
  }, [timing, sweep, fade])

  const rotate = sweep.interpolate({
    inputRange: [0, 1],
    outputRange: [`${startAngle}deg`, `${endAngle}deg`],
  })

  return (
    <Animated.Image
      source={unicornSquirrel}
      style={[
        styles.rainbowArt,
        rainbowFrame({ width, height }),
        { opacity: fade, transform: [{ rotate }] },
      ]}
      resizeMode="contain"
    />
  )
}

export default UnicornSquirrelCelebration
