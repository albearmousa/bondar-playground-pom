import { Page, test as base } from "@playwright/test";
import { BasePage } from "../pages/BasePage";
import { Dashboard } from "../pages/Dashboard";
import { DatepickerPage } from "../pages/DatepickerPage";
import { DialogPage } from "../pages/DialogPage";
import { DragDropPage } from "../pages/DragDropPage";
import { FormLayoutsPage } from "../pages/FormLayoutsPage";
import { PdfDownloadPage } from "../pages/PdfDownloadPage";
import { SmartTablePage } from "../pages/SmartTablePage";
import { ToastrPage } from "../pages/ToastrPage";
import { TooltipPage } from "../pages/TooltipPage";
import { TreeGridPage } from "../pages/TreeGridPage";

type Pages = {
  dashboard: Dashboard;
  datepickerPage: DatepickerPage;
  dialogPage: DialogPage;
  dragDropPage: DragDropPage;
  formLayoutsPage: FormLayoutsPage;
  pdfDownloadPage: PdfDownloadPage;
  smartTablePage: SmartTablePage;
  toastrPage: ToastrPage;
  tooltipPage: TooltipPage;
  treeGridPage: TreeGridPage;
};

/** Creates a page object and opens it, so tests start on the right screen. */
function opened<T extends BasePage>(PageObject: new (page: Page) => T) {
  return async (
    { page }: { page: Page },
    use: (pageObject: T) => Promise<void>,
  ) => {
    const pageObject = new PageObject(page);
    await pageObject.open();
    await use(pageObject);
  };
}

export const test = base.extend<Pages>({
  dashboard: opened(Dashboard),
  datepickerPage: opened(DatepickerPage),
  dialogPage: opened(DialogPage),
  dragDropPage: opened(DragDropPage),
  formLayoutsPage: opened(FormLayoutsPage),
  pdfDownloadPage: opened(PdfDownloadPage),
  smartTablePage: opened(SmartTablePage),
  toastrPage: opened(ToastrPage),
  tooltipPage: opened(TooltipPage),
  treeGridPage: opened(TreeGridPage),
});

export { expect } from "@playwright/test";
