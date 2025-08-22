import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Image, View } from "react-native";
import { useAuth } from "../contexts/auth-context";

export function SplashScreen() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading) {
      const timer = setTimeout(() => {
        if (isAuthenticated) {
          router.replace("/(tabs)");
        } else {
          router.replace("/(auth)/login");
        }
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [isLoading, isAuthenticated, router]);

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Image
        source={require("@/assets/app-icons/splash-icon.png")}
        style={{
          width: 200,
          height: 200,
        }}
        resizeMode="contain"
      />
    </View>
  );
}
