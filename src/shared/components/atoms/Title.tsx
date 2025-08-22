import { cn } from "@/src/shared/utils/cn";
import React from "react";
import { Text, TextProps } from "react-native";

export interface TitleProps extends TextProps {
  size?: "sm" | "md" | "lg" | "xl";
  color?: "primary" | "secondary" | "tertiary" | "white" | "black" | "error";
  children: React.ReactNode;
}

const titleClasses = {
  sm: "text-[14px] font-figtree-medium",
  md: "text-[16px] font-figtree-medium",
  lg: "text-[18px] font-figtree-semi-bold",
  xl: "text-[20px] font-figtree-semi-bold",
};

const colorClasses = {
  primary: "text-woodsmoke-950",
  secondary: "text-iron-400",
  tertiary: "text-iron-500",
  error: "text-red-600",
  white: "text-white",
  black: "text-black",
};

export const Title: React.FC<TitleProps> = ({
  size = "md",
  color = "primary",
  children,
  className,
  ...props
}) => {
  const baseClass = titleClasses[size];
  const colorClass = colorClasses[color];

  return (
    <Text className={cn(baseClass, colorClass, className)} {...props}>
      {children}
    </Text>
  );
};
