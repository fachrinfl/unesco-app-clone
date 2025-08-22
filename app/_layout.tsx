import "@/global.css";

import { Slot } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar as ExpoStatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";

import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { AppProvider } from "../src/application/providers/app-provider";
import { loadFonts } from "../src/theme/font";

function RootLayoutNav() {
  const [appIsReady, setAppIsReady] = useState(false);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    async function prepare() {
      try {
        await loadFonts();
      } catch (e) {
        console.warn("Error during app preparation:", e);
      } finally {
        setAppIsReady(true);
      }
    }

    prepare();
  }, []);

  useEffect(() => {
    if (appIsReady) {
      SplashScreen.hideAsync();
    }
  }, [appIsReady]);

  return (
    <View style={styles.container}>
      <ExpoStatusBar style="dark" translucent />
      <View style={[styles.statusBarBackground, { height: insets.top }]} />
      <Slot />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0177D3",
  },
  statusBarBackground: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1,
  },
});

export default function RootLayout() {
  return (
    <AppProvider>
      <SafeAreaProvider>
        <RootLayoutNav />
      </SafeAreaProvider>
    </AppProvider>
  );
}
