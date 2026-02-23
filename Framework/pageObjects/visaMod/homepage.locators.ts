import {Locator, Page} from "@playwright/test";

export class HomepageLocators {
    readonly popUpCloseLocator: Locator;
    readonly visaHyperlinkLocator: Locator;
    readonly visaMenuLocator: Locator;
    readonly page: Page;

    constructor (page: Page) {
        this.page = page;
        this.popUpCloseLocator = page.locator('[data-cy="closeModal"]');
        this.visaHyperlinkLocator = page.locator(".menu_Visa a");
        this.visaMenuLocator = page.getByRole('link', {name: "Visa"});
    }
}