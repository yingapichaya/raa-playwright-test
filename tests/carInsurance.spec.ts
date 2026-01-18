import { expect } from "@playwright/test";
import { driverData, test, vehicleData } from "../src/utils/index.ts";

test(`TC_CARIN_00001 Success - Get Car Insurance Quote`, async ({
  page,
  carInsurancePage,
  carUsePage,
  driversListPage,
  driversPage,
  drivingPolicyInfoPage,
  dutyOfDisclosurePage,
  homePage,
  insuranceHistoryPage,
  lastStepPage,
  vehicleStoragePage,
  yourQuotePage,
}) => {
  await test.step("RAA Home Page", async () => {
    await page.goto("https://www.raa.com.au/");
    await expect(page).toHaveURL("https://www.raa.com.au/");
    await homePage.clickGetInsurance();
    await homePage.clickCarInsurance();
  });

  await test.step("Car Insurance page", async () => {
    await carInsurancePage.clickGetAQuoteOnline();
  });

  await test.step("Your car step", async () => {
    await expect(page).toHaveURL(
      /https:\/\/online\.raa.com.au\/quote\/motor\/duty-of-disclosure/
    );
    await dutyOfDisclosurePage.checkDutyOfDisclosure();
    await dutyOfDisclosurePage.checkUnderstandICanUnsubscribe();
    await dutyOfDisclosurePage.clickEnterCarDetails();
    await dutyOfDisclosurePage.selectYearOfManufacture(
      vehicleData.yearOfManufacture
    );
    await dutyOfDisclosurePage.selectMake(vehicleData.make);
    // await dutyOfDisclosurePage.selectVariant(vehicleData.variant);
    await dutyOfDisclosurePage.clickYourCar();
    await dutyOfDisclosurePage.clickNext();
  });

  await test.step("Car use step", async () => {
    await expect(page).toHaveURL(
      "https://online.raa.com.au/quote/motor/car-use"
    );
    await carUsePage.clickPrivate();
    await carUsePage.clickLessThan5000Km();
    await carUsePage.clickIsFinanceNo();
    await carUsePage.clickNext();
  });

  await test.step("Vehicle storage step", async () => {
    await expect(page).toHaveURL(
      "https://online.raa.com.au/quote/motor/car-use/vehicle-storage"
    );
    await vehicleStoragePage.inputPostcode(vehicleData.postCode);
    await vehicleStoragePage.clickSuburb();
    await vehicleStoragePage.selectSuburb(vehicleData.suburb);
    await vehicleStoragePage.clickGarage();
    await vehicleStoragePage.clickNext();
  });

  await test.step("Drivers step", async () => {
    await expect(page).toHaveURL(
      "https://online.raa.com.au/quote/motor/drivers"
    );
    await driversPage.clickMsRadioButton();
    await driversPage.fillFirstName(driverData.firstName);
    await driversPage.fillLastName(driverData.lastName);
    await driversPage.fillDateOfBirth(driverData.dateOfBirth);
    await driversPage.clickFemaleRadioButton();
    await driversPage.clickNoMemberRadioButton();
    await driversPage.clickNext();
  });

  await test.step("Driving policy info step", async () => {
    await expect(page).toHaveURL(
      "https://online.raa.com.au/quote/motor/drivers/driving-policy-info/0"
    );
    await drivingPolicyInfoPage.clickMainDriverRadioButton();
    await drivingPolicyInfoPage.fillAge(driverData.age);
    await drivingPolicyInfoPage.clickPolicyHolderYesRadioButton();
    await drivingPolicyInfoPage.clickNext();
  });

  await test.step("Insurance history step", async () => {
    await expect(page).toHaveURL(
      "https://online.raa.com.au/quote/motor/drivers/insurance-history/0"
    );
    await insuranceHistoryPage.clickPreviousInsuranceYesRadioButton();
    // await insuranceHistoryPage.clickInsuranceRatingNoRadioButton();
    await insuranceHistoryPage.clickClaimNoRadioButton();
    await insuranceHistoryPage.clickNext();
  });

  await test.step("Drivers list step", async () => {
    await expect(page).toHaveURL(
      "https://online.raa.com.au/quote/motor/drivers/drivers-list"
    );
    await driversListPage.clickAddDriverNoRadioButton();
    await driversListPage.clickNext();
  });

  await test.step("Last step", async () => {
    await expect(page).toHaveURL(
      "https://online.raa.com.au/quote/motor/drivers/last-steps"
    );
    await lastStepPage.clickTodayRadioButton();
    await lastStepPage.clickNext();
  });

  await test.step("Your quote page", async () => {
    await expect(page).toHaveURL(
      "https://online.raa.com.au/quote/motor/your-quote"
    );

    await expect(page.getByText("Premium Comprehensive").first()).toBeVisible();
    await expect(
      page.getByText("Standard Comprehensive").first()
    ).toBeVisible();
    await expect(page.getByText("Third Party").first()).toBeVisible();

    expect(await page.getByText("per month").count()).toBeGreaterThanOrEqual(3);
    expect(
      await page.getByText(/\$(\d|,)+\.\d+ per year/).count()
    ).toBeGreaterThanOrEqual(3);
    expect(
      await page.getByText(/\$(\d|,)+ basic excess/).count()
    ).toBeGreaterThanOrEqual(3);
  });
});
