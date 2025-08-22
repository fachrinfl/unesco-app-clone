import { AuthGuard } from "@/src/application/components/auth-guard";
import CustomTabBar from "@/src/shared/components/organisms/CustomTabBar";
import { Image } from "expo-image";
import { Tabs } from "expo-router";
import { Text, View } from "react-native";

const TabBarIcon = ({
  focused,
  screen,
  title,
}: {
  focused: boolean;
  screen: string;
  title: string;
}) => {
  const imageMap: any = {
    focused: {
      index: require("@/assets/images/icons/tabs/house-line.png"),
      visit: require("@/assets/images/icons/tabs/restaurant-menu.png"),
      account: require("@/assets/images/icons/tabs/user-alt-1.png"),
    },
    unfocused: {
      index: require("@/assets/images/icons/tabs/house-line-inactive.png"),
      visit: require("@/assets/images/icons/tabs/restaurant-menu-inactive.png"),
      account: require("@/assets/images/icons/tabs/user-alt-1-inactive.png"),
    },
  };

  return (
    <View className="items-center justify-center">
      <Image
        source={imageMap[focused ? "focused" : "unfocused"][screen]}
        style={{ width: 32, height: 32 }}
        contentFit="contain"
      />
      <Text
        className={`font-figtree-medium text-sm ${
          focused ? "text-lochmara-800" : "text-silver-chalice-400"
        }`}
      >
        {title}
      </Text>
    </View>
  );
};

export default function TabLayout() {
  return (
    <AuthGuard requireAuth={true}>
      <Tabs
        screenOptions={{
          headerShown: false,
          sceneStyle: {
            backgroundColor: "#ffffff",
          },
        }}
        tabBar={(props) => <CustomTabBar {...props} />}
        initialRouteName="index"
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ focused }) => (
              <TabBarIcon focused={focused} screen="index" title="Home" />
            ),
          }}
        />
        <Tabs.Screen
          name="visit"
          options={{
            title: "Visit",
            tabBarIcon: ({ focused }) => (
              <TabBarIcon focused={focused} screen="visit" title="Visit" />
            ),
          }}
        />
        <Tabs.Screen
          name="account"
          options={{
            title: "Account",
            tabBarIcon: ({ focused }) => (
              <TabBarIcon focused={focused} screen="account" title="Account" />
            ),
          }}
        />
      </Tabs>
    </AuthGuard>
  );
}
