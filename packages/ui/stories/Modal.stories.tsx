import type { Meta, StoryObj } from "@storybook/react";
import Typography from "@mui/material/Typography";
import { Modal } from "../src/components/Modal";

const meta = {
  title: "Components/Modal",
  component: Modal,
  tags: ["autodocs"],
  args: {
    open: true,
    title: "Archive record",
    description: "The record will be moved out of the active list but can still be restored later."
  }
} satisfies Meta<typeof Modal>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Modal {...args}>
      <Typography variant="body1">
        This dialog keeps the structure stable: header, content, footer, and a close
        action.
      </Typography>
    </Modal>
  )
};

export const CustomFooter: Story = {
  args: {
    footer: <Typography variant="body2">Custom footer region</Typography>
  },
  render: (args) => (
    <Modal {...args}>
      <Typography variant="body1">Use custom footer when the action model is special.</Typography>
    </Modal>
  )
};

