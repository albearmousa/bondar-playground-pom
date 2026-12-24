import { expect, test } from "../fixtures";
import { Theme, themes } from "../test-data/themes";

test(
  "user can switch to the Dark theme",
  { tag: ["@smoke", "@regression"] },
  async ({ dashboard, page }) => {
    await dashboard.header.selectTheme("Dark");
    await expect(page.locator("body")).toContainClass(themes.Dark);
  },
);

// Light is the default theme, so it is only meaningful after another one.
const sequence: Theme[] = ["Cosmic", "Corporate", "Dark", "Light"];

test(
  "user can switch through every theme",
  { tag: "@regression" },
  async ({ dashboard, page }) => {
    for (const theme of sequence) {
      await test.step(`switch to ${theme}`, async () => {
        await dashboard.header.selectTheme(theme);
        await expect(page.locator("body")).toContainClass(themes[theme]);
        await expect(dashboard.header.themeSelector).toHaveText(theme);
      });
    }
  },
);
