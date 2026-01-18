import { Page, Locator } from "@playwright/test";

export class YourQuotePage {
  readonly PremiumComprehensiveButton: Locator;

  page: Page;
  constructor(page: Page) {
    this.page = page;
    this.PremiumComprehensiveButton = page
      .getByRole("button", { name: "PCOMP" })
      .locator(".button__primary ng-star-inserted");
  }

  async clickPremiumComprehensiveButton() {
    await this.PremiumComprehensiveButton.click();
  }
}
