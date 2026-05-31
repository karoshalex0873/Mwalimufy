import { Ionicons } from "@expo/vector-icons";
import { forwardRef, ReactNode, useState } from "react";
import {
  Pressable,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";

type InputSize = "sm" | "md" | "lg";

type InputProps = TextInputProps & {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  containerClassName?: string;
  inputClassName?: string;
  labelClassName?: string;
  size?: InputSize;
  required?: boolean;
  showPasswordToggle?: boolean;
};

const sizeStyles: Record<InputSize, string> = {
  sm: "min-h-11 px-md body-sm",
  md: "min-h-12 px-md body-md",
  lg: "min-h-14 px-md body-lg",
};

const iconPaddingStyles = {
  left: "pl-12",
  right: "pr-12",
  both: "pl-12 pr-12",
};

const Input = forwardRef<TextInput, InputProps>(
  (
    {
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      containerClassName = "",
      inputClassName = "",
      labelClassName = "",
      size = "md",
      required = false,
      showPasswordToggle = false,
      secureTextEntry,
      editable = true,
      placeholderTextColor = "#9CA3AF",
      accessibilityLabel,
      ...textInputProps
    },
    ref
    ) => {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const inputLabel = label;
    const hasError = Boolean(error);
    const isDisabled = editable === false;
    const shouldShowToggle = showPasswordToggle || secureTextEntry;
    const resolvedRightIcon = shouldShowToggle ? (
      <Ionicons
        color="#64748b"
        name={isPasswordVisible ? "eye-off-outline" : "eye-outline"}
        size={20}
      />
    ) : (
      rightIcon
    );

    const horizontalPadding =
      leftIcon && resolvedRightIcon
        ? iconPaddingStyles.both
        : leftIcon
          ? iconPaddingStyles.left
          : resolvedRightIcon
            ? iconPaddingStyles.right
            : "";

    return (
      <View className={["w-full", containerClassName].join(" ")}>
        {inputLabel ? (
          <Text
            className={[
              "mb-sm font-poppins-medium text-[13px] leading-[18px] text-text-primary",
              labelClassName,
            ].join(" ")}
          >
            {inputLabel}
            {required ? <Text className="text-error"> *</Text> : null}
          </Text>
        ) : null}

        <View className="relative">
          {leftIcon ? (
            <View className="absolute left-4 top-0 z-10 h-full w-6 items-center justify-center">
              {leftIcon}
            </View>
          ) : null}

          <TextInput
            ref={ref}
            accessibilityLabel={accessibilityLabel ?? inputLabel}
            accessibilityState={{ disabled: isDisabled }}
            editable={editable}
            placeholderTextColor={placeholderTextColor}
            secureTextEntry={secureTextEntry && !isPasswordVisible}
            className={[
              "w-full input",
              "border-border bg-white text-text-primary focus:border-lingua-purple",
              sizeStyles[size],
              horizontalPadding,
              hasError ? "border-error" : "",
              isDisabled ? "bg-surface text-text-secondary opacity-70" : "",
              inputClassName,
            ].join(" ")}
            {...textInputProps}
          />

          {resolvedRightIcon ? (
            <Pressable
              accessibilityLabel={
                shouldShowToggle ? "Toggle password visibility" : undefined
              }
              accessibilityRole={shouldShowToggle ? "button" : undefined}
              disabled={!shouldShowToggle}
              onPress={() => setIsPasswordVisible((value) => !value)}
              className="absolute right-4 top-0 h-full w-6 items-center justify-center"
            >
              {resolvedRightIcon}
            </Pressable>
          ) : null}
        </View>

        {error || helperText ? (
          <Text
            className={[
              "mt-sm body-sm",
              hasError ? "text-error" : "text-text-secondary",
            ].join(" ")}
          >
            {error ?? helperText}
          </Text>
        ) : null}
      </View>
    );
  }
);

Input.displayName = "Input";

export default Input;
