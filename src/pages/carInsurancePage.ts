import { Page, Locator } from "@playwright/test";

export class CarInsurancePage {
  readonly getAQuoteOnlineButton: Locator;

  page: Page;
  constructor(page: Page) {
    this.page = page;
    this.getAQuoteOnlineButton = page.locator(
      'a[data-variantfieldname="QuickLinksBarCTA"][data-variantitemid="{577B458F-C1B4-4C48-AA42-8DA9AAE79B63}"]'
    );
  }

  async clickGetAQuoteOnline() {
    await this.getAQuoteOnlineButton.click();
  }
}
