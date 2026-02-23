import { Locator, Page } from "@playwright/test";

export class TravellersLocator {
    readonly countryNameLocator: Locator;
    readonly departureDates: Locator;
    readonly addTravellerLocator: Locator;
    readonly rightSidebarLocator: Locator;
    readonly travellerHeadingLocator: Locator;
    readonly firstMiddleNameLocator: Locator;
    readonly lastNameLocator: Locator;
    readonly genderLocator: Locator;
    readonly dobLocator: Locator;
    readonly fmInputLocator: Locator;
    readonly lnInputLocator: Locator;
    readonly genderInputLocator: Locator;
    readonly genderOptionSelector: Locator;
    readonly dobInputLocator: Locator;
    readonly continueButtonLocator: Locator;
    readonly page: Page;
    constructor(page: Page, country: string, formattedDate: string, gender:string) {
        this.page = page;
        this.countryNameLocator = page.locator(".flexOne p[class='flexOne row appendBottom8 font16']", {hasText: country});
        this.departureDates = page.locator(".flexOne p[class='flexOne row appendBottom8 font16']", {hasText: formattedDate});
        this.addTravellerLocator = page.locator(".travellerListSection span", {hasText: "Add Traveller"});
        this.rightSidebarLocator = page.locator(".addNewTravellerWrapper");
        this.travellerHeadingLocator = page.locator(".contentRightWrapper p", {hasText: "Add Traveller Details"});
        this.firstMiddleNameLocator = page.locator(".floatingLabel label", {hasText: "FIRST & MIDDLE NAME"});
        this.lastNameLocator = page.locator(".floatingLabel label", {hasText: "LAST NAME"});
        this.genderLocator = page.locator("label[class='makeFlex']", {hasText: "GENDER"});
        this.dobLocator = page.locator(".floatingLabel label", {hasText: "DATE OF BIRTH"});
        this.fmInputLocator = page.locator('input[type="text"]').nth(0);
        this.lnInputLocator = page.locator('input[type="text"]').nth(1);
        this.genderInputLocator = page.locator('.dropdownPlaceholder', {hasText: "Select"});
        this.genderOptionSelector = page.locator(".dropdownMenu li", { hasText: new RegExp(`^${gender}`)});
        this.dobInputLocator = page.locator("input[type='date']").nth(0);
        this.continueButtonLocator = page.getByRole('button', {name: "CONTINUE"}).nth(1);
    }
}