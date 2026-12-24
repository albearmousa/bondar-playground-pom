import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class DatepickerPage extends BasePage {
  protected readonly path = "/pages/forms/datepicker";
  private readonly calendar: Locator;
  readonly formPicker: Locator;
  readonly rangePicker: Locator;

  constructor(page: Page) {
    super(page);
    this.calendar = page.locator("nb-calendar, nb-calendar-range");
    this.formPicker = page.getByPlaceholder("Form Picker");
    this.rangePicker = page.getByPlaceholder("Range Picker");
  }

  /** Picks a date in the current month or later. */
  async pickDate(date: Date) {
    await this.formPicker.click();
    await this.goToMonth(new Date(), date);
    await this.clickDay(date);
  }

  /** Picks a range that starts in the current month or later. */
  async pickRange(start: Date, end: Date) {
    await this.rangePicker.click();
    await this.goToMonth(new Date(), start);
    await this.clickDay(start);
    await this.goToMonth(start, end);
    await this.clickDay(end);
  }

  private async goToMonth(from: Date, to: Date) {
    const months =
      (to.getFullYear() - from.getFullYear()) * 12 +
      (to.getMonth() - from.getMonth());
    for (let i = 0; i < months; i++) {
      await this.calendar.locator(".next-month").click();
    }
  }

  private async clickDay(date: Date) {
    // Cells marked "bounding-month" belong to the previous or next month.
    await this.calendar
      .locator(".day-cell:not(.bounding-month)")
      .getByText(String(date.getDate()), { exact: true })
      .click();
  }
}
