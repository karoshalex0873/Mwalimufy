import { Ionicons } from "@expo/vector-icons";
import Button from "@/components/Button";
import Input from "@/components/Input";
import VerificationModal from "@/components/auth/VerificationModal";
import { images } from "@/constants/images";
import { Link, router } from "expo-router";
import { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type AuthMode = "signIn" | "signUp";

type AuthScreenProps = {
  mode: AuthMode;
};

type AuthErrors = {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const authCopy: Record<
  AuthMode,
  {
    title: string;
    subtitle: string;
    primaryLabel: string;
    footerText: string;
    footerLinkText: string;
    footerHref: "/(auth)/signIn" | "/(auth)/signUp";
  }
> = {
  signIn: {
    title: "Welcome back!",
    subtitle: "Sign in to continue to your account",
    primaryLabel: "Sign In",
    footerText: "Don't have an account?",
    footerLinkText: "Sign up",
    footerHref: "/(auth)/signUp",
  },
  signUp: {
    title: "Create your account",
    subtitle: "Join thousands of teachers today",
    primaryLabel: "Sign Up",
    footerText: "Already have an account?",
    footerLinkText: "Sign in",
    footerHref: "/(auth)/signIn",
  },
};

export default function AuthScreen({ mode }: AuthScreenProps) {
  const copy = authCopy[mode];
  const isSignUp = mode === "signUp";
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<AuthErrors>({});
  const [isVerificationVisible, setIsVerificationVisible] = useState(false);

  const validateForm = () => {
    const nextErrors: AuthErrors = {};

    if (isSignUp && !fullName.trim()) {
      nextErrors.fullName = "Full name is required.";
    }

    if (!email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!emailPattern.test(email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!password) {
      nextErrors.password = "Password is required.";
    } else if (isSignUp && password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }

    if (isSignUp && !confirmPassword) {
      nextErrors.confirmPassword = "Confirm your password.";
    } else if (isSignUp && confirmPassword !== password) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const openVerification = () => {
    if (!isSignUp || validateForm()) {
      setIsVerificationVisible(true);
    }
  };

  const openSocialVerification = () => {
    setIsVerificationVisible(true);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1 bg-background"
      >
        <ScrollView
          className="flex-1"
          automaticallyAdjustKeyboardInsets
          contentContainerStyle={{
            flexGrow: 1,
            paddingBottom: 120,
            paddingHorizontal: 28,
            paddingTop: 18,
          }}
          contentInsetAdjustmentBehavior="automatic"
          keyboardDismissMode="interactive"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className="gap-lg">
            <View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Go back"
                className="h-10 w-10 items-start justify-center"
                onPress={() => router.back()}
              >
                <Ionicons name="chevron-back" size={28} color="#0D132B" />
              </Pressable>

              <View className="mt-sm items-center">
                <Image
                  source={images.logo}
                  className="h-24 w-40"
                  resizeMode="contain"
                  accessibilityLabel="Mwalimufy logo"
                />
              </View>

              <View className="mt-xl">
                <Text className="font-poppins-bold text-[24px] leading-[31px] text-text-primary">
                  {copy.title}
                </Text>
                <Text className="mt-xs font-poppins body-md text-text-primary">
                  {copy.subtitle}
                </Text>
              </View>

              <View className="mt-lg gap-md">
                {isSignUp ? (
                  <Input
                    accessibilityLabel="Full name"
                    placeholder="Full name"
                    size="lg"
                    autoCapitalize="words"
                    autoComplete="name"
                    textContentType="name"
                    value={fullName}
                    onChangeText={(value) => {
                      setFullName(value);
                      if (errors.fullName) {
                        setErrors((current) => ({
                          ...current,
                          fullName: undefined,
                        }));
                      }
                    }}
                    error={errors.fullName}
                    leftIcon={
                      <Ionicons
                        name="person-outline"
                        size={20}
                        color="#0D132B"
                      />
                    }
                  />
                ) : null}

                <Input
                  accessibilityLabel="Email address"
                  placeholder="Email address"
                  size="lg"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                  textContentType="emailAddress"
                  value={email}
                  onChangeText={(value) => {
                    setEmail(value);
                    if (errors.email) {
                      setErrors((current) => ({
                        ...current,
                        email: undefined,
                      }));
                    }
                  }}
                  error={errors.email}
                  leftIcon={
                    <Ionicons name="mail-outline" size={20} color="#0D132B" />
                  }
                />

                <Input
                  accessibilityLabel="Password"
                  placeholder="Password"
                  size="lg"
                  secureTextEntry
                  autoComplete={isSignUp ? "new-password" : "password"}
                  textContentType={isSignUp ? "newPassword" : "password"}
                  value={password}
                  onChangeText={(value) => {
                    setPassword(value);
                    if (errors.password) {
                      setErrors((current) => ({
                        ...current,
                        password: undefined,
                      }));
                    }
                  }}
                  error={errors.password}
                  leftIcon={
                    <Ionicons
                      name="lock-closed-outline"
                      size={20}
                      color="#0D132B"
                    />
                  }
                />

                {isSignUp ? (
                  <Input
                    accessibilityLabel="Confirm password"
                    placeholder="Confirm password"
                    size="lg"
                    secureTextEntry
                    autoComplete="new-password"
                    textContentType="newPassword"
                    value={confirmPassword}
                    onChangeText={(value) => {
                      setConfirmPassword(value);
                      if (errors.confirmPassword) {
                        setErrors((current) => ({
                          ...current,
                          confirmPassword: undefined,
                        }));
                      }
                    }}
                    error={errors.confirmPassword}
                    leftIcon={
                      <Ionicons
                        name="lock-closed-outline"
                        size={20}
                        color="#0D132B"
                      />
                    }
                  />
                ) : null}

                <Button
                  label={copy.primaryLabel}
                  size="lg"
                  className="mt-sm"
                  onPress={openVerification}
                />

                <View className="mt-md flex-row items-center gap-md">
                  <View className="h-px flex-1 bg-border" />
                  <Text className="font-poppins body-sm text-text-primary">
                    or continue with
                  </Text>
                  <View className="h-px flex-1 bg-border" />
                </View>

                <Button
                  label="Continue with Google"
                  variant="outline"
                  size="md"
                  leftIcon={
                    <Image
                      source={images.googleLogo}
                      className="h-5 w-5"
                      resizeMode="contain"
                      accessibilityLabel="Google logo"
                    />
                  }
                  textClassName="text-text-primary"
                  onPress={openSocialVerification}
                />

                <Text className="text-center font-poppins body-sm text-text-primary">
                  {copy.footerText}{" "}
                  <Link
                    href={copy.footerHref}
                    className="font-poppins-semibold text-lingua-deep-purple"
                  >
                    {copy.footerLinkText}
                  </Link>
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <VerificationModal
        visible={isVerificationVisible}
        onClose={() => setIsVerificationVisible(false)}
      />
    </SafeAreaView>
  );
}
