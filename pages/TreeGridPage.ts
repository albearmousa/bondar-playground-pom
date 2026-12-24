import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class TreeGridPage extends BasePage {
  protected readonly path = "/pages/tables/tree-grid";
  private readonly searchInput: Locator;
  readonly rows: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.getByLabel("Search:");
    this.rows = page.locator("tr[nbtreegridrow]");
  }

  row(name: string): Locator {
    return this.rows.filter({ hasText: name });
  }

  async expand(name: string) {
    await this.row(name).getByRole("button", { name: "expand" }).click();
  }

  async search(text: string) {
    await this.searchInput.fill(text);
  }
}
