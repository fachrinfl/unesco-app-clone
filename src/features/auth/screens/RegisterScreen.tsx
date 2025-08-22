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
import { useRegister } from "../hooks/use-auth";
import { RegisterFormValues, registerSchema } from "../schemes/auth-schemes";

export default function RegisterScreen() {
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const { mutate: register, isPending, error } = useRegister();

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

  const onSubmit = async (data: RegisterFormValues) => {
    register(
      {
        name: data.name,
        email: data.email,
        password: data.password,
        confirmPassword: data.confirmPassword,
      },
      {
        onSuccess: () => {
          Keyboard.dismiss();
          router.replace("/(tabs)");
        },
        onError: (error: any) => {
          console.error("Registration error:", error);
        },
      }
    );
  };

  return (
    <PageWithNavigation title="Registration" useBackButton={true}>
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
            Complete your information to create your account.
          </Body>

          <View className="mt-6">
            <Controller
              control={control}
              name="name"
              render={({ field: { value, onChange } }) => (
                <FormField
                  label="Full Name"
                  value={value}
                  placeholder="Enter your full name"
                  onChangeText={onChange}
                  inputProps={{
                    returnKeyType: "next",
                    autoCapitalize: "words",
                    editable: !isPending,
                  }}
                  error={errors.name?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="email"
              render={({ field: { value, onChange } }) => (
                <FormField
                  label="Email Address"
                  value={value}
                  className="mt-4"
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
                    returnKeyType: "next",
                    editable: !isPending,
                  }}
                  error={errors.password?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="confirmPassword"
              render={({ field: { value, onChange } }) => (
                <PasswordField
                  label="Confirm Password"
                  value={value}
                  className="mt-4"
                  placeholder="Confirm your password"
                  onChangeText={onChange}
                  inputProps={{
                    returnKeyType: "done",
                    onSubmitEditing: () => Keyboard.dismiss(),
                    editable: !isPending,
                  }}
                  error={errors.confirmPassword?.message}
                />
              )}
            />

            {error && (
              <Body size="sm" color="error" className="mt-2">
                {error.message}
              </Body>
            )}
          </View>
        </ScrollView>

        <View className={`p-4 ${isKeyboardVisible ? "pb-2" : ""}`}>
          <Button
            onPress={handleSubmit(onSubmit)}
            variant="primary"
            isLoading={isPending}
          >
            Create Account
          </Button>
          {!isKeyboardVisible && (
            <BottomHolder className="justify-center items-center gap-2 mt-4">
              <Body size="md" color="secondary">
                Already have an account?
              </Body>
              <TouchableOpacity onPress={() => router.replace("/login")}>
                <Body size="md" color="primary" className="underline">
                  Sign in here
                </Body>
              </TouchableOpacity>
            </BottomHolder>
          )}
        </View>
      </KeyboardAvoidingView>
    </PageWithNavigation>
  );
}
