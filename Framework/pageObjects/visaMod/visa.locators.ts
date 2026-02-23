import {Page, Locator} from "@playwright/test";

export class VisaLocators {

    
    readonly countrySelectorLocator: Locator;
    readonly countryTextBoxLocator: Locator;
    readonly countryOptionLocator: Locator;
    readonly departureDateLocator: Locator;
    readonly landingSearchCalendar: Locator;
    readonly departureDateSelected: Locator;
    readonly returnDateSelected: Locator;
    readonly nextButtonLocator: Locator;
    readonly searchButtonLocator: Locator;

    readonly countryInputDataLocator: Locator;

    // Visa Data Verifier Locators
    readonly countryDataLocator: Locator;
    readonly destinationDataLocator: Locator;
    readonly dateOfDepartureDataLocator: Locator;
    readonly dateOfReturnDataLocator: Locator;

    // visa data reneter locators
    readonly landingCalenderLocator: Locator;
    readonly countryInputLocator: Locator;
    readonly countryMatchLocator: Locator;
    readonly updatedDepartureDateSelected: Locator;
    readonly updatedReturnDateSelected: Locator;
    readonly getStartedButtonLocator: Locator;

    


    constructor(page: Page, country: string, departureDate: string, returnDate:string, newDOD: string, newDOR: string) {
        
        this.countrySelectorLocator = page.locator("#destinationCity");
        this.countryTextBoxLocator = page.getByRole('textbox', {name: "Search Country"});
        this.countryOptionLocator = page.locator(
    'div.makeFlex p.font18.appendBottom5.blackText',
    { hasText: country});
        this.departureDateLocator = page.locator("span[data-cy='monthSelect']", {hasText: "DATE OF DEPARTURE"});
        this.landingSearchCalendar = page.locator(".landing_searchCalender");
        this.departureDateSelected = page.locator(`.DayPicker-Day[aria-disabled="false"][aria-label="${departureDate}"]`);
        this.returnDateSelected = page.locator(`.DayPicker-Day[aria-disabled='false'][aria-selected='false'][aria-label="${returnDate}"]`);
        this.nextButtonLocator = page.locator("span[aria-label='Next Month'][role='button']");
        this.searchButtonLocator = page.getByRole('button', {name: "Search"});
        
        this.countryInputDataLocator = page.locator("#destinationCity");
        
        this.countryDataLocator = page.locator(".visaCountryLeft", {hasText: country});
        this.destinationDataLocator = page.locator("#city");
        this.dateOfDepartureDataLocator = page.locator("#depart");
        this.dateOfReturnDataLocator = page.locator("#return");
        this.countryInputLocator = page.getByPlaceholder("Enter Destination");
        this.countryMatchLocator = page.locator(".sr_city", {hasText: country});
        this.landingCalenderLocator = page.locator("div[class='datePickerContainer']");
        this.updatedDepartureDateSelected = page.locator(`.DayPicker-Day[aria-disabled="false"][aria-label="${newDOD}"]`);
        this.updatedReturnDateSelected = page.locator(`.DayPicker-Day[aria-disabled='false'][aria-selected='false'][aria-label="${newDOR}"]`);
        this.getStartedButtonLocator = page.getByRole('button', {name: "GET STARTED"});
        
        

}
}