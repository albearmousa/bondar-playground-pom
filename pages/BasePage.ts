import { Page } from "@playwright/test";
import { Header } from "../components/Header";
import { SideMenu } from "../components/SideMenu";

export abstract class BasePage {
  protected readonly page: Page;
  protected abstract readonly path: string;
  readonly header: Header;
  readonly sideMenu: SideMenu;

  constructor(page: Page) {
    this.page = page;
    this.header = new Header(page);
    this.sideMenu = new SideMenu(page);
  }

  async open() {
    await this.page.goto(this.path);
  }
}
