import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { tokens } from "../../tokens";
import { Button } from "../Button";
import type { ModalProps } from "./Modal.types";

const Header = styled("div")({
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: tokens.spacing[4]
});

const Content = styled(DialogContent)({
  paddingTop: 0
});

export const Modal = ({
  title,
  description,
  children,
  footer,
  confirmText = "Confirm",
  cancelText = "Cancel",
  confirmLoading = false,
  showCloseButton = true,
  onConfirm,
  onCancel,
  onClose,
  maxWidth = "sm",
  fullWidth = true,
  ...props
}: ModalProps) => {
  const handleClose = (
    event: object,
    reason: "backdropClick" | "escapeKeyDown"
  ) => {
    onCancel?.();
    onClose?.(event, reason);
  };

  const resolvedFooter =
    footer === undefined ? (
      <>
        <Button variant="ghost" onClick={onCancel}>
          {cancelText}
        </Button>
        <Button variant="primary" onClick={onConfirm} loading={confirmLoading}>
          {confirmText}
        </Button>
      </>
    ) : (
      footer
    );

  return (
    <Dialog onClose={handleClose} maxWidth={maxWidth} fullWidth={fullWidth} {...props}>
      {(title || showCloseButton) && (
        <DialogTitle>
          <Header>
            <Stack spacing={1}>
              {title ? <Typography variant="h3">{title}</Typography> : null}
              {description ? (
                <Typography variant="body2" color="text.secondary">
                  {description}
                </Typography>
              ) : null}
            </Stack>
            {showCloseButton ? (
              <IconButton aria-label="Close" onClick={() => onCancel?.()} size="small">
                <CloseRoundedIcon fontSize="small" />
              </IconButton>
            ) : null}
          </Header>
        </DialogTitle>
      )}
      <Content>{children}</Content>
      {resolvedFooter !== null ? <DialogActions>{resolvedFooter}</DialogActions> : null}
    </Dialog>
  );
};

