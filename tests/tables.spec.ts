import { expect, test } from "../fixtures";

test.describe("Smart Table", () => {
  test(
    "filtering by e-mail shows only the matching row",
    { tag: ["@smoke", "@regression"] },
    async ({ smartTablePage }) => {
      await smartTablePage.filterBy("E-mail", "twitter@outlook.com");
      await expect(smartTablePage.rows).toHaveCount(1);
      await expect(
        smartTablePage.rowByEmail("twitter@outlook.com"),
      ).toBeVisible();
    },
  );

  test(
    "filtering by age shows only that age",
    { tag: "@regression" },
    async ({ smartTablePage }) => {
      await smartTablePage.filterBy("Age", "20");
      await expect(smartTablePage.columnCells("Age")).toHaveText(
        Array(5).fill("20"),
      );
    },
  );

  test(
    "filter without matches shows the empty message",
    { tag: "@regression" },
    async ({ smartTablePage }) => {
      await smartTablePage.filterBy("Age", "200");
      await expect(smartTablePage.emptyMessage).toBeVisible();
    },
  );

  test(
    "pager moves to the next set of rows",
    { tag: "@regression" },
    async ({ smartTablePage }) => {
      const firstId = smartTablePage.columnCells("ID").first();
      await expect(firstId).toHaveText("1");
      await smartTablePage.goToPage(2);
      await expect(firstId).toHaveText("11");
    },
  );

  test(
    "row stays when the delete confirmation is dismissed",
    { tag: "@regression" },
    async ({ smartTablePage }) => {
      const message = await smartTablePage.deleteRow(
        "mdo@gmail.com",
        "dismiss",
      );
      expect(message).toBe("Are you sure you want to delete?");
      await expect(smartTablePage.rowByEmail("mdo@gmail.com")).toBeVisible();
    },
  );
});

test.describe("Tree Grid", { tag: "@regression" }, () => {
  test("expanding a folder shows its files", async ({ treeGridPage }) => {
    await expect(treeGridPage.row("project-1.doc")).toBeHidden();
    await treeGridPage.expand("Projects");
    await expect(treeGridPage.row("project-1.doc")).toBeVisible();
  });

  test("search keeps only matching folders", async ({ treeGridPage }) => {
    await treeGridPage.search("Reports");
    await expect(treeGridPage.rows).toHaveCount(1);
    await expect(treeGridPage.row("Reports")).toBeVisible();
  });
});
