import { Page, Locator } from "@playwright/test";

export class DutyOfDisclosurePage {
  readonly dutyOfDisclosureCheckbox: Locator;
  readonly understandICanUnsubscribeCheckbox: Locator;
  readonly enterCarDetailsButton: Locator;
  readonly yearOfManufactureDropdown: Locator;
  readonly makeDropdown: Locator;
  readonly model: Locator;
  readonly transmission: Locator;
  readonly engine: Locator;
  readonly variant: Locator;
  readonly yourCar: Locator;
  readonly nextButton: Locator;

  page: Page;
  constructor(page: Page) {
    this.page = page;
    this.dutyOfDisclosureCheckbox = page.locator("#DutyOfDisclosureAccepted");
    this.understandICanUnsubscribeCheckbox = page.locator(
      "#UnderstandICanUnsubscribe"
    );
    this.enterCarDetailsButton = page.getByText(
      "Don’t know – enter car details"
    );
    this.yearOfManufactureDropdown = page.locator("#yearOfManufacture");
    this.makeDropdown = page.locator("#make");
    this.nextButton = page.getByText("Next", { exact: true });
    this.model = page.locator("#model");
    this.transmission = page.locator("#transmission");
    this.engine = page.locator("#engine");
    this.variant = page.locator("#variant");
    this.yourCar = page.locator("#P\\:0EJQ25");
  }

  async checkDutyOfDisclosure() {
    await this.dutyOfDisclosureCheckbox.check();
  }

  async checkUnderstandICanUnsubscribe() {
    await this.understandICanUnsubscribeCheckbox.check();
  }

  async clickEnterCarDetails() {
    await this.enterCarDetailsButton.click();
  }

  async selectYearOfManufacture(year: string) {
    await this.yearOfManufactureDropdown.selectOption(year);
  }

  async selectMake(make: string) {
    await this.makeDropdown.selectOption(make);
  }

  async clickNext() {
    await this.nextButton.click();
  }

  async selectModel(model: string) {
    await this.model.selectOption(model);
  }

  async selectTransmission(transmission: string) {
    await this.transmission.selectOption(transmission);
  }

  async selectEngine(engine: string) {
    await this.engine.selectOption(engine);
  }

  async selectVariant(variant: string) {
    await this.variant.selectOption(variant);
  }

  async clickYourCar() {
    await this.yourCar.check();
  }
}
