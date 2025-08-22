import { AuthGuard } from "@/src/application/components/auth-guard";
import LoginScreen from "@/src/features/auth/screens/LoginScreen";

export default function LoginRoute() {
  return (
    <AuthGuard requireAuth={false}>
      <LoginScreen />
    </AuthGuard>
  );
}
