import { Shimmer } from "@/src/shared/components/atoms";
import React from "react";
import { Dimensions, View } from "react-native";

interface PlaceCardShimmerProps {
  className?: string;
}

export default function PlaceCardShimmer({ className }: PlaceCardShimmerProps) {
  return (
    <View
      className={`bg-white rounded-[16px] border border-mercury-100 overflow-hidden shadow-sm ${className}`}
    >
      <View className="p-2">
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 4,
          }}
        >
          {Array.from({ length: 6 }).map((_, index) => {
            const containerWidth = Dimensions.get("window").width - 46;
            const gapSize = 4;
            const totalGaps = 2;
            const squareWidth = (containerWidth - gapSize * totalGaps) / 3;
            const squareHeight = squareWidth;

            return (
              <View
                key={index}
                style={{
                  width: squareWidth,
                  height: squareHeight,
                  marginBottom: 4,
                }}
              >
                <Shimmer
                  width={squareWidth}
                  height={squareHeight}
                  style={{
                    borderRadius: 8,
                  }}
                />
              </View>
            );
          })}
        </View>
      </View>

      <View className="p-4">
        <View className="mb-2">
          <View style={{ width: "80%", marginBottom: 8 }}>
            <Shimmer width={200} height={20} style={{ borderRadius: 4 }} />
          </View>
          <View style={{ width: "40%" }}>
            <Shimmer width={100} height={16} style={{ borderRadius: 4 }} />
          </View>
        </View>

        <View className="mb-3">
          <View style={{ width: "100%", marginBottom: 4 }}>
            <Shimmer width={250} height={14} style={{ borderRadius: 4 }} />
          </View>
          <View style={{ width: "90%", marginBottom: 4 }}>
            <Shimmer width={225} height={14} style={{ borderRadius: 4 }} />
          </View>
          <View style={{ width: "60%" }}>
            <Shimmer width={150} height={14} style={{ borderRadius: 4 }} />
          </View>
        </View>
      </View>
    </View>
  );
}
