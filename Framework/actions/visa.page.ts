import {Page, BrowserContext, expect} from "@playwright/test";
import { VisaLocators } from "../pageObjects/visaMod/visa.locators";
import { dayNameFetcher, displayDateFormatter, formatDateRange, formatTwoDates } from "../utils/visaHelper";
import * as config from "../config/test.config.json";
import { HomepageLocators } from "../pageObjects/visaMod/homepage.locators";
import { TravellersLocator } from "../pageObjects/visaMod/travellers.locators";


export class VisaPage {
    private page: Page;
    //private browserContext: BrowserContext;
    private locators: VisaLocators;
    private homepageLocators: HomepageLocators;
    private travellerLocators:  TravellersLocator;

    constructor(page: Page, testdata: Record<string, any>, newDOD:string, newDOR:string) {
        this.page = page;
        const date = displayDateFormatter(
        testdata.departure_date,
        testdata.return_date,
        1
    );

  const date2 = displayDateFormatter(
    newDOD,
    newDOR,
    1
  );
  const formatted = formatDateRange(newDOD, newDOR);

        this.locators = new VisaLocators(this.page, testdata.country, date.start_display, date.end_display, date2.start_display, date2.end_display);
        this.homepageLocators = new HomepageLocators(this.page);
        this.travellerLocators = new TravellersLocator(this.page, testdata.country, formatted, testdata.gender);
    }

    async navigateTo(baseURL: string) {
        await this.page.goto(baseURL);
    }
    async verifyHomepage(title: string) {
        await expect(this.page).toHaveTitle(title);
    }
    async closePopUpDialogMenu() {
        await this.homepageLocators.popUpCloseLocator.click();
    }
    async navigateToVisaPage(url:string) {
        await expect(this.page.getByText('visa', { exact: false }).first()).toBeVisible();
        const hyperlink = await this.homepageLocators.visaHyperlinkLocator.getAttribute('href');
        await expect(hyperlink).toBe(url);
        await this.homepageLocators.visaMenuLocator.click();
    }

    async redirectedPageValidation(url:string, title:string) {
        await expect(this.page).toHaveURL(url);
        await expect(this.page).toHaveTitle(title);
    }
    async selectMatchingCountry(country: string) {
        const countryOption = this.page.locator(
        'div.makeFlex p.font18.appendBottom5.blackText',
        { hasText: country }
    );

    await expect(countryOption, `Country "${country}" not found`).toBeVisible();
    await countryOption.click();
    }

    async selectDepartureReturnDate(deptDate:string, returnDate:string) {
        let flag = 0;
        let isDepartureSet = false;
        let isReturnSet = false;

        console.log("Dates of Departure => ",deptDate);
        console.log("Date of Return => ",returnDate);

        for (let i = 1; i <= 12; i++) {
            const date = displayDateFormatter(
            deptDate,
            returnDate,
            flag
        );

        console.log('Before Next =>', date);

        if (date.start_datefound && !isDepartureSet) {
        await expect(this.locators.landingSearchCalendar).toBeVisible();
        await expect(this.locators.departureDateSelected).toBeVisible();

        await this.locators.departureDateSelected.click();
        isDepartureSet = true;
    }

    if (date.end_datefound && !isReturnSet) {
    await expect(this.locators.returnDateSelected).toBeVisible();

    await this.locators.returnDateSelected.click();
    isReturnSet = true;
    break; 
  } else {
    console.log('Date not found, navigating to next month');
    await this.locators.nextButtonLocator.click();
    flag++;
  }
}
    }

    async verifyInputtedVisaDetails(country: string, dod:string, dor:string) {
        await expect(this.locators.countryInputDataLocator).toHaveText(country);
        const formattedDates = formatTwoDates(dod, dor);
        // await expect(this.locator)
    }

    async updateDepartureReturnDate(deptDate:string, returnDate:string) {
        let flag = 0;
        let isDepartureSet = false;
        let isReturnSet = false;

        for (let i = 1; i <= 12; i++) {
            const date = displayDateFormatter(
            deptDate,
            returnDate,
            flag
        );

        console.log('Before Next =>', date);

        if (date.start_datefound && !isDepartureSet) {
        await expect(this.locators.landingCalenderLocator).toBeVisible();
        await expect(this.locators.updatedDepartureDateSelected).toBeVisible();

        await this.locators.updatedDepartureDateSelected.click();
        isDepartureSet = true;
    }

    if (date.end_datefound && !isReturnSet) {
    await expect(this.locators.updatedReturnDateSelected).toBeVisible();

    await this.locators.updatedReturnDateSelected.click();
    isReturnSet = true;
    break; 
  } else {
    console.log('Date not found, navigating to next month');
    await this.locators.nextButtonLocator.click();
    flag++;
  }
}
    }

    async detailsPageDataVerifier(country:string, dod: string, dor: string) {
        const data = dayNameFetcher(dod, dor);
        await expect(this.locators.countryDataLocator).toBeVisible();
        const destination = await this.locators.destinationDataLocator.inputValue();
        await expect(destination).toBe(country);
        const departureDate = await this.locators.dateOfDepartureDataLocator.inputValue();
        await expect(departureDate).toBe(data.start_display);
        const returnDate = await this.locators.dateOfReturnDataLocator.inputValue();
        await expect(returnDate).toBe(data.end_display);
    }

    async updateVisaDetails(country: string, dod: string, dor: string) {
        await this.locators.destinationDataLocator.click();
        await this.locators.countryInputLocator.fill(country);
        await this.locators.countryMatchLocator.click();
        await this.updateDepartureReturnDate(dod, dor);
        await this.locators.searchButtonLocator.click();
    }

    async selectTravellerHandler(country:string, dod: string, dor:string, url: string, data: Record<string, any>) {
        const travellerURL = config.env.VISA_URL+url;
        await expect(this.page).toHaveURL(travellerURL);
        await expect(this.travellerLocators.countryNameLocator).toContainText(country);
        const formatted = formatDateRange(dod, dor);
        await expect(this.travellerLocators.departureDates).toContainText(formatted);
        await this.travellerLocators.addTravellerLocator.click();
        await expect(this.travellerLocators.rightSidebarLocator).toBeVisible();
        await expect(this.travellerLocators.travellerHeadingLocator).toHaveText("Add Traveller Details");
        await expect(this.travellerLocators.firstMiddleNameLocator).toBeVisible();
        await expect(this.travellerLocators.lastNameLocator).toBeVisible();
        await expect(this.travellerLocators.genderLocator).toBeVisible();
        await expect(this.travellerLocators.dobLocator).toBeVisible();

        // adding data
        await this.travellerLocators.fmInputLocator.click();
        await this.travellerLocators.fmInputLocator.fill(data.first_middle_name);
        await this.travellerLocators.lnInputLocator.click();
        await this.travellerLocators.lnInputLocator.fill(data.last_name);
        await this.travellerLocators.genderInputLocator.click();
        await this.travellerLocators.genderOptionSelector.click();
        await this.travellerLocators.dobInputLocator.fill(data.dob);

        await this.travellerLocators.continueButtonLocator.click();

        await expect(this.travellerLocators.rightSidebarLocator).toBeHidden();
        
    }


    async fillVisaApplyDetails(country: string, dod: string, dor: string, demoDOD: string, demoDOR: string) {
        await expect(this.locators.countrySelectorLocator).toBeVisible();
        await expect(this.locators.countrySelectorLocator).toBeEnabled();
        await this.locators.countrySelectorLocator.click();
        await this.locators.countryTextBoxLocator.fill(country);
        await this.selectMatchingCountry(country);
        await this.locators.departureDateLocator.click();
        await this.locators.departureDateSelected.click();
        await this.selectDepartureReturnDate(dod, dor);
        // await this.verifyInputtedVisaDetails(country, dod,dor);
        await this.locators.searchButtonLocator.click();
        await this.detailsPageDataVerifier(country, dod,dor);
        await this.page.reload();
        await this.detailsPageDataVerifier(country, dod,dor);
        await this.updateVisaDetails(country, demoDOD, demoDOR);
        await this.detailsPageDataVerifier(country, demoDOD, demoDOR);
        await this.locators.getStartedButtonLocator.click();

    }
}