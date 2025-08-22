import { Button } from "@/src/shared/components/atoms/Button";
import { Title } from "@/src/shared/components/atoms/Title";
import PageWithNavigation from "@/src/shared/components/organisms/PageWithNavigation";
import { cn } from "@/src/shared/utils/cn";
import { Image } from "expo-image";
import React, { useCallback, useMemo, useRef, useState } from "react";
import {
  FlatList,
  Platform,
  RefreshControl,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import CountryFilter from "../components/CountryFilter";
import PlaceCard from "../components/PlaceCard";
import PlaceCardShimmer from "../components/PlaceCardShimmer";
import { usePlaces } from "../hooks/use-places";
import { Place, PlacesFilters } from "../types/dashboard-types";

const useDebounce = (callback: (value: string) => void, delay: number) => {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  );

  return useCallback(
    (value: string) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => callback(value), delay);
    },
    [callback, delay]
  );
};

export default function DashboardTabScreen() {
  const [searchText, setSearchText] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const debouncedSetSearch = useDebounce(setDebouncedSearch, 500);

  const filters: PlacesFilters = useMemo(
    () => ({
      search: debouncedSearch || undefined,
      countries: selectedCountries.length > 0 ? selectedCountries : undefined,
    }),
    [debouncedSearch, selectedCountries]
  );

  const {
    places,
    isLoading,
    error,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    refetch,
  } = usePlaces({
    limit: 20,
    filters,
  });

  const handleSearchChange = useCallback(
    (text: string) => {
      setSearchText(text);
      debouncedSetSearch(text);
    },
    [debouncedSetSearch]
  );

  const handleCountriesChange = useCallback((countries: string[]) => {
    setSelectedCountries(countries);
  }, []);

  const handleLoadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const handleRefresh = useCallback(() => {
    refetch();
  }, [refetch]);

  const handleClearFilters = useCallback(() => {
    setSearchText("");
    setDebouncedSearch("");
    setSelectedCountries([]);
  }, []);

  const renderSearchHeader = () => (
    <View className="px-4 py-3 bg-white border-b border-mercury-100">
      <View className="flex-row items-center gap-3">
        <View
          className={`flex-1 flex-row items-center bg-mercury-50 rounded-[10px] px-4 border border-mercury-100 ${Platform.OS === "ios" && "py-3"}`}
        >
          <TextInput
            className="flex-1 text-woodsmoke-950 font-figtree-regular text-base"
            placeholder="Search places..."
            placeholderTextColor="#999999"
            value={searchText}
            onChangeText={handleSearchChange}
            style={{
              fontSize: 16,
              fontFamily: "FigTree-Regular",
            }}
          />
        </View>

        <TouchableOpacity
          onPress={() => setShowFilters(!showFilters)}
          className={cn(
            "px-3 py-3 rounded-[10px] border",
            showFilters
              ? "bg-lochmara-50 border-lochmara-200"
              : "bg-white border-mercury-100"
          )}
        >
          <Title size="sm" color={showFilters ? "primary" : "secondary"}>
            Filter
          </Title>
        </TouchableOpacity>
      </View>

      {(searchText || selectedCountries.length > 0) && (
        <View className="mt-3 flex-row items-center justify-between">
          <View className="flex-row items-center">
            <Title size="sm" color="secondary">
              Active filters:
            </Title>
            {searchText && (
              <View className="ml-2 bg-lochmara-50 px-2 py-1 rounded-full">
                <Title size="sm" color="primary" className="text-lochmara-800">
                  Search: {searchText}
                </Title>
              </View>
            )}
            {selectedCountries.length > 0 && (
              <View className="ml-2 bg-lochmara-50 px-2 py-1 rounded-full">
                <Title size="sm" color="primary" className="text-lochmara-800">
                  {selectedCountries.length} countries
                </Title>
              </View>
            )}
          </View>
          <TouchableOpacity onPress={handleClearFilters}>
            <Title size="sm" color="error">
              Clear all
            </Title>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  const renderFilters = () => {
    if (!showFilters) return null;

    return (
      <View className="px-4 py-3 bg-mercury-50 border-b border-mercury-100">
        <CountryFilter
          selectedCountries={selectedCountries}
          onCountriesChange={handleCountriesChange}
        />
      </View>
    );
  };

  const renderPlaceItem = useCallback(
    ({ item }: { item: Place }) => (
      <View className="px-4 py-2">
        <PlaceCard place={item} />
      </View>
    ),
    []
  );

  const renderEmptyState = () => (
    <View className="flex-1 items-center justify-center py-20">
      <Title size="lg" className="text-center mb-2">
        No places found
      </Title>
      <Title size="sm" color="secondary" className="text-center mb-4">
        {searchText || selectedCountries.length > 0
          ? "Try adjusting your search or filters"
          : "Places will appear here once they're added to the database"}
      </Title>
      {(searchText || selectedCountries.length > 0) && (
        <Button onPress={handleClearFilters} variant="outline">
          <Title size="md">Clear Filters</Title>
        </Button>
      )}
    </View>
  );

  const renderFooter = () => {
    if (!isFetchingNextPage) return null;

    return (
      <View className="px-4 py-2">
        {Array.from({ length: 2 }).map((_, index) => (
          <PlaceCardShimmer key={`footer-${index}`} className="mb-4" />
        ))}
      </View>
    );
  };

  const renderShimmerLoading = () => (
    <View className="flex-1 px-4 py-2">
      {Array.from({ length: 6 }).map((_, index) => (
        <PlaceCardShimmer key={index} className="mb-4" />
      ))}
    </View>
  );

  const renderErrorState = () => (
    <View className="flex-1 items-center justify-center py-20">
      <Image
        source={require("@/assets/images/icons/alert/circle-exclamation.png")}
        style={{ width: 64, height: 64, marginBottom: 16 }}
      />
      <Title size="lg" className="text-center mb-2">
        Error loading places
      </Title>
      <Title size="sm" color="secondary" className="text-center mb-4">
        {error?.message || "Something went wrong. Please try again."}
      </Title>
      <Button onPress={handleRefresh} variant="outline">
        <Title size="md">Retry</Title>
      </Button>
    </View>
  );

  return (
    <PageWithNavigation
      title="Places"
      showHeader={true}
      disableBottomPadding={true}
    >
      <View className="flex-1 bg-white">
        {renderSearchHeader()}
        {renderFilters()}

        {isLoading && places.length === 0 ? (
          renderShimmerLoading()
        ) : error ? (
          renderErrorState()
        ) : (
          <FlatList
            data={places}
            renderItem={renderPlaceItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{
              flexGrow: 1,
            }}
            showsVerticalScrollIndicator={false}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={0.1}
            ListEmptyComponent={renderEmptyState}
            ListFooterComponent={renderFooter}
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
