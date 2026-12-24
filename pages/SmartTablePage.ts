import { Locator, Page } from "@playwright/test";
import { Person } from "../test-data/person";
import { BasePage } from "./BasePage";

const columns = [
  "ID",
  "First Name",
  "Last Name",
  "Username",
  "E-mail",
  "Age",
] as const;
export type Column = (typeof columns)[number];

export class SmartTablePage extends BasePage {
  protected readonly path = "/pages/tables/smart-table";
  private readonly head: Locator;
  private readonly body: Locator;
  readonly rows: Locator;
  readonly emptyMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.head = page.locator("ng2-smart-table thead");
    this.body = page.locator("ng2-smart-table tbody");
    this.rows = this.body.getByRole("row");
    this.emptyMessage = this.body.getByText("No data found");
  }

  rowByEmail(email: string): Locator {
    return this.rows.filter({
      has: this.page.getByRole("cell", { name: email, exact: true }),
    });
  }

  cell(row: Locator, column: Column): Locator {
    // The first cell of every row holds the action icons.
    return row.getByRole("cell").nth(columns.indexOf(column) + 1);
  }

  columnCells(column: Column): Locator {
    return this.body.locator(`td:nth-child(${columns.indexOf(column) + 2})`);
  }

  async filterBy(column: Column, value: string) {
    await this.head.getByPlaceholder(column, { exact: true }).fill(value);
  }

  async addPerson(person: Person) {
    await this.head.locator(".nb-plus").click();
    const form = this.head
      .getByRole("row")
      .filter({ has: this.page.locator(".nb-checkmark") });
    const values: Record<Column, string> = {
      ID: person.id,
      "First Name": person.firstName,
      "Last Name": person.lastName,
      Username: person.username,
      "E-mail": person.email,
      Age: person.age,
    };
    for (const column of columns) {
      await form.getByPlaceholder(column, { exact: true }).fill(values[column]);
    }
    await form.locator(".nb-checkmark").click();
  }

  async editCell(email: string, column: Column, value: string) {
    await this.rowByEmail(email).locator(".nb-edit").click();
    // In edit mode the cells become inputs, so find the row by its save icon.
    const editor = this.rows.filter({
      has: this.page.locator(".nb-checkmark"),
    });
    await editor.getByPlaceholder(column, { exact: true }).fill(value);
    await editor.locator(".nb-checkmark").click();
  }

  /** Clicks delete, answers the browser confirm, and returns its message. */
  async deleteRow(email: string, answer: "accept" | "dismiss") {
    let message = "";
    this.page.once("dialog", async (dialog) => {
      message = dialog.message();
      await dialog[answer]();
    });
    await this.rowByEmail(email).locator(".nb-trash").click();
    return message;
  }

  async goToPage(pageNumber: number) {
    await this.page
      .locator("ng2-smart-table-pager")
      .getByRole("link", { name: String(pageNumber), exact: true })
      .click();
  }
}
