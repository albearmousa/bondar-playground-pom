import { expect, test } from "../fixtures";
import { Device } from "../pages/Dashboard";
import { defaultUser } from "../test-data/users";

const devices: Device[] = [
  "Light",
  "Roller Shades",
  "Wireless Audio",
  "Coffee Maker",
];

test(
  "dashboard shows the user and all device cards",
  { tag: ["@smoke", "@regression"] },
  async ({ dashboard }) => {
    await expect(dashboard.header.title).toBeVisible();
    await expect(dashboard.header.userName).toHaveText(defaultUser.name);
    await expect(dashboard.deviceCards).toHaveCount(devices.length);
  },
);

for (const device of devices) {
  test(
    `clicking the ${device} card toggles it OFF and back ON`,
    { tag: "@regression" },
    async ({ dashboard }) => {
      const status = dashboard.deviceStatus(device);
      await expect(status).toHaveText("ON");
      await dashboard.toggleDevice(device);
      await expect(status).toHaveText("OFF");
      await dashboard.toggleDevice(device);
      await expect(status).toHaveText("ON");
    },
  );
}
