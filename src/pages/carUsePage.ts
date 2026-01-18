import { Page, Locator } from "@playwright/test";

export class CarUsePage {
  readonly privateRadioButton: Locator;
  readonly lessThan5000KmRadioButton: Locator;
  readonly isFinanceNoRadioButton: Locator;
  readonly nextButton: Locator;
  page: Page;
  constructor(page: Page) {
    this.page = page;
    this.privateRadioButton = page.getByText("Private", { exact: true });
    this.lessThan5000KmRadioButton = page.getByText("Less than 5,000km");
    // this.privateRadioButton = page.locator("#\\30 1-VehicleClassOfUse-option");
    // this.lessThan5000KmRadioButton = page.locator(
    //   "#\\30 5-VehicleAnnualMileage-option"
    // );
    this.isFinanceNoRadioButton = page.getByText("No", { exact: true });
    // this.isFinanceNoRadioButton = page.locator("#isFinancedNo");
    this.nextButton = page.getByText("Next", { exact: true });
  }

  async clickPrivate() {
    await this.privateRadioButton.check();
  }

  async clickLessThan5000Km() {
    await this.lessThan5000KmRadioButton.check();
  }

  async clickIsFinanceNo() {
    await this.isFinanceNoRadioButton.check();
  }

  async clickNext() {
    await this.nextButton.click();
  }
}
