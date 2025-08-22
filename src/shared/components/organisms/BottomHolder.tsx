import { cn } from "@/src/shared/utils/cn";
import React from "react";
import { View, ViewProps } from "react-native";

interface BottomHolderProps extends ViewProps {
  children: React.ReactNode;
}

export default function BottomHolder({
  children,
  className,
  ...props
}: BottomHolderProps) {
  return (
    <View
      className={cn("flex-row items-center justify-center", className)}
      {...props}
    >
      {children}
    </View>
  );
}
