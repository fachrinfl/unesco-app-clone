import { Title } from "@/src/shared/components/atoms/Title";
import { cn } from "@/src/shared/utils/cn";
import { Image } from "expo-image";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ViewProps,
} from "react-native";
import KeyboardAwareModal from "../organisms/KeyboardAwareModal";

export interface DropdownItem {
  label: string;
  value: string;
  [key: string]: any;
}

export interface ModalDropDownProps extends Omit<ViewProps, "onChange"> {
  label?: string;
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  data: DropdownItem[];
  error?: string;
  disabled?: boolean;
  searchable?: boolean;
  maxHeight?: number;
  containerStyle?: any;
  itemContainerStyle?: any;
  itemTextStyle?: any;
  placeholderStyle?: any;
  selectedTextStyle?: any;
  inputSearchStyle?: any;
  iconStyle?: any;
  activeColor?: string;
  renderInputSearch?: (
    onSearch: (text: string) => void
  ) => React.ReactElement | null;
  clearSearchIcon?: React.ReactElement;
  onEndReached?: () => void;
  onEndReachedThreshold?: number;
  isLoadingMore?: boolean;
  multiSelect?: boolean;
  selectedValues?: string[];
  onMultiSelectChange?: (values: string[]) => void;
}

export default function ModalDropDown({
  label,
  placeholder,
  value,
  onChangeText,
  data,
  error,
  disabled = false,
  searchable = true,
  maxHeight = 400,
  containerStyle,
  itemContainerStyle,
  itemTextStyle,
  placeholderStyle,
  selectedTextStyle,
  inputSearchStyle,
  iconStyle,
  activeColor = "#F3F4F6",
  renderInputSearch,
  clearSearchIcon,
  onEndReached,
  onEndReachedThreshold = 0.1,
  isLoadingMore = false,
  multiSelect = false,
  selectedValues = [],
  onMultiSelectChange,
  className,
  ...props
}: ModalDropDownProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [filteredData, setFilteredData] = useState<DropdownItem[]>(data);

  const updateFilteredData = useCallback(
    (search: string) => {
      if (!search.trim()) {
        setFilteredData(data);
      } else {
        const filtered = data.filter((item) =>
          item.label.toLowerCase().includes(search.toLowerCase())
        );
        setFilteredData(filtered);
      }
    },
    [data]
  );

  useEffect(() => {
    updateFilteredData(searchText);
  }, [data, searchText, updateFilteredData]);

  const handleSearch = useCallback(
    (text: string) => {
      setSearchText(text);
      updateFilteredData(text);
    },
    [updateFilteredData]
  );

  const handleItemPress = useCallback(
    (item: DropdownItem) => {
      if (multiSelect) {
        const newSelectedValues = selectedValues.includes(item.value)
          ? selectedValues.filter((v) => v !== item.value)
          : [...selectedValues, item.value];
        onMultiSelectChange?.(newSelectedValues);
      } else {
        onChangeText?.(item.value);
        setIsVisible(false);
      }
    },
    [multiSelect, selectedValues, onMultiSelectChange, onChangeText]
  );

  const handleClearSearch = useCallback(() => {
    setSearchText("");
    updateFilteredData("");
  }, [updateFilteredData]);

  const getDisplayText = useMemo(() => {
    if (multiSelect) {
      if (selectedValues.length === 0) return placeholder || "";
      if (selectedValues.length === 1) {
        const item = data.find((d) => d.value === selectedValues[0]);
        return item?.label || placeholder || "";
      }
      return `${selectedValues.length} items selected`;
    } else {
      if (!value) return placeholder || "";
      const item = data.find((d) => d.value === value);
      return item?.label || placeholder || "";
    }
  }, [multiSelect, selectedValues, value, data, placeholder]);

  const isItemSelected = useCallback(
    (itemValue: string) => {
      if (multiSelect) {
        return selectedValues.includes(itemValue);
      } else {
        return value === itemValue;
      }
    },
    [multiSelect, selectedValues, value]
  );

  const renderSearchInput = () => {
    if (!searchable) return null;

    if (renderInputSearch) {
      return renderInputSearch(handleSearch);
    }

    return (
      <View className="flex-row items-center rounded-[10px] px-4 py-3 border-b-[1px] border-mercury-100 mb-2">
        <View className="flex-1 flex-row items-center">
          <TextInput
            className="flex-1 text-woodsmoke-950 text-base"
            placeholder="Enter search term..."
            placeholderTextColor="#999999"
            value={searchText}
            onChangeText={handleSearch}
            style={{
              fontSize: 16,
              fontFamily: "Figtree_400Regular",
              ...inputSearchStyle,
            }}
          />
        </View>
        {searchText.length > 0 && (
          <TouchableOpacity onPress={handleClearSearch} className="ml-2">
            {clearSearchIcon || (
              <Image
                source={require("@/assets/images/icons/actions/circle-xmark.png")}
                style={{ width: 24, height: 24 }}
              />
            )}
          </TouchableOpacity>
        )}
      </View>
    );
  };

  const renderItem = useCallback(
    ({ item }: { item: DropdownItem }) => {
      const selected = isItemSelected(item.value);

      return (
        <TouchableOpacity
          onPress={() => handleItemPress(item)}
          style={[
            {
              paddingVertical: 12,
              paddingHorizontal: 16,
              backgroundColor: selected ? activeColor : "transparent",
              borderRadius: 8,
              marginHorizontal: 16,
              marginVertical: 2,
              ...itemContainerStyle,
            },
          ]}
        >
          <View className="flex-row items-center justify-between">
            <Text
              style={[
                {
                  fontSize: 16,
                  fontFamily: "Figtree_400Regular",
                  color: selected ? "#1A1A1A" : "#1A1A1A",
                  flex: 1,
                  ...itemTextStyle,
                },
              ]}
            >
              {item.label}
            </Text>
            {selected && (
              <Image
                source={require("@/assets/images/icons/alert/circle-check.png")}
                style={{ width: 24, height: 24, marginLeft: 8 }}
              />
            )}
          </View>
        </TouchableOpacity>
      );
    },
    [
      isItemSelected,
      handleItemPress,
      activeColor,
      itemContainerStyle,
      itemTextStyle,
    ]
  );

  const renderFooter = () => {
    if (!onEndReached || !isLoadingMore) return null;

    return (
      <View className="p-3 items-center">
        <Text className="text-sm text-gray-500">Loading more data...</Text>
      </View>
    );
  };

  return (
    <>
      <View
        className={cn("flex-col items-start gap-1 w-full", className)}
        {...props}
      >
        {label && <Title>{label}</Title>}
        <TouchableOpacity
          onPress={() => !disabled && setIsVisible(true)}
          disabled={disabled}
          className={cn(
            "w-full h-[52px] border rounded-[10px] px-4 flex-row items-center justify-between",
            error ? "border-red-600" : "border-mercury-100",
            disabled && "bg-gray-100 opacity-50"
          )}
        >
          <Text
            style={[
              {
                fontSize: 16,
                fontFamily: "Figtree_400Regular",
                color:
                  value || selectedValues.length > 0 ? "#1A1A1A" : "#999999",
                flex: 1,
                ...(value || selectedValues.length > 0
                  ? selectedTextStyle
                  : placeholderStyle),
              },
            ]}
          >
            {getDisplayText}
          </Text>
          <View style={{ flexDirection: "row" }}>
            {error && (
              <Image
                source={require("@/assets/images/icons/alert/circle-exclamation.png")}
                style={{ width: 24, height: 24, marginRight: 4 }}
              />
            )}
            <Image
              source={require("@/assets/images/icons/actions/chevron-down.png")}
              style={{ width: 24, height: 24 }}
            />
          </View>
        </TouchableOpacity>
        {error && (
          <Title size="sm" color="error" className="mt-1">
            {error}
          </Title>
        )}
      </View>

      <KeyboardAwareModal
        visible={isVisible}
        onClose={() => setIsVisible(false)}
      >
        <View style={{ maxHeight, backgroundColor: "white" }}>
          <View className="px-4 py-3 border-b border-mercury-100">
            <Title size="lg" color="primary" className="text-center">
              {label || "Select Item"}
            </Title>
          </View>

          {renderSearchInput()}

          <FlatList
            data={filteredData}
            renderItem={renderItem}
            keyExtractor={(item) => item.value}
            onEndReached={onEndReached}
            onEndReachedThreshold={onEndReachedThreshold}
            ListFooterComponent={renderFooter}
            showsVerticalScrollIndicator={true}
            bounces={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{
              paddingVertical: 8,
            }}
          />

          {multiSelect && selectedValues.length > 0 && (
            <View className="px-4 py-3 border-t border-mercury-100">
              <TouchableOpacity
                onPress={() => {
                  onMultiSelectChange?.([]);
                  setIsVisible(false);
                }}
                className="bg-red-50 border border-red-200 rounded-lg py-3 px-4"
              >
                <Text className="text-red-600 text-center font-figtree-medium">
                  Clear All ({selectedValues.length})
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </KeyboardAwareModal>
    </>
  );
}

ModalDropDown.displayName = "ModalDropDown";
