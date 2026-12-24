import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class DialogPage extends BasePage {
  protected readonly path = "/pages/modal-overlays/dialog";
  readonly dialog: Locator;
  readonly names: Locator;

  constructor(page: Page) {
    super(page);
    this.dialog = page.locator("nb-dialog-container");
    this.names = page
      .locator("nb-card")
      .filter({ hasText: "Random dialog" })
      .getByRole("listitem");
  }

  async openDialog(buttonName: string) {
    await this.page
      .getByRole("button", { name: buttonName, exact: true })
      .click();
  }

  async dismiss() {
    await this.dialog.getByRole("button", { name: "Dismiss Dialog" }).click();
  }

  async clickBackdrop() {
    await this.page.mouse.click(5, 5);
  }

  async fillName(name: string) {
    await this.openDialog("Enter Name");
    const nameInput = this.dialog.getByPlaceholder("Name");
    const reminderOk = this.dialog.getByRole("button", { name: "OK" });

    // The site randomly shows a "Friendly reminder" dialog before the form.
    await nameInput.or(reminderOk).first().waitFor();
    if (await reminderOk.isVisible()) {
      await reminderOk.click();
    }
    await nameInput.fill(name);
  }

  async submitName() {
    await this.dialog.getByRole("button", { name: "Submit" }).click();
  }

  async cancelName() {
    await this.dialog.getByRole("button", { name: "Cancel" }).click();
  }
}
