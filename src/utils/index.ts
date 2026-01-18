import { test as base } from "@playwright/test";
import { CarInsurancePage } from "../pages/carInsurancePage.ts";
import { CarUsePage } from "../pages/carUsePage.ts";
import { DriversListPage } from "../pages/driversListPage.ts";
import { DriversPage } from "../pages/driversPage.ts";
import { DrivingPolicyInfoPage } from "../pages/drivingPolicyInfoPage.ts";
import { DutyOfDisclosurePage } from "../pages/dutyOfDisclosurePage.ts";
import { HomePage } from "../pages/homePage.ts";
import { InsuranceHistoryPage } from "../pages/insuranceHistoryPage.ts";
import { LastStepPage } from "../pages/lastStepPage.ts";
import { VehicleStoragePage } from "../pages/vehicleStoragePage.ts";
import { YourQuotePage } from "../pages/yourQuotePage.ts";

export const test = base.extend<{
  carInsurancePage: CarInsurancePage;
  carUsePage: CarUsePage;
  driversListPage: DriversListPage;
  driversPage: DriversPage;
  drivingPolicyInfoPage: DrivingPolicyInfoPage;
  dutyOfDisclosurePage: DutyOfDisclosurePage;
  homePage: HomePage;
  insuranceHistoryPage: InsuranceHistoryPage;
  lastStepPage: LastStepPage;
  vehicleStoragePage: VehicleStoragePage;
  yourQuotePage: YourQuotePage;
}>({
  carInsurancePage: async ({ page }, use) => {
    await use(new CarInsurancePage(page));
  },
  carUsePage: async ({ page }, use) => {
    await use(new CarUsePage(page));
  },
  driversListPage: async ({ page }, use) => {
    await use(new DriversListPage(page));
  },
  driversPage: async ({ page }, use) => {
    await use(new DriversPage(page));
  },
  drivingPolicyInfoPage: async ({ page }, use) => {
    await use(new DrivingPolicyInfoPage(page));
  },
  dutyOfDisclosurePage: async ({ page }, use) => {
    await use(new DutyOfDisclosurePage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  insuranceHistoryPage: async ({ page }, use) => {
    await use(new InsuranceHistoryPage(page));
  },
  lastStepPage: async ({ page }, use) => {
    await use(new LastStepPage(page));
  },
  vehicleStoragePage: async ({ page }, use) => {
    await use(new VehicleStoragePage(page));
  },
  yourQuotePage: async ({ page }, use) => {
    await use(new YourQuotePage(page));
  },
});

export * from "./testData.ts";
