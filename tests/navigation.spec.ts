import { expect, test } from "../fixtures";
import { menuPages } from "../test-data/menu";

test(
  "side menu keeps working when a group is already open",
  { tag: ["@smoke", "@regression"] },
  async ({ dashboard, page }) => {
    await dashboard.sideMenu.goTo("Forms", "Form Layouts");
    await expect(page).toHaveURL("/pages/forms/layouts");
    await dashboard.sideMenu.goTo("Forms", "Datepicker");
    await expect(page).toHaveURL("/pages/forms/datepicker");
  },
);

for (const { group, page: pageName, url } of menuPages) {
  test(
    `side menu opens ${group} > ${pageName}`,
    { tag: "@regression" },
    async ({ dashboard, page }) => {
      await dashboard.sideMenu.goTo(group, pageName);
      await expect(page).toHaveURL(url);
    },
  );
}
