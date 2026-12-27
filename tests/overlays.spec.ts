import { expect, test } from "../fixtures";
import { ToastType } from "../pages/ToastrPage";
import { createPerson } from "../test-data/person";

test.describe("Dialog", { tag: "@regression" }, () => {
  test("dialog opens after a 3 second delay", async ({ dialogPage }) => {
    await dialogPage.openDialog("Open with delay 3 seconds");
    await expect(dialogPage.dialog).toBeVisible();
  });

  test("user can open and dismiss a dialog", async ({ dialogPage }) => {
    await dialogPage.openDialog("Open Dialog with component");
    await expect(dialogPage.dialog).toBeVisible();
    await dialogPage.dismiss();
    await expect(dialogPage.dialog).toBeHidden();
  });

  test("backdrop click closes a dialog that allows it", async ({
    dialogPage,
  }) => {
    await dialogPage.openDialog("Open Dialog with backdrop click");
    await expect(dialogPage.dialog).toBeVisible();
    await dialogPage.clickBackdrop();
    await expect(dialogPage.dialog).toBeHidden();
  });

  test("backdrop click does not close a protected dialog", async ({
    dialogPage,
  }) => {
    await dialogPage.openDialog("Open without backdrop click");
    await expect(dialogPage.dialog).toBeVisible();
    await dialogPage.clickBackdrop();
    await expect(dialogPage.dialog).toBeVisible();
  });

  test("submitted name is added to the list", async ({ dialogPage }) => {
    const { firstName } = createPerson();
    await dialogPage.fillName(firstName);
    await dialogPage.submitName();
    await expect(dialogPage.names).toHaveText([firstName]);
  });

  test("cancelled name is not added to the list", async ({ dialogPage }) => {
    await dialogPage.fillName("QA-Cancelled");
    await dialogPage.cancelName();
    await expect(dialogPage.dialog).toBeHidden();
    await expect(dialogPage.names).toHaveCount(0);
  });
});

test.describe("Toastr", { tag: "@regression" }, () => {
  const types: ToastType[] = ["success", "warning", "danger"];
  for (const type of types) {
    test(`shows a ${type} toast with the given text`, async ({
      toastrPage,
    }) => {
      await toastrPage.showToast({
        title: "QA-Title",
        content: "QA-Content",
        type,
        timeout: 0,
      });
      await expect(toastrPage.toast).toContainText("QA-Title");
      await expect(toastrPage.toast).toContainText("QA-Content");
      await expect(toastrPage.toast).toContainClass(`status-${type}`);
    });
  }

  test("toast disappears after its timeout", async ({ toastrPage }) => {
    await toastrPage.showToast({
      title: "QA-Title",
      content: "QA-Content",
      type: "info",
      timeout: 1500,
    });
    await expect(toastrPage.toast).toBeVisible();
    await expect(toastrPage.toast).toBeHidden();
  });
});

test(
  "tooltip appears on hover",
  { tag: "@regression" },
  async ({ tooltipPage }) => {
    await expect(tooltipPage.tooltip).toBeHidden();
    await tooltipPage.hoverPlacement("Top");
    await expect(tooltipPage.tooltip).toHaveText("This is a tooltip");
  },
);
