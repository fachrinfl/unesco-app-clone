import { Heading } from "@/src/shared/components/atoms";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface PageWithNavigationProps {
  children: React.ReactNode;
  title?: string;
  useBackButton?: boolean;
  showHeader?: boolean;
  disableBottomPadding?: boolean;
  disableKeyboardAvoidingView?: boolean;
  contextMenu?: React.ReactNode;
  onBackPress?: () => void;
}

export default function PageWithNavigation({
  children,
  title,
  useBackButton = false,
  showHeader = true,
  disableBottomPadding = false,
  disableKeyboardAvoidingView = false,
  contextMenu,
  onBackPress,
}: PageWithNavigationProps) {
  const router = useRouter();
  const content = (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: "#ffffff" }}
      edges={
        disableBottomPadding
          ? ["top", "left", "right"]
          : ["top", "left", "right", "bottom"]
      }
    >
      {showHeader && (
        <View className="flex-row justify-between items-center py-3 px-4  border-b-[1px] border-mercury-100">
          {useBackButton && (
            <TouchableOpacity
              onPress={onBackPress || (() => router.back())}
              className="absolute left-4 z-50"
            >
              <Image
                source={require("@/assets/images/icons/actions/arrow-sm-left.png")}
                style={{ width: 24, height: 24 }}
              />
            </TouchableOpacity>
          )}
          {title && (
            <Heading level="h3" color="primary" className="text-center flex-1">
              {title}
            </Heading>
          )}
          {contextMenu && (
            <View className="flex-row items-center gap-2 absolute right-4 z-50">
              {contextMenu}
            </View>
          )}
        </View>
      )}
      {children}
    </SafeAreaView>
  );

  if (disableKeyboardAvoidingView) {
    return content;
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1 }}
      keyboardVerticalOffset={Platform.OS === "ios" ? -10 : 0}
    >
      {content}
    </KeyboardAvoidingView>
  );
}
