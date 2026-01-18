import { Page, Locator } from "@playwright/test";

export class LastStepPage {
  readonly todayRadioButton: Locator;
  readonly nextButton: Locator;

  page: Page;
  constructor(page: Page) {
    this.page = page;
    // this.todayRadioButton = page.locator("#today");
    this.todayRadioButton = page.getByText("Today", { exact: true });
    this.nextButton = page.getByText("Next", { exact: true });
  }

  async clickTodayRadioButton() {
    await this.todayRadioButton.click();
  }

  async clickNext() {
    await this.nextButton.click();
  }
}
