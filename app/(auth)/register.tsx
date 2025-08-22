import { AuthGuard } from "@/src/application/components/auth-guard";
import RegisterScreen from "@/src/features/auth/screens/RegisterScreen";

export default function RegisterRoute() {
  return (
    <AuthGuard requireAuth={false}>
      <RegisterScreen />
    </AuthGuard>
  );
}
