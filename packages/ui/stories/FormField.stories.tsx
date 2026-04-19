import type { Meta, StoryObj } from "@storybook/react";
import Stack from "@mui/material/Stack";
import { FormField } from "../src/components/FormField";

const meta = {
  title: "Components/FormField",
  component: FormField,
  tags: ["autodocs"]
} satisfies Meta<typeof FormField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const TextAndSelect: Story = {
  render: () => (
    <Stack spacing={3} sx={{ width: 360 }}>
      <FormField
        label="Project name"
        helpText="This name is visible to operators."
        textFieldProps={{ placeholder: "Input project name" }}
      />
      <FormField
        kind="select"
        label="Environment"
        defaultValue="prod"
        options={[
          { label: "Production", value: "prod" },
          { label: "Staging", value: "staging" }
        ]}
      />
    </Stack>
  )
};

export const ChoiceFields: Story = {
  render: () => (
    <Stack spacing={3} sx={{ width: 360 }}>
      <FormField kind="checkbox" label="Enable approval flow" defaultValue />
      <FormField
        kind="radio"
        label="Visibility"
        defaultValue="team"
        options={[
          { label: "Only current team", value: "team" },
          { label: "All business units", value: "org" }
        ]}
      />
    </Stack>
  )
};

