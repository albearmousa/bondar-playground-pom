import { expect, test } from "../../fixtures";
import { FormLayoutsPage } from "../../pages/FormLayoutsPage";
import { createPerson } from "../../test-data/person";
import { themes } from "../../test-data/themes";

test.describe("User journeys", { tag: "@e2e" }, () => {
  test("person record can be created, found, updated and deleted", async ({
    smartTablePage,
  }) => {
    const person = createPerson({ age: "30" });
    const row = smartTablePage.rowByEmail(person.email);

    await test.step("create", async () => {
      await smartTablePage.addPerson(person);
      await expect(row).toBeVisible();
    });

    await test.step("find", async () => {
      await smartTablePage.filterBy("E-mail", person.email);
      await expect(smartTablePage.rows).toHaveCount(1);
      await expect(smartTablePage.cell(row, "First Name")).toHaveText(
        person.firstName,
      );
    });

    await test.step("update", async () => {
      await smartTablePage.editCell(person.email, "Age", "31");
      await expect(smartTablePage.cell(row, "Age")).toHaveText("31");
    });

    await test.step("delete", async () => {
      await smartTablePage.deleteRow(person.email, "accept");
      await expect(row).toHaveCount(0);
    });
  });

  test("chosen theme and side menu follow the user across pages", async ({
    dashboard,
    page,
  }) => {
    const { email } = createPerson();
    const formLayoutsPage = new FormLayoutsPage(page);

    await dashboard.header.selectTheme("Cosmic");
    await dashboard.sideMenu.goTo("Forms", "Form Layouts");
    await formLayoutsPage.fillGridForm(email, "QA-Password");
    await expect(formLayoutsPage.gridEmailInput).toHaveValue(email);
    await expect(page.locator("body")).toContainClass(themes.Cosmic);

    await formLayoutsPage.sideMenu.goToDashboard();
    await expect(page).toHaveURL("/pages/iot-dashboard");
    await expect(page.locator("body")).toContainClass(themes.Cosmic);
  });

  test("task can be added and moved to Done", async ({ dragDropPage }) => {
    const task = "QA-Write tests";
    await dragDropPage.addTask(task);
    await expect(
      dragDropPage.todoItems.filter({ hasText: task }),
    ).toBeVisible();

    await dragDropPage.moveToDone(task);
    await expect(dragDropPage.doneItems).toHaveCount(1);
    await expect(dragDropPage.doneItems).toContainText(task);
    await expect(dragDropPage.todoItems.filter({ hasText: task })).toHaveCount(
      0,
    );
  });
});
