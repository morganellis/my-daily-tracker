import { useCallback, useEffect, useRef } from "react"
import { useWindowDimensions, View } from "react-native"
import { useStore } from "../../store"
import { celebrationLevels } from "./celebrationLevels"
import styles from "./styles"

const fallbackPadding = 4000

const Celebration = () => {
  const celebration = useStore((s) => s.celebration)
  const clearCelebration = useStore((s) => s.clearCelebration)
  const { width, height } = useWindowDimensions()
  const finishedLayers = useRef(new Set())

  const level = celebration && celebrationLevels[celebration.level]

  useEffect(() => {
    if (!level) return

    finishedLayers.current = new Set()
    const fallback = setTimeout(clearCelebration, level.duration + fallbackPadding)

    return () => clearTimeout(fallback)
  }, [celebration?.id, level, clearCelebration])

  const layerDone = useCallback(
    (index) => {
      finishedLayers.current.add(index)
      if (finishedLayers.current.size === level?.layers.length) clearCelebration()
    },
    [level, clearCelebration],
  )

  if (!level) return null

  return (
    <View key={celebration.id} style={[styles.overlay, { width, height }]} pointerEvents="none">
      {level.layers.map(({ Layer, props }, i) => {
        return (
          <Layer
            key={i}
            duration={level.duration}
            width={width}
            height={height}
            onDone={() => layerDone(i)}
            {...props}
          />
        )
      })}
    </View>
  )
}

export default Celebration
