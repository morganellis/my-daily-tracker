import { StyleSheet } from "react-native"

export default StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    overflow: "hidden",
    zIndex: 100,
    elevation: 100,
  },

  layer: {
    ...StyleSheet.absoluteFillObject,
  },

  rainbowArt: {
    position: "absolute",
  },
})
