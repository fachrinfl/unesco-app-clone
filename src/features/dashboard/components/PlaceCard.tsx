import { useVisitedPlaces } from "@/src/features/visit/hooks/use-visited-places";
import { Title } from "@/src/shared/components/atoms/Title";
import { cn } from "@/src/shared/utils/cn";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import { TouchableOpacity, View } from "react-native";
import { Place } from "../types/dashboard-types";

interface PlaceCardProps {
  place: Place;
  className?: string;
}

export default function PlaceCard({ place, className }: PlaceCardProps) {
  const router = useRouter();
  const { isPlaceVisited } = useVisitedPlaces();

  const handlePress = () => {
    router.push(`/place/${place.id}`);
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      className={cn(
        "bg-white rounded-[16px] border border-mercury-100 overflow-hidden shadow-sm",
        className
      )}
    >
      <View className="p-2">
        {place.gallery && place.gallery.length > 0 ? (
          <View
            style={{
              flex: 1,
              flexDirection: "row",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            {place.gallery.slice(0, 6).map((item, index) => (
              <View
                key={`${item}-${index}`}
                style={{
                  width: "32%",
                  aspectRatio: 1,
                  marginBottom: 4,
                }}
              >
                <Image
                  source={{ uri: item }}
                  contentFit="cover"
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: 8,
                  }}
                />
              </View>
            ))}
          </View>
        ) : (
          <View className="w-full h-[120px] bg-mercury-100 items-center justify-center">
            <Title size="lg" color="secondary">
              📍
            </Title>
          </View>
        )}
      </View>

      <View className="p-4">
        <View className="mb-2">
          <View className="flex-row justify-between items-start">
            <View className="flex-1">
              <Title size="lg" className="mb-1">
                {place.name}
              </Title>
              <Title size="sm" color="secondary">
                {place.country}
              </Title>
            </View>
            {isPlaceVisited(place.id) && (
              <Image
                source={require("@/assets/images/icons/actions/bookmark.png")}
                style={{ width: 20, height: 20, marginLeft: 8 }}
              />
            )}
          </View>
        </View>

        {place.description && (
          <Title size="sm" color="secondary" className="mb-3">
            {place.description.length > 100
              ? `${place.description.substring(0, 100)}...`
              : place.description}
          </Title>
        )}
      </View>
    </TouchableOpacity>
  );
}
