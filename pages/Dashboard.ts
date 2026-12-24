import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export type Device =
  "Light" | "Roller Shades" | "Wireless Audio" | "Coffee Maker";

export class Dashboard extends BasePage {
  protected readonly path = "/pages/iot-dashboard";
  readonly deviceCards: Locator;

  constructor(page: Page) {
    super(page);
    this.deviceCards = page.locator("ngx-status-card");
  }

  private deviceCard(device: Device): Locator {
    return this.deviceCards.filter({ hasText: device });
  }

  deviceStatus(device: Device): Locator {
    return this.deviceCard(device).locator(".status");
  }

  async toggleDevice(device: Device) {
    await this.deviceCard(device).click();
  }
}
