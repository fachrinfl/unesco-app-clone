import { Title } from "@/src/shared/components/atoms/Title";
import ModalDropDown from "@/src/shared/components/molecules/ModalDropDown";
import { cn } from "@/src/shared/utils/cn";
import { Image } from "expo-image";
import React, { useCallback, useMemo, useRef, useState } from "react";
import { TextInput, TouchableOpacity, View } from "react-native";
import { useCountries } from "../hooks/use-places";

interface CountryFilterProps {
  selectedCountries: string[];
  onCountriesChange: (countries: string[]) => void;
  className?: string;
}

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

export default function CountryFilter({
  selectedCountries,
  onCountriesChange,
  className,
}: CountryFilterProps) {
  const [search, setSearch] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");

  const debouncedSetSearch = useDebounce(setDebouncedSearch, 300);

  const { data: countries = [], isLoading } = useCountries();

  const countryOptions = useMemo(() => {
    let filteredCountries = countries;

    if (debouncedSearch) {
      filteredCountries = countries.filter((country) =>
        country.toLowerCase().includes(debouncedSearch.toLowerCase())
      );
    }

    return filteredCountries.map((country) => ({
      label: country,
      value: country,
      data: country,
    }));
  }, [countries, debouncedSearch]);

  const handleSearchChange = useCallback(
    (searchText: string) => {
      setSearch(searchText);
      debouncedSetSearch(searchText);
    },
    [debouncedSetSearch]
  );

  const handleMultiSelectChange = useCallback(
    (selectedValues: string[]) => {
      onCountriesChange(selectedValues);
    },
    [onCountriesChange]
  );

  const handleRemoveCountry = useCallback(
    (countryId: string) => {
      const updatedSelection = selectedCountries.filter(
        (country) => country !== countryId
      );
      onCountriesChange(updatedSelection);
    },
    [selectedCountries, onCountriesChange]
  );

  const renderInputSearch = useCallback(
    (onSearch: (text: string) => void) => (
      <View className="flex-row items-center rounded-[10px] px-4 py-3 border-b-[1px] border-mercury-100 mb-2">
        <View className="flex-1 flex-row items-center">
          <TextInput
            className="flex-1 text-woodsmoke-950 font-figtree-regular text-base"
            placeholder="Search countries..."
            placeholderTextColor="#999999"
            value={search}
            onChangeText={(text) => {
              handleSearchChange(text);
              onSearch(text);
            }}
            style={{
              fontSize: 16,
              fontFamily: "FigTree-Regular",
            }}
          />
        </View>
        {search.length > 0 && (
          <TouchableOpacity
            onPress={() => {
              setSearch("");
              setDebouncedSearch("");
              onSearch("");
            }}
            className="ml-2"
          >
            <Image
              source={require("@/assets/images/icons/actions/circle-xmark.png")}
              style={{ width: 20, height: 20 }}
            />
          </TouchableOpacity>
        )}
      </View>
    ),
    [search, handleSearchChange]
  );

  const renderSelectedBadges = useCallback(() => {
    if (selectedCountries.length === 0) {
      return null;
    }

    return (
      <View className="mt-3 flex-row flex-wrap gap-2">
        {selectedCountries.map((country) => (
          <View
            key={country}
            className="flex-row items-center bg-lochmara-50 border border-lochmara-200 rounded-full px-3 py-2"
          >
            <Title size="sm" color="primary" className="text-lochmara-800 mr-2">
              {country}
            </Title>
            <TouchableOpacity
              onPress={() => handleRemoveCountry(country)}
              className="ml-1"
            >
              <Image
                source={require("@/assets/images/icons/actions/circle-xmark.png")}
                style={{ width: 16, height: 16, tintColor: "#DC2626" }}
              />
            </TouchableOpacity>
          </View>
        ))}
      </View>
    );
  }, [selectedCountries, handleRemoveCountry]);

  return (
    <View className={cn("w-full", className)}>
      <ModalDropDown
        label="Filter by Country"
        placeholder="All Countries"
        data={countryOptions}
        selectedValues={selectedCountries}
        onMultiSelectChange={handleMultiSelectChange}
        error={isLoading ? "Loading countries..." : undefined}
        disabled={isLoading}
        searchable={true}
        renderInputSearch={renderInputSearch}
        multiSelect={true}
        maxHeight={300}
      />
      {renderSelectedBadges()}
    </View>
  );
}
