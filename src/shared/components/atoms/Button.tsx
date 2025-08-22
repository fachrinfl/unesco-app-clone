import { cn } from "@/src/shared/utils/cn";
import React from "react";
import {
  ActivityIndicator,
  Text,
  TextStyle,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native";

export interface ButtonProps extends TouchableOpacityProps {
  variant?: "primary" | "outline" | "secondary" | "disabled";
  children: React.ReactNode;
  textStyle?: TextStyle;
  className?: string;
  isLoading?: boolean;
}

const buttonStyles = {
  primary: {
    container:
      "bg-lochmara-600 rounded-[10px] h-[54px] px-6 flex-row justify-center items-center",
    text: "text-white font-figtree-medium text-base",
  },
  outline: {
    container:
      "border border-lochmara-600 rounded-[10px] h-[54px] px-6 flex-row justify-center items-center bg-transparent",
    text: "text-lochmara-600 font-figtree-medium text-base",
  },
  secondary: {
    container:
      "bg-lochmara-100 rounded-[10px] h-[54px] px-6 flex-row justify-center items-center",
    text: "text-lochmara-600 font-figtree-medium text-base",
  },
  disabled: {
    container:
      "bg-iron-300 rounded-[10px] h-[54px] px-6 flex-row justify-center items-center",
    text: "text-white font-figtree-medium text-base",
  },
};

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  children,
  textStyle,
  className,
  isLoading = false,
  disabled,
  ...props
}) => {
  const buttonVariant = disabled || isLoading ? "disabled" : variant;

  const baseStyle = buttonStyles[buttonVariant];

  return (
    <TouchableOpacity
      className={cn(baseStyle.container, className)}
      disabled={disabled || isLoading}
      activeOpacity={0.8}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator color="white" size="small" />
      ) : (
        <Text className={baseStyle.text} style={textStyle}>
          {children}
        </Text>
      )}
    </TouchableOpacity>
  );
};
