import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class FormLayoutsPage extends BasePage {
  protected readonly path = "/pages/forms/layouts";

  private readonly gridForm: Locator;
  readonly gridEmailInput: Locator;
  readonly gridPasswordInput: Locator;
  readonly gridSignInButton: Locator;

  private readonly inlineForm: Locator;
  readonly inlineNameInput: Locator;
  readonly inlineEmailInput: Locator;
  readonly inlineRememberMe: Locator;

  constructor(page: Page) {
    super(page);
    // Several forms share the same labels, so every field is scoped to its card.
    this.gridForm = page
      .locator("nb-card")
      .filter({ hasText: "Using the Grid" });
    this.gridEmailInput = this.gridForm.getByLabel("Email");
    this.gridPasswordInput = this.gridForm.getByLabel("Password");
    this.gridSignInButton = this.gridForm.getByRole("button", {
      name: "Sign in",
    });

    this.inlineForm = page
      .locator("nb-card")
      .filter({ hasText: "Inline form" });
    this.inlineNameInput = this.inlineForm.getByPlaceholder("Jane Doe");
    this.inlineEmailInput = this.inlineForm.getByPlaceholder("Email");
    this.inlineRememberMe = this.inlineForm.getByRole("checkbox", {
      name: "Remember me",
    });
  }

  gridRadio(name: string): Locator {
    return this.gridForm.getByRole("radio", { name });
  }

  async fillGridForm(email: string, password: string) {
    await this.gridEmailInput.fill(email);
    await this.gridPasswordInput.fill(password);
  }

  async selectGridRadio(name: string) {
    // The native radio is visually hidden; users click its visible label.
    await this.gridForm.getByText(name, { exact: true }).click();
  }

  async fillInlineForm(name: string, email: string) {
    await this.inlineNameInput.fill(name);
    await this.inlineEmailInput.fill(email);
  }

  async toggleInlineRememberMe() {
    await this.inlineForm.getByText("Remember me").click();
  }
}
