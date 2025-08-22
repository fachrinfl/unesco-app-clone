import { cn } from "@/src/shared/utils/cn";
import React from "react";
import { Text, TextProps } from "react-native";

export interface BodyProps extends TextProps {
  size?: "xs" | "sm" | "md" | "lg";
  color?: "primary" | "secondary" | "tertiary" | "white" | "black" | "error";
  children: React.ReactNode;
}

const bodyClasses = {
  xs: "text-[12px] font-figtree-regular",
  sm: "text-[14px] font-figtree-regular",
  md: "text-[16px] font-figtree-regular",
  lg: "text-[18px] font-figtree-regular",
};

const colorClasses = {
  primary: "text-woodsmoke-950", // #1A1A1A
  secondary: "text-iron-400", // #808080
  tertiary: "text-iron-500", // #999999
  error: "text-red-600", // #ED1010
  white: "text-white",
  black: "text-black",
};

export const Body: React.FC<BodyProps> = ({
  size = "md",
  color = "primary",
  children,
  className,
  ...props
}) => {
  const baseClass = bodyClasses[size];
  const colorClass = colorClasses[color];

  return (
    <Text className={cn(baseClass, colorClass, className)} {...props}>
      {children}
    </Text>
  );
};
