import { expect, test } from "../fixtures";

test(
  "Add button is disabled until the user types a task",
  { tag: "@regression" },
  async ({ dragDropPage }) => {
    await expect(dragDropPage.addButton).toBeDisabled();
  },
);

test(
  "PDF download returns the sample invoice",
  { tag: "@regression" },
  async ({ pdfDownloadPage }) => {
    const download = await pdfDownloadPage.downloadPdf();
    expect(download.suggestedFilename()).toBe("invoice-sample.pdf");
    expect(await download.failure()).toBeNull();
  },
);
