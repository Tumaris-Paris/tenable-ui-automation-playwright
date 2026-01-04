import { expect } from "@playwright/test";
import test from "../base/baseTest"

test.describe('Career Search Function', () => {
    test.beforeEach(async ({ page }) => {
    await page.goto('https://www.tenable.com/', { waitUntil: 'domcontentloaded', timeout: 60000 });
})

    test('Should find a specific job title from the Careers page', async ({
        homePage,
        careersPage,  
        careersSearchPage, 
        page, 
    }) =>{
        await expect(page).toHaveURL('https://www.tenable.com/');
        await homePage.companyTab.click(); 
        await homePage.careersLink.waitFor({ state: 'visible' });
        await homePage.careersLink.click(); 
        await expect(page).toHaveURL('https://www.tenable.com/careers');
        await careersPage.searchJobsButton.click(); 
        await expect(page).toHaveURL('https://www.tenable.com/careers/search');
        await careersSearchPage.searchBox.fill('Software Engineer in Test');  
        await expect(careersSearchPage.jobPostLink).toBeVisible();

    })

        test('Should filter jobs by category, country, and location', async ({
        homePage,
        careersPage,  
        careersSearchPage, 
        page, 
    }) =>{
        await expect(page).toHaveURL('https://www.tenable.com/');
        await homePage.companyTab.click(); 
        await homePage.careersLink.waitFor({ state: 'visible' });
        await homePage.careersLink.click(); 
        await expect(page).toHaveURL('https://www.tenable.com/careers');
        await careersPage.searchJobsButton.click(); 
        await expect(page).toHaveURL('https://www.tenable.com/careers/search');
        await careersSearchPage.categoryFilter.waitFor({ state: 'visible' });
        await careersSearchPage.categoryFilter.click();
        await careersSearchPage.engineeringOption.waitFor({ state: 'visible' });
        await careersSearchPage.engineeringOption.click();
        await careersSearchPage.countryFilter.click();
        await careersSearchPage.usOption.waitFor({ state: 'visible' });
        await careersSearchPage.usOption.click();
        await careersSearchPage.locationFilter.click();
        await careersSearchPage.headquartersOption.waitFor({ state: 'visible' });
        await careersSearchPage.headquartersOption.click();
        await expect(careersSearchPage.jobResults).toBeVisible();
    })
    

})