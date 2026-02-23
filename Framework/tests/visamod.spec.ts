import {test, expect,BrowserContext} from "playwright/test";
import { VisaPage } from "../actions/visa.page";
import { getTestDataByID } from "../utils/visaHelper";
import * as config from "../config/test.config.json";


const homepageTitle = "MakeMyTrip - #1 Travel Website 50% OFF on Hotels, Flights & Holiday";
const title = "Apply Visa Online - Easy Sticker & E-Visa Applications for Tourist";
const demoDOD = "27/03/2026";
const demoDOR = "14/04/2026";

test("Verifying Visa Module Workflow", async ({page}) => {
    const data = getTestDataByID(config.testData.visaTestData, 1);

    expect(data, `Test data not found for tc_id=1`).toBeDefined();
    if(!data) {
        throw new Error("Test data retrieved is empty as no such record found.");
    }
    const visa = new VisaPage(page,data, demoDOD, demoDOR);
    await visa.navigateTo(config.env.BASE_URL);
    await visa.verifyHomepage(homepageTitle);
    await visa.closePopUpDialogMenu();
    await visa.navigateToVisaPage(config.env.VISA_HOVER_URL);
    await visa.redirectedPageValidation(config.env.VISA_URL, title);
    
    await visa.fillVisaApplyDetails(
    data!.country,
    data!.departure_date,
    data!.return_date, 
    demoDOD,
    demoDOR
    );
    await visa.selectTravellerHandler(data.country, demoDOD, demoDOR, config.urlPatterns.selectTraveller, data);
})