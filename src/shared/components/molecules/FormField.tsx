import { Title } from "@/src/shared/components/atoms/Title";
import { cn } from "@/src/shared/utils/cn";
import { Image } from "expo-image";
import React, { forwardRef } from "react";
import {
  Platform,
  TextInput,
  TextInputProps,
  View,
  ViewProps,
} from "react-native";

interface FormFieldProps extends ViewProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  inputProps?: TextInputProps;
  error?: string;
  isTextArea?: boolean;
  textAreaRows?: number;
}

const FormField = forwardRef<TextInput, FormFieldProps>(
  (
    {
      label,
      placeholder,
      value,
      onChangeText,
      inputProps,
      error,
      isTextArea = false,
      textAreaRows = 4,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <View
        className={cn("flex-col items-start gap-1 w-full", className)}
        {...props}
      >
        {label ? <Title>{label}</Title> : null}
        <View
          className={cn(
            "w-full flex-row justify-between gap-2 px-5 border rounded-[10px]",
            isTextArea ? "items-start py-3" : "items-center h-[52px]",
            error ? "border-red-600" : "border-mercury-100"
          )}
        >
          <TextInput
            ref={ref}
            className={cn(
              "text-woodsmoke-950 font-figtree-regular text-base",
              isTextArea ? "w-full" : "w-11/12"
            )}
            placeholder={placeholder}
            placeholderTextColor="#999999"
            value={value}
            onChangeText={onChangeText}
            multiline={isTextArea}
            numberOfLines={isTextArea ? textAreaRows : undefined}
            textAlignVertical={isTextArea ? "top" : "center"}
            style={{
              lineHeight: Platform.OS === "ios" ? 0 : 20,
              minHeight: isTextArea ? textAreaRows * 20 : undefined,
            }}
            {...inputProps}
          />
          {error && !isTextArea && (
            <View className="flex-row items-center justify-center gap-2 w-1/12">
              <Image
                source={require("@/assets/images/icons/alert/circle-exclamation.png")}
                style={{ width: 24, height: 24 }}
              />
            </View>
          )}
        </View>
        {error && (
          <Title size="sm" color="error" className="mt-1">
            {error}
          </Title>
        )}
      </View>
    );
  }
);

export default FormField;
