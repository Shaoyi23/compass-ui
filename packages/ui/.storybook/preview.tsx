import type { Preview } from "@storybook/react";
import { CssBaseline } from "@mui/material";
import { CompassUIProvider } from "../src/theme/CompassUIProvider";

const preview: Preview = {
  decorators: [
    (Story) => (
      <CompassUIProvider>
        <CssBaseline />
        <Story />
      </CompassUIProvider>
    )
  ],
  parameters: {
    controls: {
      expanded: true
    },
    layout: "centered",
    options: {
      storySort: {
        order: ["Overview", "Components"]
      }
    }
  }
};

export default preview;
