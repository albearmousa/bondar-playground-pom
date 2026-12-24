import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export type ToastType = "primary" | "success" | "info" | "warning" | "danger";

export class ToastrPage extends BasePage {
  protected readonly path = "/pages/modal-overlays/toastr";
  readonly toast: Locator;

  constructor(page: Page) {
    super(page);
    this.toast = page.locator("nb-toast");
  }

  async showToast(options: {
    title: string;
    content: string;
    type: ToastType;
    /** Milliseconds before the toast hides; 0 keeps it on screen. */
    timeout: number;
  }) {
    await this.page.locator("input[name='title']").fill(options.title);
    await this.page.locator("input[name='content']").fill(options.content);
    await this.page
      .locator("input[name='timeout']")
      .fill(String(options.timeout));
    await this.page.getByRole("combobox").selectOption(options.type);
    await this.page.getByRole("button", { name: "Show toast" }).click();
  }
}
