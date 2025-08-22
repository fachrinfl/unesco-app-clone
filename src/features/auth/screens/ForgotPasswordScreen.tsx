import { Body } from "@/src/shared/components/atoms/Body";
import { Button } from "@/src/shared/components/atoms/Button";
import FormField from "@/src/shared/components/molecules/FormField";
import PageWithNavigation from "@/src/shared/components/organisms/PageWithNavigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { View } from "react-native";
import { z } from "zod";
import { usePasswordReset } from "../hooks/use-auth";

const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordScreen() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const { mutate: sendPasswordReset, isPending, error } = usePasswordReset();

  const onSubmit = async (data: ForgotPasswordFormValues) => {
    sendPasswordReset(data.email, {
      onSuccess: () => {
        setIsSubmitted(true);
      },
      onError: (error: any) => {
        console.error("Password reset error:", error);
      },
    });
  };

  if (isSubmitted) {
    return (
      <PageWithNavigation title="Reset Password" useBackButton={true}>
        <View className="flex-1 justify-center items-center p-4">
          <Body size="lg" className="mb-4 text-center">
            Password reset email sent!
          </Body>
          <Body size="md" color="secondary" className="mb-6 text-center">
            Please check your email for instructions to reset your password.
          </Body>
          <Button onPress={() => router.replace("/(auth)/login")}>
            Back to Login
          </Button>
        </View>
      </PageWithNavigation>
    );
  }

  return (
    <PageWithNavigation title="Forgot Password" useBackButton={true}>
      <View className="flex-1 p-4">
        <Body size="md" color="secondary" className="mt-2 mb-6">
          Enter your email address and we'll send you a link to reset your
          password.
        </Body>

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
                returnKeyType: "done",
                autoCapitalize: "none",
              }}
              error={errors.email?.message}
            />
          )}
        />

        {error && (
          <Body size="sm" color="error" className="mt-2">
            {error.message}
          </Body>
        )}

        <View className="mt-6">
          <Button onPress={handleSubmit(onSubmit)} isLoading={isPending}>
            Send Reset Link
          </Button>
        </View>
      </View>
    </PageWithNavigation>
  );
}
