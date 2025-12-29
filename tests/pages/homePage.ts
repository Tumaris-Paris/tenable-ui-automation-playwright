import { Locator, Page, BrowserContext } from "@playwright/test"; 

export default class HomePage {
    companyTab: Locator;
    careersLink: Locator;



    constructor(page:Page, context:BrowserContext){
        this.companyTab = page.locator('#site-nav').getByText('Company')
        this.careersLink = page.locator('#site-nav').getByRole('link', { name: 'Careers' })



    }


}
