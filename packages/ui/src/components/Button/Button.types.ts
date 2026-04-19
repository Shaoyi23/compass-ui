import type { ButtonProps as MuiButtonProps } from "@mui/material/Button";
import type { ReactNode } from "react";
import type { CompassSize } from "../../types/common";

export type CompassButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "danger"
  | "text";

export interface ButtonProps
  extends Omit<MuiButtonProps, "variant" | "size" | "color" | "startIcon" | "endIcon"> {
  variant?: CompassButtonVariant;
  size?: CompassSize;
  loading?: boolean;
  icon?: ReactNode;
  iconPosition?: "start" | "end";
}

