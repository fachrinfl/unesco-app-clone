import { useAuth } from "@/src/application/contexts/auth-context";
import { Button } from "@/src/shared/components/atoms/Button";
import { Title } from "@/src/shared/components/atoms/Title";
import PageWithNavigation from "@/src/shared/components/organisms/PageWithNavigation";
import { useState } from "react";
import { Alert, ScrollView, View } from "react-native";

export default function AccountTabScreen() {
  const { user, signOut } = useAuth();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleSignOut = async () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: async () => {
          setIsSigningOut(true);
          try {
            await signOut();
          } catch (error) {
            console.error("Sign out error:", error);
            Alert.alert("Error", "Failed to sign out. Please try again.");
          } finally {
            setIsSigningOut(false);
          }
        },
      },
    ]);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <PageWithNavigation title="Profile" showHeader={true}>
      <ScrollView className="flex-1 bg-white">
        <View className="px-6 py-8">
          <View className="bg-white rounded-[16px] border border-mercury-100 p-6 mb-6 shadow-sm">
            <View className="mb-6">
              <Title size="lg" className="mb-4">
                Personal Information
              </Title>
            </View>

            <View className="mb-4">
              <Title size="sm" color="secondary" className="mb-1">
                Full Name
              </Title>
              <View className="bg-mercury-50 rounded-[10px] px-4 py-3">
                <Title size="md" className="text-woodsmoke-950">
                  {user?.displayName || "Not provided"}
                </Title>
              </View>
            </View>

            <View className="mb-4">
              <Title size="sm" color="secondary" className="mb-1">
                Email Address
              </Title>
              <View className="bg-mercury-50 rounded-[10px] px-4 py-3">
                <Title size="md" className="text-woodsmoke-950">
                  {user?.email || "Not provided"}
                </Title>
              </View>
            </View>

            <View className="mb-4">
              <Title size="sm" color="secondary" className="mb-1">
                Member Since
              </Title>
              <View className="bg-mercury-50 rounded-[10px] px-4 py-3">
                <Title size="md" className="text-woodsmoke-950">
                  {user?.createdAt ? formatDate(user.createdAt) : "Unknown"}
                </Title>
              </View>
            </View>

            {/* User ID */}
            <View>
              <Title size="sm" color="secondary" className="mb-1">
                User ID
              </Title>
              <View className="bg-mercury-50 rounded-[10px] px-4 py-3">
                <Title size="md" className="text-woodsmoke-950 font-mono">
                  {user?.uid || "Not available"}
                </Title>
              </View>
            </View>
          </View>

          <View className="bg-white rounded-[16px] border border-mercury-100 p-6 mb-6 shadow-sm">
            <Title size="lg" className="mb-4">
              App Information
            </Title>

            <View className="mb-4">
              <Title size="sm" color="secondary" className="mb-1">
                App Version
              </Title>
              <View className="bg-mercury-50 rounded-[10px] px-4 py-3">
                <Title size="md" className="text-woodsmoke-950">
                  1.0.0
                </Title>
              </View>
            </View>

            <View>
              <Title size="sm" color="secondary" className="mb-1">
                Build Number
              </Title>
              <View className="bg-mercury-50 rounded-[10px] px-4 py-3">
                <Title size="md" className="text-woodsmoke-950">
                  1
                </Title>
              </View>
            </View>
          </View>
          <Button
            variant="outline"
            onPress={handleSignOut}
            disabled={isSigningOut}
            className="border-red-500"
          >
            <Title size="md" color="error">
              {isSigningOut ? "Signing Out..." : "Sign Out"}
            </Title>
          </Button>
        </View>
      </ScrollView>
    </PageWithNavigation>
  );
}
