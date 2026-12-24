import { Locator, Page } from "@playwright/test";

export class SideMenu {
  private readonly container: Locator;

  constructor(page: Page) {
    this.container = page.locator("nb-menu");
  }

  private link(name: string): Locator {
    return this.container.getByRole("link", { name, exact: true });
  }

  async goTo(group: string, pageName: string) {
    const groupLink = this.link(group);
    // Clicking an open group would collapse it, so only click when it is closed.
    if ((await groupLink.getAttribute("aria-expanded")) !== "true") {
      await groupLink.click();
    }
    await this.link(pageName).click();
  }

  async goToDashboard() {
    await this.link("IoT Dashboard").click();
  }
}
