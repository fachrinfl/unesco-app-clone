import { QueryProvider } from "@/src/shared/providers/query-provider";
import { AuthProvider } from "../contexts/auth-context";

interface AppProviderProps {
  children: React.ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  return (
    <QueryProvider>
      <AuthProvider>{children}</AuthProvider>
    </QueryProvider>
  );
}
