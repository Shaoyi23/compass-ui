import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../src/components/Button";
import { Table } from "../src/components/Table";

const meta = {
  title: "Components/Table",
  component: Table,
  tags: ["autodocs"]
} satisfies Meta<typeof Table>;

export default meta;

type Story = StoryObj<typeof meta>;

const rows = [
  { id: 1, name: "North Region", owner: "Luna", status: "Healthy" },
  { id: 2, name: "Data Platform", owner: "Miles", status: "Reviewing" }
];

export const Default: Story = {
  args: {
    title: "Active workspaces",
    toolbar: <Button variant="ghost">Filter</Button>,
    columns: [
      { field: "name", headerName: "Workspace", flex: 1, minWidth: 180 },
      { field: "owner", headerName: "Owner", flex: 1, minWidth: 120 },
      { field: "status", headerName: "Status", flex: 1, minWidth: 120 }
    ],
    rows
  }
};

export const Empty: Story = {
  args: {
    title: "Empty dataset",
    columns: [{ field: "name", headerName: "Workspace", flex: 1, minWidth: 180 }],
    rows: [],
    emptyText: "There are no records yet."
  }
};

