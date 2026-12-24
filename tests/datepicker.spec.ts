import { expect, test } from "../fixtures";
import { daysFromToday, formatPickerDate } from "../utils/dates";

// 45 days always lands in a later month; 400 days also changes the year.
for (const days of [0, 5, 45, 400]) {
  test(
    `user can pick the date ${days} days from today`,
    { tag: "@regression" },
    async ({ datepickerPage }) => {
      const date = daysFromToday(days);
      await datepickerPage.pickDate(date);
      await expect(datepickerPage.formPicker).toHaveValue(
        formatPickerDate(date),
      );
    },
  );
}

test(
  "user can pick a date range",
  { tag: "@regression" },
  async ({ datepickerPage }) => {
    const start = daysFromToday(3);
    const end = daysFromToday(10);
    await datepickerPage.pickRange(start, end);
    await expect(datepickerPage.rangePicker).toHaveValue(
      `${formatPickerDate(start)} - ${formatPickerDate(end)}`,
    );
  },
);
