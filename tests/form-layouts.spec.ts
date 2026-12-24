import { expect, test } from "../fixtures";
import { createPerson } from "../test-data/person";

test(
  "user can fill the Using the Grid form",
  { tag: ["@smoke", "@regression"] },
  async ({ formLayoutsPage }) => {
    const { email } = createPerson();
    await formLayoutsPage.fillGridForm(email, "QA-Password");
    await expect(formLayoutsPage.gridEmailInput).toHaveValue(email);
    await expect(formLayoutsPage.gridPasswordInput).toHaveValue("QA-Password");
    await expect(formLayoutsPage.gridSignInButton).toBeEnabled();
  },
);

test(
  "password field hides what the user types",
  { tag: "@regression" },
  async ({ formLayoutsPage }) => {
    await expect(formLayoutsPage.gridPasswordInput).toHaveAttribute(
      "type",
      "password",
    );
  },
);

test(
  "only one radio option can be selected at a time",
  { tag: "@regression" },
  async ({ formLayoutsPage }) => {
    await formLayoutsPage.selectGridRadio("Option 1");
    await expect(formLayoutsPage.gridRadio("Option 1")).toBeChecked();

    await formLayoutsPage.selectGridRadio("Option 2");
    await expect(formLayoutsPage.gridRadio("Option 2")).toBeChecked();
    await expect(formLayoutsPage.gridRadio("Option 1")).not.toBeChecked();
  },
);

test(
  "disabled radio option cannot be used",
  { tag: "@regression" },
  async ({ formLayoutsPage }) => {
    await expect(formLayoutsPage.gridRadio("Disabled Option")).toBeDisabled();
  },
);

test(
  "user can fill the inline form and toggle Remember me",
  { tag: "@regression" },
  async ({ formLayoutsPage }) => {
    const { firstName, email } = createPerson();
    await formLayoutsPage.fillInlineForm(firstName, email);
    await expect(formLayoutsPage.inlineNameInput).toHaveValue(firstName);
    await expect(formLayoutsPage.inlineEmailInput).toHaveValue(email);

    await formLayoutsPage.toggleInlineRememberMe();
    await expect(formLayoutsPage.inlineRememberMe).toBeChecked();
    await formLayoutsPage.toggleInlineRememberMe();
    await expect(formLayoutsPage.inlineRememberMe).not.toBeChecked();
  },
);
