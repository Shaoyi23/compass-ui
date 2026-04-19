import { forwardRef } from "react";
import MuiButton from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import { styled, alpha } from "@mui/material/styles";
import { tokens } from "../../tokens";
import { getComponentSizeMap } from "../../utils/getComponentSizeMap";
import type { ButtonProps, CompassButtonVariant } from "./Button.types";

const variantStyles: Record<CompassButtonVariant, Record<string, string>> = {
  primary: {
    backgroundColor: tokens.colors.brand[600],
    color: tokens.colors.neutral[0],
    borderColor: tokens.colors.brand[600],
    hoverBackgroundColor: tokens.colors.brand[700],
    hoverBorderColor: tokens.colors.brand[700]
  },
  secondary: {
    backgroundColor: tokens.colors.neutral[900],
    color: tokens.colors.neutral[0],
    borderColor: tokens.colors.neutral[900],
    hoverBackgroundColor: tokens.colors.neutral[800],
    hoverBorderColor: tokens.colors.neutral[800]
  },
  ghost: {
    backgroundColor: tokens.colors.neutral[0],
    color: tokens.colors.neutral[800],
    borderColor: tokens.colors.neutral[300],
    hoverBackgroundColor: tokens.colors.neutral[50],
    hoverBorderColor: tokens.colors.neutral[400]
  },
  danger: {
    backgroundColor: tokens.colors.danger[600],
    color: tokens.colors.neutral[0],
    borderColor: tokens.colors.danger[600],
    hoverBackgroundColor: tokens.colors.danger[700],
    hoverBorderColor: tokens.colors.danger[700]
  },
  text: {
    backgroundColor: "transparent",
    color: tokens.colors.neutral[700],
    borderColor: "transparent",
    hoverBackgroundColor: alpha(tokens.colors.brand[600], 0.08),
    hoverBorderColor: "transparent"
  }
};

const StyledButton = styled(MuiButton, {
  shouldForwardProp: (prop) => prop !== "compassVariant" && prop !== "compassSize"
})<{
  compassVariant: CompassButtonVariant;
  compassSize: NonNullable<ButtonProps["size"]>;
}>(({ compassVariant, compassSize }) => {
  const sizeMap = getComponentSizeMap(compassSize);
  const styles = variantStyles[compassVariant];

  return {
    minHeight: sizeMap.minHeight,
    paddingInline: sizeMap.paddingX,
    fontSize: sizeMap.fontSize,
    borderRadius: tokens.radius.sm,
    borderWidth: 1,
    borderStyle: "solid",
    boxShadow: compassVariant === "primary" ? tokens.shadows.xs : "none",
    backgroundColor: styles.backgroundColor,
    color: styles.color,
    borderColor: styles.borderColor,
    "&:hover": {
      backgroundColor: styles.hoverBackgroundColor,
      borderColor: styles.hoverBorderColor,
      boxShadow: compassVariant === "primary" ? tokens.shadows.sm : "none"
    },
    "&.Mui-disabled": {
      backgroundColor:
        compassVariant === "text" ? "transparent" : tokens.colors.neutral[100],
      color: tokens.colors.neutral[400],
      borderColor: compassVariant === "text" ? "transparent" : tokens.colors.neutral[200]
    }
  };
});

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = "primary",
      size = "md",
      loading = false,
      icon,
      iconPosition = "start",
      disabled,
      ...props
    },
    ref
  ) => {
    const iconNode = loading ? (
      <CircularProgress color="inherit" size={16} />
    ) : (
      icon
    );

    return (
      <StyledButton
        ref={ref}
        compassVariant={variant}
        compassSize={size}
        disabled={disabled || loading}
        startIcon={iconPosition === "start" ? iconNode : undefined}
        endIcon={iconPosition === "end" ? iconNode : undefined}
        {...props}
      >
        {children}
      </StyledButton>
    );
  }
);

Button.displayName = "Button";

