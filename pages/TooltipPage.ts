import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class TooltipPage extends BasePage {
  protected readonly path = "/pages/modal-overlays/tooltip";
  readonly tooltip: Locator;

  constructor(page: Page) {
    super(page);
    this.tooltip = page.locator("nb-tooltip");
  }

  async hoverPlacement(placement: "Top" | "Right" | "Bottom" | "Left") {
    await this.page
      .locator("nb-card")
      .filter({ hasText: "Tooltip Placements" })
      .getByRole("button", { name: placement })
      .hover();
  }
}
