import { Page, Locator } from "@playwright/test";

export class VehicleStoragePage {
  readonly postcodeInput: Locator;
  readonly suburbDropdown: Locator;
  readonly garageRadioButton: Locator;
  readonly nextButton: Locator;

  page: Page;
  constructor(page: Page) {
    this.page = page;
    this.postcodeInput = page.locator("#postcode");
    this.suburbDropdown = page.locator("#suburb");
    this.garageRadioButton = page.getByText("Garage", { exact: true });
    // this.garageRadioButton = page.locator("#G-VehicleStorage-option");
    this.nextButton = page.getByText("Next", { exact: true });
  }

  async inputPostcode(postcode: string) {
    await this.postcodeInput.fill(postcode);
  }

  async clickSuburb() {
    await this.suburbDropdown.click();
  }
  async selectSuburb(suburb: string) {
    await this.suburbDropdown.selectOption(suburb);
  }

  async clickGarage() {
    await this.garageRadioButton.check();
  }

  async clickNext() {
    await this.nextButton.click();
  }
}
