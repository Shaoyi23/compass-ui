import type { DialogProps } from "@mui/material/Dialog";
import type { ReactNode } from "react";

export interface ModalProps extends Omit<DialogProps, "title"> {
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode | null;
  confirmText?: string;
  cancelText?: string;
  confirmLoading?: boolean;
  showCloseButton?: boolean;
  onConfirm?: () => void;
  onCancel?: () => void;
}

