import type { PropsWithChildren, ReactElement } from "react";
import { render } from "@testing-library/react";
import { CompassUIProvider } from "../src/theme";

export const renderWithProvider = (ui: ReactElement) =>
  render(<CompassUIProvider>{ui}</CompassUIProvider>);

export const TestWrapper = ({ children }: PropsWithChildren) => (
  <CompassUIProvider>{children}</CompassUIProvider>
);
