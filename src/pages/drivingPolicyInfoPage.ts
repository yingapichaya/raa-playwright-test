import { Page, Locator } from "@playwright/test";

export class DrivingPolicyInfoPage {
  readonly mainDriverRadioButton: Locator;
  readonly ageInput: Locator;
  readonly policyHolderYesRadioButton: Locator;
  readonly nextButton: Locator;

  page: Page;
  constructor(page: Page) {
    this.page = page;
    this.mainDriverRadioButton = page.getByText("Main driver", { exact: true });
    // this.mainDriverRadioButton = page.locator("#M-DriverStatus-option");
    this.ageInput = page.locator(".pii-capture");
    this.policyHolderYesRadioButton = page.getByText("Yes", { exact: true });
    // this.policyHolderYesRadioButton = page.locator("#policy-holder-y");
    this.nextButton = page.getByText("Next", { exact: true });
  }

  async clickMainDriverRadioButton() {
    await this.mainDriverRadioButton.check();
  }

  async fillAge(age: string) {
    await this.ageInput.fill(age);
  }

  async clickPolicyHolderYesRadioButton() {
    await this.policyHolderYesRadioButton.check();
  }

  async clickNext() {
    await this.nextButton.click();
  }
}
