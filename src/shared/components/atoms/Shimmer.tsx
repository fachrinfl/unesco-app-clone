import { LinearGradient } from "expo-linear-gradient";
import { createGradientShimmer } from "react-native-gradient-shimmer";

const Shimmer = createGradientShimmer({
  backgroundColor: "#cccccc",
  highlightColor: "#e6e6e6",
  LinearGradientComponent: LinearGradient,
});

export default Shimmer;
