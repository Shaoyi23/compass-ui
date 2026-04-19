import { screen } from "@testing-library/react";
import { FormField } from "../src/components/FormField";
import { renderWithProvider } from "./test-utils";

describe("FormField", () => {
  it("shows help text and renders input", () => {
    renderWithProvider(
      <FormField
        label="Project name"
        helpText="Visible to all operators"
        textFieldProps={{ placeholder: "Enter project name" }}
      />
    );

    expect(screen.getByText("Visible to all operators")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Enter project name")).toBeInTheDocument();
  });
});

