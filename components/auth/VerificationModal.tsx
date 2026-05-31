import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";

type VerificationModalProps = {
  visible: boolean;
  onClose: () => void;
};

const codeLength = 6;

export default function VerificationModal({
  visible,
  onClose,
}: VerificationModalProps) {
  const [code, setCode] = useState("");
  const inputRef = useRef<TextInput | null>(null);

  useEffect(() => {
    if (visible) {
      const timeoutId = setTimeout(() => inputRef.current?.focus(), 250);
      return () => clearTimeout(timeoutId);
    }

    return undefined;
  }, [visible]);

  const resetAndClose = () => {
    setCode("");
    onClose();
  };

  const handleCodeChange = (value: string) => {
    const nextCode = value.replace(/\D/g, "").slice(0, codeLength);
    setCode(nextCode);

    if (nextCode.length === codeLength) {
      resetAndClose();
      router.replace("/(tabs)/home");
    }
  };

  return (
    <Modal
      animationType="fade"
      transparent
      visible={visible}
      onRequestClose={resetAndClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 16 : 0}
        className="flex-1 justify-end bg-black/40 px-lg pb-lg"
      >
        <View className="rounded-ds-xl bg-white p-lg">
          <Text className="text-center font-poppins-semibold h2 text-text-primary">
            Verify your email
          </Text>
          <Text className="mt-sm text-center font-poppins body-sm text-text-secondary">
            You have received an email. Enter the 6 digit verification code to
            continue.
          </Text>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Enter verification code"
            className="mt-lg flex-row justify-between gap-sm"
            onPress={() => inputRef.current?.focus()}
          >
            {Array.from({ length: codeLength }).map((_, index) => (
              <View
                key={index}
                className="h-12 flex-1 items-center justify-center rounded-ds-md border border-border bg-surface"
              >
                <Text className="font-poppins-semibold text-[18px] leading-[24px] text-text-primary">
                  {code[index] ?? ""}
                </Text>
              </View>
            ))}
          </Pressable>

          <TextInput
            ref={inputRef}
            accessibilityLabel="Verification code"
            caretHidden
            className="absolute h-1 w-1 opacity-0"
            keyboardType="number-pad"
            maxLength={codeLength}
            returnKeyType="done"
            textContentType="oneTimeCode"
            value={code}
            onChangeText={handleCodeChange}
          />

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Cancel verification"
            className="mt-md min-h-12 items-center justify-center rounded-ds-md bg-surface"
            onPress={resetAndClose}
          >
            <Text className="font-poppins-semibold body-md text-text-primary">
              Cancel
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
