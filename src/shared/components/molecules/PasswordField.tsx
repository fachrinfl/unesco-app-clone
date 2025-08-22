import { Title } from "@/src/shared/components/atoms/Title";
import { cn } from "@/src/shared/utils/cn";
import { useState } from "react";
import { Image, TextInput, TouchableOpacity, View } from "react-native";

interface PasswordFieldProps {
  label: string;
  value: string;
  placeholder?: string;
  onChangeText: (text: string) => void;
  error?: string;
  className?: string;
  inputProps?: any;
}

export default function PasswordField({
  label,
  value,
  placeholder,
  onChangeText,
  error,
  className,
  inputProps = {},
}: PasswordFieldProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  return (
    <View className={cn("flex-col items-start gap-1 w-full", className)}>
      {label ? <Title>{label}</Title> : null}
      <View
        className={cn(
          "w-full flex-row justify-between gap-2 px-5 border rounded-[10px] items-center h-[52px]",
          error ? "border-red-600" : "border-mercury-100"
        )}
      >
        <TextInput
          value={value}
          placeholder={placeholder}
          onChangeText={onChangeText}
          secureTextEntry={!isPasswordVisible}
          className={cn(
            "text-woodsmoke-950 font-figtree-regular text-base w-11/12"
          )}
          placeholderTextColor="#999999"
          {...inputProps}
        />
        <TouchableOpacity
          onPress={togglePasswordVisibility}
          className="flex-row items-center justify-center gap-2 w-1/12"
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Image
            source={
              isPasswordVisible
                ? require("@/assets/images/icons/actions/eye-slash.png")
                : require("@/assets/images/icons/actions/eye.png")
            }
            style={{ width: 20, height: 20 }}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
      {error && (
        <Title size="sm" color="error" className="mt-1">
          {error}
        </Title>
      )}
    </View>
  );
}
