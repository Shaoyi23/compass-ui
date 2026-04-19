import { createTheme } from "@mui/material/styles";
import { tokens } from "../tokens";
import { createComponentOverrides } from "./componentOverrides";

declare module "@mui/material/styles" {
  interface Theme {
    compassTokens: typeof tokens;
  }

  interface ThemeOptions {
    compassTokens?: typeof tokens;
  }
}

export const createCompassTheme = () => {
  const theme = createTheme({
    compassTokens: tokens,
    palette: {
      mode: "light",
      primary: {
        main: tokens.colors.brand[600],
        light: tokens.colors.brand[400],
        dark: tokens.colors.brand[800],
        contrastText: tokens.colors.neutral[0]
      },
      secondary: {
        main: tokens.colors.neutral[800],
        contrastText: tokens.colors.neutral[0]
      },
      error: {
        main: tokens.colors.danger[600]
      },
      warning: {
        main: tokens.colors.warning[500]
      },
      success: {
        main: tokens.colors.success[500]
      },
      info: {
        main: tokens.colors.info[500]
      },
      background: {
        default: tokens.colors.neutral[50],
        paper: tokens.colors.neutral[0]
      },
      text: {
        primary: tokens.colors.neutral[900],
        secondary: tokens.colors.neutral[600]
      },
      divider: tokens.colors.neutral[200]
    },
    shape: {
      borderRadius: tokens.radius.md
    },
    spacing: (factor: number) => `${factor * 4}px`,
    typography: {
      fontFamily: tokens.typography.fontFamily,
      h1: {
        fontSize: tokens.typography.fontSize["3xl"],
        fontWeight: tokens.typography.fontWeight.bold,
        lineHeight: tokens.typography.lineHeight.md
      },
      h2: {
        fontSize: tokens.typography.fontSize["2xl"],
        fontWeight: tokens.typography.fontWeight.bold,
        lineHeight: tokens.typography.lineHeight.md
      },
      h3: {
        fontSize: tokens.typography.fontSize.xl,
        fontWeight: tokens.typography.fontWeight.semibold,
        lineHeight: tokens.typography.lineHeight.md
      },
      body1: {
        fontSize: tokens.typography.fontSize.md,
        lineHeight: tokens.typography.lineHeight.md
      },
      body2: {
        fontSize: tokens.typography.fontSize.sm,
        lineHeight: tokens.typography.lineHeight.md
      },
      button: {
        textTransform: "none",
        fontWeight: tokens.typography.fontWeight.semibold,
        letterSpacing: 0
      },
      caption: {
        fontSize: tokens.typography.fontSize.xs,
        lineHeight: tokens.typography.lineHeight.sm
      }
    },
    shadows: [
      "none",
      tokens.shadows.xs,
      tokens.shadows.xs,
      tokens.shadows.sm,
      tokens.shadows.sm,
      tokens.shadows.sm,
      tokens.shadows.md,
      tokens.shadows.md,
      tokens.shadows.md,
      tokens.shadows.md,
      tokens.shadows.lg,
      tokens.shadows.lg,
      tokens.shadows.lg,
      tokens.shadows.lg,
      tokens.shadows.lg,
      tokens.shadows.lg,
      tokens.shadows.lg,
      tokens.shadows.lg,
      tokens.shadows.lg,
      tokens.shadows.lg,
      tokens.shadows.lg,
      tokens.shadows.lg,
      tokens.shadows.lg,
      tokens.shadows.lg,
      tokens.shadows.lg
    ]
  });

  theme.components = createComponentOverrides() as typeof theme.components;
  return theme;
};
