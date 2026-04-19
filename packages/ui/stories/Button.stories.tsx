import type { Meta, StoryObj } from "@storybook/react";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import Stack from "@mui/material/Stack";
import { Button } from "../src/components/Button";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    children: "Create workspace"
  }
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  render: (args) => (
    <Stack direction="row" spacing={2}>
      <Button {...args} variant="primary" />
      <Button {...args} variant="secondary" />
      <Button {...args} variant="ghost" />
      <Button {...args} variant="danger" />
      <Button {...args} variant="text" />
    </Stack>
  )
};

export const LoadingWithIcon: Story = {
  args: {
    variant: "primary",
    icon: <AddRoundedIcon />,
    loading: true,
    children: "Saving"
  }
};

