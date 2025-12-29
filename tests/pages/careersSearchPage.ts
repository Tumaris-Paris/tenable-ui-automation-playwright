import { Locator, Page, BrowserContext } from "@playwright/test"; 

export default class CareersSearchPage {
    searchBox: Locator;
    jobPostLink: Locator;



    constructor(page:Page, context:BrowserContext){
        this.searchBox = page.getByRole('textbox', { name: 'Search' });
        this.jobPostLink = page.getByRole('link', { name: 'Software Engineer in Test' });
    }


}