import { screen } from "@testing-library/react";
import { Button } from "../src/components/Button";
import { renderWithProvider } from "./test-utils";

describe("Button", () => {
  it("renders loading state and disables interaction", () => {
    renderWithProvider(
      <Button loading>
        Save
      </Button>
    );

    const button = screen.getByRole("button", { name: /save/i });
    expect(button).toBeDisabled();
    expect(button.querySelector("svg")).toBeInTheDocument();
  });
});
