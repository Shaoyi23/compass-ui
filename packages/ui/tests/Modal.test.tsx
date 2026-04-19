import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Typography from "@mui/material/Typography";
import { Modal } from "../src/components/Modal";
import { renderWithProvider } from "./test-utils";

describe("Modal", () => {
  it("renders default footer actions", async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();

    renderWithProvider(
      <Modal open title="Confirm archive" onConfirm={onConfirm}>
        <Typography>Archive this record?</Typography>
      </Modal>
    );

    await user.click(screen.getByRole("button", { name: /confirm/i }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });
});

