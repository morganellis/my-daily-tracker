import { CannonConfetti } from "react-native-fast-confetti"
import { colors } from "../../theme"
import { confettiCannonDepth, confettiCannons, confettiPhysicsFor } from "./celebrationUtils"
import styles from "./styles"

const ConfettiLayer = ({ duration, width, height, onDone }) => {
  const { gravity, drag, initialSpeed } = confettiPhysicsFor(duration)

  return (
    <CannonConfetti
      autoplay
      colors={colors.confetti}
      gravity={gravity}
      drag={drag}
      sprayDuration={600}
      onAnimationEnd={onDone}
      containerStyle={styles.layer}
    >
      {confettiCannons.map(({ name, x, aim }) => {
        return (
          <CannonConfetti.Origin
            key={name}
            position={{ x: width * x, y: height + confettiCannonDepth }}
            target={{ x: width * aim, y: 0 }}
            count={160}
            initialSpeed={initialSpeed}
            speedVariation={{ min: 0.45, max: 1.15 }}
            spread={Math.PI / 3}
          >
            <CannonConfetti.Flake size={13} />
          </CannonConfetti.Origin>
        )
      })}
    </CannonConfetti>
  )
}

export default ConfettiLayer
