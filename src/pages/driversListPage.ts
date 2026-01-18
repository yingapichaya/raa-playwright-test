import { Page, Locator } from "@playwright/test";

export class DriversListPage {
  readonly AddDriverNoRadioButton: Locator;
  readonly nextButton: Locator;

  page: Page;
  constructor(page: Page) {
    this.page = page;
    // this.AddDriverNoRadioButton = page.locator("#add-driver-n");
    this.AddDriverNoRadioButton = page.getByText("No", { exact: true });
    this.nextButton = page.getByText("Next", { exact: true });
  }

  async clickAddDriverNoRadioButton() {
    await this.AddDriverNoRadioButton.click();
  }

  async clickNext() {
    await this.nextButton.click();
  }
}
