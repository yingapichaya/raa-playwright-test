import { Page, Locator } from "@playwright/test";

export class HomePage {
  readonly getInsuranceButton: Locator;
  readonly carInsuranceButton: Locator;

  page: Page;
  constructor(page: Page) {
    this.page = page;
    this.getInsuranceButton = page.getByRole("button", {
      name: "Get insurance",
    });
    this.carInsuranceButton = page.locator(
      'a[data-variantfieldname="BarTaskLink"][data-variantitemid="{FFAD7B1E-9FD2-479C-8FAB-06B12863EB5A}"]'
    );
  }

  async clickGetInsurance() {
    await this.getInsuranceButton.click();
  }

  async clickCarInsurance() {
    await this.carInsuranceButton.click();
  }
}
