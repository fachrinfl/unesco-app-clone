import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React from "react";
import { queryClient } from "../configs/react-query-config";

interface QueryProviderProps {
  children: React.ReactNode;
}

export function QueryProvider({ children }: QueryProviderProps) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
