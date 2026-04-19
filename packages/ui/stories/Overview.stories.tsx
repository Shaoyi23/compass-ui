import type { Meta, StoryObj } from "@storybook/react";
import { LandingPageShowcase } from "./showcase/LandingPageShowcase";

const meta = {
  title: "Overview/Landing Page",
  component: LandingPageShowcase,
  parameters: {
    layout: "fullscreen"
  }
} satisfies Meta<typeof LandingPageShowcase>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
