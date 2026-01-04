import { Locator, Page, BrowserContext } from "@playwright/test"; 

export default class CareersSearchPage {
    searchBox: Locator;
    jobPostLink: Locator;
    categoryFilter: Locator;
    countryFilter: Locator;
    locationFilter: Locator;
    engineeringOption: Locator;
    usOption: Locator;
    headquartersOption: Locator;
    jobResults: Locator;
    



    constructor(page:Page, context:BrowserContext){
        this.searchBox = page.getByRole('textbox', { name: 'Search' });
        this.jobPostLink = page.getByRole('link', { name: 'Software Engineer in Test' });
        this.categoryFilter = page.getByText('Category').first();
        this.countryFilter = page.getByText('Country').first();
        this.locationFilter = page.getByText('Location').first(); 
        this.engineeringOption = page.locator('div:nth-child(2) > .job-filter-item > .job-filter-checkbox > svg').first(); 
        this.usOption = page.locator('.job-filter-dropdown.country > tenable-form-group > div:nth-child(3) > .job-filter-item > .job-filter-checkbox > svg').first(); 
        this.headquartersOption = page.locator('.job-filter-dropdown.location > tenable-form-group > div > .job-filter-item > .job-filter-checkbox > svg').first(); 
        this.jobResults = page.getByRole('cell').first();
    }

}