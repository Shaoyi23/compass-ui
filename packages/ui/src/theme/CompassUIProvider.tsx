import type { PropsWithChildren } from "react";
import { ThemeProvider } from "@mui/material/styles";
import { createCompassTheme } from "./createCompassTheme";

const compassTheme = createCompassTheme();

export const CompassUIProvider = ({ children }: PropsWithChildren) => (
  <ThemeProvider theme={compassTheme}>{children}</ThemeProvider>
);

