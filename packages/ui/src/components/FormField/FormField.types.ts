import type { CheckboxProps } from "@mui/material/Checkbox";
import type { RadioProps } from "@mui/material/Radio";
import type { SelectProps } from "@mui/material/Select";
import type { TextFieldProps } from "@mui/material/TextField";
import type { ReactNode } from "react";

export interface FormFieldOption {
  label: string;
  value: string;
  disabled?: boolean;
}

type TextLikeProps = Omit<TextFieldProps, "select" | "variant" | "size">;
type SelectLikeProps = Omit<SelectProps, "native" | "variant" | "size">;

export interface FormFieldProps {
  name?: string;
  label?: ReactNode;
  helpText?: ReactNode;
  errorText?: ReactNode;
  required?: boolean;
  fullWidth?: boolean;
  kind?: "text" | "select" | "checkbox" | "radio";
  options?: FormFieldOption[];
  textFieldProps?: TextLikeProps;
  selectProps?: SelectLikeProps;
  checkboxProps?: CheckboxProps;
  radioProps?: RadioProps;
  value?: unknown;
  defaultValue?: unknown;
  onChange?: (...args: unknown[]) => void;
}

