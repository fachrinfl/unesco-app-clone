import { cn } from "@/src/shared/utils/cn";
import React from "react";
import { Text, TextProps } from "react-native";

export interface HeadingProps extends TextProps {
  level?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  weight?: "regular" | "medium" | "semi-bold" | "bold" | "extra-bold";
  color?: "primary" | "secondary" | "tertiary" | "white" | "black" | "error";
  children: React.ReactNode;
}

const headingClasses = {
  h1: "text-[64px] font-figtree-semi-bold",
  h2: "text-[32px] font-figtree-semi-bold",
  h3: "text-[24px] font-figtree-semi-bold",
  h4: "text-[20px] font-figtree-semi-bold",
  h5: "text-[18px] font-figtree-medium",
  h6: "text-[16px] font-figtree-medium",
};

const colorClasses = {
  primary: "text-woodsmoke-950",
  secondary: "text-iron-400",
  tertiary: "text-iron-500",
  error: "text-red-600",
  white: "text-white",
  black: "text-black",
};

export const Heading: React.FC<HeadingProps> = ({
  level = "h1",
  weight = "semi-bold",
  color = "primary",
  children,
  className,
  ...props
}) => {
  const baseClass = headingClasses[level];
  const colorClass = colorClasses[color];

  return (
    <Text className={cn(baseClass, colorClass, className)} {...props}>
      {children}
    </Text>
  );
};
