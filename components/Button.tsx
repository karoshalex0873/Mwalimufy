import type { ReactNode } from "react";
import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  Text,
  View,
} from "react-native";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = PressableProps & {
  label?: string;
  loading?: boolean;
  loadingLabel?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  textClassName?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
};

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-lingua-deep-purple active:bg-lingua-purple",
  secondary: "bg-lingua-purple active:bg-lingua-deep-purple",
  outline: "border border-border bg-background active:bg-surface",
  ghost: "bg-transparent active:bg-surface",
  danger: "bg-error active:opacity-90",
};

const variantTextStyles: Record<ButtonVariant, string> = {
  primary: "text-white",
  secondary: "text-white",
  outline: "text-text-primary",
  ghost: "text-text-primary",
  danger: "text-white",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "min-h-10 px-md",
  md: "min-h-12 px-lg",
  lg: "min-h-14 px-xl",
};

const sizeTextStyles: Record<ButtonSize, string> = {
  sm: "body-sm",
  md: "body-md",
  lg: "body-lg",
};

export default function Button({
  label,
  loading = false,
  loadingLabel,
  variant = "primary",
  size = "md",
  fullWidth = true,
  disabled,
  className = "",
  textClassName = "",
  leftIcon,
  rightIcon,
  accessibilityLabel,
  ...pressableProps
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const buttonLabel = label ?? "";
  const spinnerColor =
    variant === "outline" || variant === "ghost" ? "#0D132B" : "#ffffff";

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? buttonLabel}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      className={[
        "items-center justify-center rounded-ds-md",
        "flex-row gap-2",
        fullWidth ? "w-full" : "",
        sizeStyles[size],
        variantStyles[variant],
        isDisabled ? "opacity-60" : "",
        className,
      ].join(" ")}
      {...pressableProps}
    >
      {loading ? <ActivityIndicator color={spinnerColor} /> : leftIcon}

      <Text
        className={[
          "text-center font-poppins-semibold",
          sizeTextStyles[size],
          variantTextStyles[variant],
          textClassName,
        ].join(" ")}
      >
        {loading ? loadingLabel ?? buttonLabel : buttonLabel}
      </Text>

      {!loading && rightIcon ? <View>{rightIcon}</View> : null}
    </Pressable>
  );
}
