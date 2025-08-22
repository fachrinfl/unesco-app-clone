import { AuthGuard } from "@/src/application/components/auth-guard";
import ForgotPasswordScreen from "@/src/features/auth/screens/ForgotPasswordScreen";

export default function ForgotPasswordRoute() {
  return (
    <AuthGuard requireAuth={false}>
      <ForgotPasswordScreen />
    </AuthGuard>
  );
}
