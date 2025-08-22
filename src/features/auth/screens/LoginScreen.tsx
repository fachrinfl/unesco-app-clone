import { Body } from "@/src/shared/components/atoms/Body";
import { Button } from "@/src/shared/components/atoms/Button";
import FormField from "@/src/shared/components/molecules/FormField";
import PasswordField from "@/src/shared/components/molecules/PasswordField";
import BottomHolder from "@/src/shared/components/organisms/BottomHolder";
import PageWithNavigation from "@/src/shared/components/organisms/PageWithNavigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";
import { useLogin } from "../hooks/use-auth";
import { LoginFormValues, loginSchema } from "../schemes/auth-schemes";

export default function LoginScreen() {
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const { mutate: login, isPending, error } = useLogin();

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow",
      () => {
        setIsKeyboardVisible(true);
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide",
      () => {
        setIsKeyboardVisible(false);
      }
    );

    return () => {
      keyboardDidShowListener?.remove();
      keyboardDidHideListener?.remove();
    };
  }, []);

  const onSubmit = async (data: LoginFormValues) => {
    login(
      {
        email: data.email,
        password: data.password,
      },
      {
        onSuccess: () => {
          Keyboard.dismiss();
          router.replace("/(tabs)");
        },
        onError: (error: any) => {
          console.error("Login error:", error);
        },
      }
    );
  };

  return (
    <PageWithNavigation title="Login" useBackButton={false}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === "ios" ? -10 : 0}
      >
        <ScrollView
          className="p-4"
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Body size="md" color="secondary" className="mt-2">
            Welcome back! Please sign in to your account.
          </Body>

          <View className="mt-6">
            <Controller
              control={control}
              name="email"
              render={({ field: { value, onChange } }) => (
                <FormField
                  label="Email Address"
                  value={value}
                  placeholder="Enter your email address"
                  onChangeText={onChange}
                  inputProps={{
                    keyboardType: "email-address",
                    returnKeyType: "next",
                    autoCapitalize: "none",
                    editable: !isPending,
                  }}
                  error={errors.email?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field: { value, onChange } }) => (
                <PasswordField
                  label="Password"
                  value={value}
                  className="mt-4"
                  placeholder="Enter your password"
                  onChangeText={onChange}
                  inputProps={{
                    returnKeyType: "done",
                    onSubmitEditing: () => Keyboard.dismiss(),
                    editable: !isPending,
                  }}
                  error={errors.password?.message}
                />
              )}
            />

            {error && (
              <Body size="sm" color="error" className="mt-2">
                {error.message}
              </Body>
            )}

            <TouchableOpacity
              onPress={() => router.push("/(auth)/forgot-password")}
              disabled={isPending}
              className="mt-4"
            >
              <Body size="sm" color="primary" className="text-right underline">
                Forgot Password?
              </Body>
            </TouchableOpacity>
          </View>
        </ScrollView>

        <View className={`p-4 ${isKeyboardVisible ? "pb-2" : ""}`}>
          <Button
            onPress={handleSubmit(onSubmit)}
            variant="primary"
            isLoading={isPending}
          >
            Sign In
          </Button>
          {!isKeyboardVisible && (
            <BottomHolder className="justify-center items-center gap-2 mt-4">
              <Body size="md" color="secondary">
                Don't have an account?
              </Body>
              <TouchableOpacity onPress={() => router.push("/(auth)/register")}>
                <Body size="md" color="primary" className="underline">
                  Sign up here
                </Body>
              </TouchableOpacity>
            </BottomHolder>
          )}
        </View>
      </KeyboardAvoidingView>
    </PageWithNavigation>
  );
}
