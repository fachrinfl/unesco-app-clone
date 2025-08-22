import { Button } from "@/src/shared/components/atoms/Button";
import { Title } from "@/src/shared/components/atoms/Title";
import PageWithNavigation from "@/src/shared/components/organisms/PageWithNavigation";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React, { useCallback } from "react";
import {
  Alert,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  View,
} from "react-native";
import { useVisitedPlaces } from "../hooks/use-visited-places";
import { VisitedPlace } from "../services/visited-places-service";

export default function VisitTabScreen() {
  const router = useRouter();
  const {
    visitedPlaces,
    isLoading,
    error,
    refetch,
    removeVisitedPlace,
    isRemoving,
  } = useVisitedPlaces();

  const handleRefresh = useCallback(() => {
    refetch();
  }, [refetch]);

  const handleRemoveVisited = useCallback(
    async (placeId: string, placeName: string) => {
      Alert.alert(
        "Remove from Visited",
        `Remove "${placeName}" from your visited places?`,
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Remove",
            style: "destructive",
            onPress: async () => {
              try {
                await removeVisitedPlace(placeId);
              } catch (error) {
                Alert.alert("Error", "Failed to remove from visited places");
              }
            },
          },
        ]
      );
    },
    [removeVisitedPlace]
  );

  const handlePlacePress = useCallback(
    (place: VisitedPlace) => {
      router.push(`/place/${place.placeId}`);
    },
    [router]
  );

  const renderVisitedPlace = useCallback(
    ({ item }: { item: VisitedPlace }) => (
      <View className="px-4 py-2">
        <TouchableOpacity
          onPress={() => handlePlacePress(item)}
          className="bg-white rounded-[16px] border border-mercury-100 overflow-hidden shadow-sm"
        >
          <View className="w-full h-48">
            {item.imageUrl ? (
              <Image
                source={{ uri: item.imageUrl }}
                contentFit="cover"
                style={{
                  width: "100%",
                  height: "100%",
                }}
              />
            ) : (
              <View className="w-full h-full bg-mercury-100 items-center justify-center">
                <Title size="xl" color="secondary">
                  🏛️
                </Title>
              </View>
            )}
          </View>

          <View className="p-4">
            <View className="mb-2">
              <Title size="lg" className="mb-1">
                {item.placeName}
              </Title>
              <Title size="sm" color="secondary">
                {item.country}
              </Title>
            </View>

            <View className="flex-row justify-between items-center">
              <Title size="sm" color="secondary">
                Visited: {new Date(item.visitedAt).toLocaleDateString()}
              </Title>
              <TouchableOpacity
                onPress={() =>
                  handleRemoveVisited(item.placeId, item.placeName)
                }
                disabled={isRemoving}
                className="bg-red-50 px-3 py-1 rounded-full"
              >
                <Title size="sm" color="error">
                  Remove
                </Title>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </View>
    ),
    [handlePlacePress, handleRemoveVisited, isRemoving]
  );

  const renderEmptyState = () => (
    <View className="flex-1 items-center justify-center py-20">
      <Title size="lg" className="text-center mb-2">
        No visited places yet
      </Title>
      <Title size="sm" color="secondary" className="text-center mb-4">
        Start exploring UNESCO sites and mark them as visited to see them here
      </Title>
      <Button onPress={() => router.push("/(tabs)")} variant="outline">
        <Title size="md">Explore Places</Title>
      </Button>
    </View>
  );

  const renderErrorState = () => (
    <View className="flex-1 items-center justify-center py-20">
      <Title size="lg" color="error" className="text-center mb-4">
        {error?.message || "Error loading visited places"}
      </Title>
      <Button onPress={handleRefresh} variant="outline">
        <Title size="md">Retry</Title>
      </Button>
    </View>
  );

  return (
    <PageWithNavigation title="Visited Places" showHeader={true}>
      <View className="flex-1 bg-white">
        {isLoading && visitedPlaces.length === 0 ? (
          <View className="flex-1 items-center justify-center">
            <Title size="md" color="secondary">
              Loading visited places...
            </Title>
          </View>
        ) : error ? (
          renderErrorState()
        ) : (
          <FlatList
            data={visitedPlaces}
            renderItem={renderVisitedPlace}
            keyExtractor={(item) => item.placeId}
            contentContainerStyle={{
              flexGrow: 1,
            }}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={renderEmptyState}
            refreshControl={
              <RefreshControl
                refreshing={isLoading}
                onRefresh={handleRefresh}
                colors={["#0177D3"]}
                tintColor="#0177D3"
              />
            }
          />
        )}
      </View>
    </PageWithNavigation>
  );
}
