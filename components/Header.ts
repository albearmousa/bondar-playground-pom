import { Locator, Page } from "@playwright/test";
import { Theme } from "../test-data/themes";

export class Header {
  private readonly page: Page;
  private readonly container: Locator;
  readonly title: Locator;
  readonly userName: Locator;
  readonly themeSelector: Locator;

  constructor(page: Page) {
    this.page = page;
    this.container = page.locator("ngx-header");
    this.title = this.container.getByRole("link", { name: "Playground" });
    this.userName = this.container.locator(".user-name");
    this.themeSelector = this.container.locator("nb-select button");
  }

  async selectTheme(theme: Theme) {
    await this.themeSelector.click();
    // The options render in an overlay outside the header, so search the page.
    await this.page
      .locator("nb-option-list nb-option")
      .filter({ hasText: theme })
      .click();
  }
}
