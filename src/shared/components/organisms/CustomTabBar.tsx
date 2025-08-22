import { cn } from "@/src/shared/utils/cn";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import React from "react";
import { Dimensions, Platform, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const CustomTabBar = ({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) => {
  const filteredRoutes = state.routes;
  const insets = useSafeAreaInsets();
  const screenWidth = Dimensions.get("window").width;
  const TAB_WIDTH = screenWidth / 3;
  const TOTAL_TABS_WIDTH = TAB_WIDTH * filteredRoutes.length;
  const SIDE_PADDING = (screenWidth - TOTAL_TABS_WIDTH) / 2;

  return (
    <View
      className={cn(
        "flex-row bg-white border-t border-mercury-100 pt-3",
        Platform.OS === "ios" ? "" : "pb-3"
      )}
      style={{
        paddingBottom:
          Platform.OS === "ios" ? insets.bottom + 12 : insets.bottom + 12,
        backgroundColor: "white",
      }}
    >
      <View style={{ paddingLeft: SIDE_PADDING }} className="flex-row">
        {filteredRoutes.map((route: any, index: number) => {
          const { options } = descriptors[route.key];

          const isFocused = state.index === state.routes.indexOf(route);

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              style={{ width: TAB_WIDTH }}
              className="items-center"
              activeOpacity={0.7}
            >
              <View>
                {options.tabBarIcon?.({
                  focused: isFocused,
                  color: "",
                  size: 0,
                })}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default CustomTabBar;
