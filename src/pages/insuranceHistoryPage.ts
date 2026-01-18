import { Page, Locator } from "@playwright/test";

export class InsuranceHistoryPage {
  readonly previousInsuranceYesRadioButton: Locator;
  readonly insuranceRatingNoRadioButton: Locator;
  readonly claimNoRadioButton: Locator;
  readonly nextButton: Locator;

  page: Page;
  constructor(page: Page) {
    this.page = page;
    this.previousInsuranceYesRadioButton = page
      .getByText("Yes", { exact: true })
      .first();
    // this.previousInsuranceYesRadioButton = page.locator(
    //   "#previous-insurance-n"
    // );
    this.insuranceRatingNoRadioButton = page.locator(
      "#insuranceRatingNoRadioButton"
    );
    this.claimNoRadioButton = page.getByText("No", { exact: true }).last();
    // this.claimNoRadioButton = page.locator("#claims-n");
    this.nextButton = page.getByText("Next", { exact: true });
  }

  async clickPreviousInsuranceYesRadioButton() {
    await this.previousInsuranceYesRadioButton.click();
  }

  async clickInsuranceRatingNoRadioButton() {
    await this.insuranceRatingNoRadioButton.click();
  }

  async clickClaimNoRadioButton() {
    await this.claimNoRadioButton.click();
  }

  async clickNext() {
    await this.nextButton.click();
  }
}
