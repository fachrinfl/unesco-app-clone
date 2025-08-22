import { useVisitedPlaces } from "@/src/features/visit/hooks/use-visited-places";
import { Button } from "@/src/shared/components/atoms/Button";
import { Title } from "@/src/shared/components/atoms/Title";
import PageWithNavigation from "@/src/shared/components/organisms/PageWithNavigation";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  Alert,
  FlatList,
  Linking,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";
import { usePlace } from "../hooks/use-places";

export default function PlaceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const { data: place, isLoading, error } = usePlace(id || "");
  const { isPlaceVisited, toggleVisitedPlace, isToggling } = useVisitedPlaces();

  const handleBackPress = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/(tabs)");
    }
  }, [router]);

  const handleToggleVisited = useCallback(async () => {
    if (place) {
      try {
        await toggleVisitedPlace(place);
      } catch (error) {
        Alert.alert("Error", "Failed to update visited status");
      }
    }
  }, [place, toggleVisitedPlace]);

  const handleOpenLink = useCallback(async () => {
    if (place?.link) {
      try {
        await Linking.openURL(place.link);
      } catch (error) {
        Alert.alert("Error", "Could not open the link");
      }
    }
  }, [place?.link]);

  const handleImagePress = useCallback((index: number) => {
    setSelectedImageIndex(index);
  }, []);

  const renderGalleryItem = useCallback(
    ({ item, index }: { item: string; index: number }) => (
      <TouchableOpacity
        onPress={() => handleImagePress(index)}
        className={`mr-3 rounded-lg overflow-hidden ${
          selectedImageIndex === index
            ? "border-2 border-lochmara-500"
            : "border border-mercury-200"
        }`}
      >
        <Image
          source={{ uri: item }}
          contentFit="cover"
          style={{
            width: 80,
            height: 80,
          }}
        />
      </TouchableOpacity>
    ),
    [selectedImageIndex, handleImagePress]
  );

  if (isLoading) {
    return (
      <PageWithNavigation
        title="Loading..."
        showHeader={true}
        useBackButton={true}
      >
        <View className="flex-1 items-center justify-center">
          <Title size="lg" color="secondary">
            Loading place details...
          </Title>
        </View>
      </PageWithNavigation>
    );
  }

  if (error || !place) {
    return (
      <PageWithNavigation title="Error" showHeader={true} useBackButton={true}>
        <View className="flex-1 items-center justify-center px-6">
          <Title size="lg" color="error" className="text-center mb-4">
            {error?.message || "Place not found"}
          </Title>
          <Button onPress={() => router.back()} variant="outline">
            <Title size="md">Go Back</Title>
          </Button>
        </View>
      </PageWithNavigation>
    );
  }

  return (
    <PageWithNavigation
      title="Place Details"
      showHeader={true}
      useBackButton={true}
      onBackPress={handleBackPress}
      contextMenu={
        <TouchableOpacity onPress={handleToggleVisited} disabled={isToggling}>
          <Image
            source={
              isPlaceVisited(place.id)
                ? require("@/assets/images/icons/actions/bookmark.png")
                : require("@/assets/images/icons/actions/bookmark-inactive.png")
            }
            style={{ width: 24, height: 24 }}
          />
        </TouchableOpacity>
      }
    >
      <ScrollView className="flex-1 bg-white">
        <View className="w-full h-64">
          {place.gallery && place.gallery.length > 0 ? (
            <Image
              source={{ uri: place.gallery[selectedImageIndex] }}
              contentFit="cover"
              style={{
                width: "100%",
                height: "100%",
              }}
            />
          ) : (
            <View className="w-full h-full bg-mercury-100 items-center justify-center">
              <Title size="xl" color="secondary">
                No image available
              </Title>
            </View>
          )}
        </View>

        <View className="px-6 py-6">
          <View className="mb-4">
            <Title size="xl" className="mb-2">
              {place.name}
            </Title>
            <View className="flex-row items-center">
              {place.countryLogo && (
                <Image
                  source={{ uri: place.countryLogo }}
                  contentFit="contain"
                  style={{
                    width: 24,
                    height: 16,
                    marginRight: 8,
                  }}
                />
              )}
              <Title size="md" color="secondary">
                {place.country}
              </Title>
            </View>
          </View>

          {place.gallery && place.gallery.length > 0 && (
            <View className="mb-6">
              <Title size="lg" className="mb-3">
                Gallery ({place.gallery.length} photos)
              </Title>
              <FlatList
                data={place.gallery}
                renderItem={renderGalleryItem}
                keyExtractor={(item, index) => index.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingRight: 24 }}
              />
            </View>
          )}

          {place.description && (
            <View className="mb-6">
              <Title size="lg" className="mb-3">
                About
              </Title>
              <Title size="md" color="secondary" className="leading-6">
                {place.description}
              </Title>
            </View>
          )}

          {place.link && (
            <View className="mb-6">
              <Button onPress={handleOpenLink} variant="primary">
                <Title size="md" color="white">
                  View on UNESCO Website
                </Title>
              </Button>
            </View>
          )}
        </View>
      </ScrollView>
    </PageWithNavigation>
  );
}
