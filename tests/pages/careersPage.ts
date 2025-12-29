import { Locator, Page, BrowserContext } from "@playwright/test"; 

export default class CareersPage {
    searchJobsButton: Locator;



    constructor(page:Page, context:BrowserContext){
        this.searchJobsButton = page.getByRole('link', { name: 'Search jobs' });
    }


}
