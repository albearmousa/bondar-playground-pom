import { Download, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class PdfDownloadPage extends BasePage {
  protected readonly path = "/pages/extra-components/pdf-download";

  constructor(page: Page) {
    super(page);
  }

  async downloadPdf(): Promise<Download> {
    // Start waiting before the click so a fast download is not missed.
    const downloadPromise = this.page.waitForEvent("download");
    await this.page.getByRole("button", { name: "Download PDF" }).click();
    return downloadPromise;
  }
}
