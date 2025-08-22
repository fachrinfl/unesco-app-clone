import { ActivityIndicator, View } from "react-native";

interface LoadingScreenProps {
  color?: string;
  size?: "small" | "large";
}

export function LoadingScreen({
  color = "#0177D3",
  size = "large",
}: LoadingScreenProps) {
  return (
    <View className="flex-1 justify-center items-center bg-white">
      <ActivityIndicator size={size} color={color} />
    </View>
  );
}
