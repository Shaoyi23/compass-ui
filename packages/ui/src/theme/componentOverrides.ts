import type { Components, Theme } from "@mui/material/styles";
import { tokens } from "../tokens";

export const createComponentOverrides = (): Components<Theme> => ({
  MuiButtonBase: {
    defaultProps: {
      disableRipple: true
    }
  },
  MuiPaper: {
    styleOverrides: {
      root: {
        borderRadius: tokens.radius.md,
        backgroundImage: "none"
      }
    }
  },
  MuiTextField: {
    defaultProps: {
      variant: "outlined",
      size: "medium",
      fullWidth: true
    }
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: {
        minHeight: 44,
        borderRadius: tokens.radius.sm,
        backgroundColor: tokens.colors.neutral[0],
        transition: "border-color 160ms ease, box-shadow 160ms ease",
        "& .MuiOutlinedInput-notchedOutline": {
          borderColor: tokens.colors.neutral[300]
        },
        "&:hover .MuiOutlinedInput-notchedOutline": {
          borderColor: tokens.colors.neutral[400]
        },
        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          borderColor: tokens.colors.brand[500],
          borderWidth: 1
        }
      },
      input: {
        paddingTop: 10,
        paddingBottom: 10
      }
    }
  },
  MuiDialog: {
    styleOverrides: {
      paper: {
        borderRadius: tokens.radius.lg,
        border: `1px solid ${tokens.colors.neutral[200]}`,
        boxShadow: tokens.shadows.lg
      }
    }
  },
  MuiTableCell: {
    styleOverrides: {
      root: {
        borderBottom: `1px solid ${tokens.colors.neutral[200]}`
      },
      head: {
        color: tokens.colors.neutral[700],
        fontWeight: tokens.typography.fontWeight.semibold,
        backgroundColor: tokens.colors.neutral[50]
      }
    }
  }
});

