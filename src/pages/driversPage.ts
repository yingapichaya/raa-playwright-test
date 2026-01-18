import { Page, Locator } from "@playwright/test";

export class DriversPage {
  readonly MsRadioButton: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly dateOfBirthInput: Locator;
  readonly femaleRadioButton: Locator;
  readonly noMemberRadioButton: Locator;
  readonly nextButton: Locator;

  page: Page;
  constructor(page: Page) {
    this.page = page;
    this.MsRadioButton = page.getByText("Ms", { exact: true });
    // this.MsRadioButton = page.locator("#005-Title-option");
    this.firstNameInput = page.locator("#firstName");
    this.lastNameInput = page.locator("#lastName");
    this.dateOfBirthInput = page.locator('[id="dateOfBirth(Dd/Mm/Yyyy)"]');
    this.femaleRadioButton = page.getByText("Female", { exact: true });
    // this.femaleRadioButton = page.locator("#F-Sex-option");
    this.noMemberRadioButton = page.getByText("No", { exact: true });
    // this.noMemberRadioButton = page.locator("#member-n");
    this.nextButton = page.getByText("Next", { exact: true });
  }

  async clickMsRadioButton() {
    await this.MsRadioButton.check();
  }

  async fillFirstName(firstName: string) {
    await this.firstNameInput.fill(firstName);
  }

  async fillLastName(lastName: string) {
    await this.lastNameInput.fill(lastName);
  }

  async fillDateOfBirth(dateOfBirth: string) {
    await this.dateOfBirthInput.fill(dateOfBirth);
  }

  async clickFemaleRadioButton() {
    await this.femaleRadioButton.check();
  }

  async clickNoMemberRadioButton() {
    await this.noMemberRadioButton.check();
  }

  async clickNext() {
    await this.nextButton.click();
  }
}
