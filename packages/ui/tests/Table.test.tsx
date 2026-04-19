import { screen } from "@testing-library/react";
import { Table } from "../src/components/Table";
import { renderWithProvider } from "./test-utils";

describe("Table", () => {
  it("renders empty state copy", () => {
    renderWithProvider(
      <Table
        columns={[{ field: "name", headerName: "Name", flex: 1 }]}
        rows={[]}
        emptyText="Nothing here yet"
      />
    );

    expect(screen.getByText("Nothing here yet")).toBeInTheDocument();
  });
});
