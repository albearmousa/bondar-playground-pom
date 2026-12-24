import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class DragDropPage extends BasePage {
  protected readonly path = "/pages/extra-components/drag-drop";
  private readonly itemInput: Locator;
  private readonly doneList: Locator;
  readonly addButton: Locator;
  readonly todoItems: Locator;
  readonly doneItems: Locator;

  constructor(page: Page) {
    super(page);
    this.itemInput = page.getByPlaceholder("add an item...");
    this.addButton = page.getByRole("button", { name: "Add" });
    this.doneList = page.locator("#drop-list");
    this.todoItems = page.locator("#todo-list .example-box");
    this.doneItems = this.doneList.locator(".example-box");
  }

  async addTask(task: string) {
    await this.itemInput.fill(task);
    await this.addButton.click();
  }

  async moveToDone(task: string) {
    await this.todoItems.filter({ hasText: task }).dragTo(this.doneList);
  }
}
