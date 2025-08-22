import { useMutation } from "@tanstack/react-query";
import { LoginFormValues, RegisterFormValues } from "../schemes/auth-schemes";
import { AuthService } from "../services/auth-service";

export const useRegister = () => {
  return useMutation({
    mutationFn: async (data: RegisterFormValues) => {
      return await AuthService.registerWithEmail(
        data.email,
        data.password,
        data.name
      );
    },
  });
};

export const useLogin = () => {
  return useMutation({
    mutationFn: async (data: LoginFormValues) => {
      return await AuthService.signInWithEmail(data.email, data.password);
    },
  });
};

export const usePasswordReset = () => {
  return useMutation({
    mutationFn: async (email: string) => {
      return await AuthService.sendPasswordResetEmail(email);
    },
  });
};

export const useLogout = () => {
  return useMutation({
    mutationFn: async () => {
      return await AuthService.signOut();
    },
  });
};
